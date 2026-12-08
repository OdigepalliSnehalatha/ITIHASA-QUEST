// Real-Time Multiplayer Backend Plugin for ITIHASA QUEST
// Runs directly inside Vite dev server and supports room creation, invite links,
// turn-taking synchronization, answer validation, score tracking, and rematching.

import type { Plugin } from 'vite';
import fs from 'fs';
import path from 'path';

export interface MultiplayerPlayer {
  id: string;
  name: string;
  isReady: boolean;
  score: number;
  cheeseCount: number;
  answeredCurrent: boolean;
  selectedOption: string | null;
  isCorrect: boolean | null;
}

export interface MultiplayerQuestion {
  id: string;
  category: string;
  subCategory?: string;
  difficulty?: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface MultiplayerRoom {
  id: string; // e.g. "QUEST-7842"
  themeId: string;
  themeName: string;
  creatorId: string;
  status: 'waiting' | 'ready' | 'playing' | 'review' | 'choosing_next' | 'completed';
  players: MultiplayerPlayer[];
  currentQuestionIndex: number;
  questions: MultiplayerQuestion[];
  currentTurnPlayerId: string;
  nextChooserPlayerId: string | null;
  winnerId: string | null;
  isDraw: boolean;
  createdAt: number;
  updatedAt: number;
}

const ROOMS = new Map<string, MultiplayerRoom>();

// Load questions for a theme from public/data/questions/
function loadThemeQuestionsSync(themeId: string, count: number = 10): MultiplayerQuestion[] {
  const fileMap: Record<string, string> = {
    ramayana: 'ramayana.json',
    mahabharata: 'mahabharata.json',
    ancient_history: 'ancient_history.json',
    medieval_history: 'medieval_history.json',
    modern_history: 'modern_history.json',
    freedom_fighters: 'freedom_fighters.json',
    culture_heritage: 'culture_heritage.json',
    science_math: 'science_math.json',
    sacred_literature: 'sacred_literature.json',
    world_history: 'world_history.json',
    general_knowledge: 'constitution_gk.json'
  };

  const filename = fileMap[themeId] || 'ramayana.json';
  const filePath = path.resolve(process.cwd(), 'public', 'data', 'questions', filename);

  try {
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (Array.isArray(data)) {
        // Randomly pick 10 unique questions
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count).map(q => ({
          id: q.id,
          category: q.category || themeId,
          subCategory: q.subCategory,
          difficulty: q.difficulty || 'Medium',
          question: q.question,
          options: q.options || [],
          correctAnswer: String(q.correctAnswer),
          explanation: q.explanation || '',
          points: q.points || 100
        }));
      }
    }
  } catch (e) {
    console.error('[MultiplayerServer] Error reading question file:', e);
  }

  // Fallback questions if file read fails
  return [
    {
      id: 'fallback_1',
      category: themeId,
      question: 'Who wrote the sacred epic Valmiki Ramayana in Sanskrit?',
      options: ['Maharishi Valmiki', 'Ved Vyasa', 'Tulsidas', 'Kalidasa'],
      correctAnswer: 'Maharishi Valmiki',
      explanation: 'Maharishi Valmiki is revered as the Adi Kavi who composed the Ramayana.',
      points: 100
    }
  ];
}

// Clean up expired rooms older than 4 hours
setInterval(() => {
  const now = Date.now();
  for (const [id, room] of ROOMS.entries()) {
    if (now - room.updatedAt > 4 * 60 * 60 * 1000) {
      ROOMS.delete(id);
    }
  }
}, 30 * 60 * 1000);

export function multiplayerPlugin(): Plugin {
  return {
    name: 'multiplayer-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/multiplayer')) {
          return next();
        }

        // Enable CORS and JSON headers
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        const url = new URL(req.url, 'http://localhost:3000');
        const pathname = url.pathname;

        const readJsonBody = async (): Promise<any> => {
          return new Promise((resolve) => {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
              try {
                resolve(body ? JSON.parse(body) : {});
              } catch {
                resolve({});
              }
            });
          });
        };

        const sendJson = (data: any, status = 200) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        // 1. CREATE ROOM
        // POST /api/multiplayer/create
        if (pathname === '/api/multiplayer/create' && req.method === 'POST') {
          const body = await readJsonBody();
          const { themeId, themeName, creatorName, creatorId } = body;

          const roomId = 'QUEST-' + Math.floor(1000 + Math.random() * 9000);
          const questions = loadThemeQuestionsSync(themeId || 'ramayana', 10);

          const room: MultiplayerRoom = {
            id: roomId,
            themeId: themeId || 'ramayana',
            themeName: themeName || 'Ramayana',
            creatorId: creatorId || 'player_1',
            status: 'waiting',
            players: [
              {
                id: creatorId || 'player_1',
                name: creatorName || 'Player 1',
                isReady: true,
                score: 0,
                cheeseCount: 0,
                answeredCurrent: false,
                selectedOption: null,
                isCorrect: null
              }
            ],
            currentQuestionIndex: 0,
            questions,
            currentTurnPlayerId: creatorId || 'player_1',
            nextChooserPlayerId: null,
            winnerId: null,
            isDraw: false,
            createdAt: Date.now(),
            updatedAt: Date.now()
          };

          ROOMS.set(roomId, room);
          return sendJson({ success: true, room });
        }

        // 2. JOIN ROOM
        // POST /api/multiplayer/join
        if (pathname === '/api/multiplayer/join' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId, playerName, playerId } = body;

          const room = ROOMS.get(roomId);
          if (!room) {
            return sendJson({ success: false, message: 'Room not found. Please verify your invite code.' }, 404);
          }

          // Check if already in room
          let player = room.players.find(p => p.id === playerId);
          if (!player) {
            if (room.players.length >= 2) {
              return sendJson({ success: false, message: 'This multiplayer room already has 2 active players.' }, 400);
            }

            player = {
              id: playerId,
              name: playerName || 'Player 2',
              isReady: true,
              score: 0,
              cheeseCount: 0,
              answeredCurrent: false,
              selectedOption: null,
              isCorrect: null
            };
            room.players.push(player);
          } else {
            // Update name if reconnecting
            if (playerName) player.name = playerName;
          }

          room.updatedAt = Date.now();
          return sendJson({ success: true, room });
        }

        // 3. GET ROOM STATE
        // GET /api/multiplayer/room/:roomId
        if (pathname.startsWith('/api/multiplayer/room/') && req.method === 'GET') {
          const roomId = pathname.split('/').pop() || '';
          const room = ROOMS.get(roomId);
          if (!room) {
            return sendJson({ success: false, message: 'Room not found' }, 404);
          }
          return sendJson({ success: true, room });
        }

        // 4. START GAME
        // POST /api/multiplayer/start
        if (pathname === '/api/multiplayer/start' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId, playerId } = body;
          const room = ROOMS.get(roomId);
          if (!room) return sendJson({ success: false, message: 'Room not found' }, 404);

          if (room.players.length < 2) {
            return sendJson({ success: false, message: 'Waiting for friend to join.' }, 400);
          }

          room.status = 'playing';
          room.currentQuestionIndex = 0;
          room.currentTurnPlayerId = room.players[0].id; // Player 1 starts turn
          room.updatedAt = Date.now();

          return sendJson({ success: true, room });
        }

        // 5. SUBMIT ANSWER
        // POST /api/multiplayer/answer
        if (pathname === '/api/multiplayer/answer' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId, playerId, selectedOption } = body;
          const room = ROOMS.get(roomId);
          if (!room) return sendJson({ success: false, message: 'Room not found' }, 404);

          const player = room.players.find(p => p.id === playerId);
          if (!player) return sendJson({ success: false, message: 'Player not in room' }, 400);

          if (player.answeredCurrent) {
            return sendJson({ success: false, message: 'Answer already submitted for this question.' }, 400);
          }

          const currentQ = room.questions[room.currentQuestionIndex];
          const isCorrect = String(selectedOption).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

          player.answeredCurrent = true;
          player.selectedOption = selectedOption;
          player.isCorrect = isCorrect;
          if (isCorrect) {
            player.score += currentQ.points || 100;
            player.cheeseCount += 1;
          }

          // Check if both players have answered
          const allAnswered = room.players.length === 2 && room.players.every(p => p.answeredCurrent);

          if (!allAnswered) {
            // Switch turn to second player
            const otherPlayer = room.players.find(p => p.id !== playerId);
            if (otherPlayer) {
              room.currentTurnPlayerId = otherPlayer.id;
            }
          } else {
            // Both players answered: Enter review phase and calculate next question chooser
            room.status = 'review';
            const [p1, p2] = room.players;

            if (p1.isCorrect && !p2.isCorrect) {
              room.nextChooserPlayerId = p1.id;
            } else if (!p1.isCorrect && p2.isCorrect) {
              room.nextChooserPlayerId = p2.id;
            } else {
              // Both correct or both incorrect: Alternate chooser priority
              room.nextChooserPlayerId = room.currentTurnPlayerId;
            }
          }

          room.updatedAt = Date.now();
          return sendJson({ success: true, room, isCorrect });
        }

        // 6. NEXT QUESTION OR CHOOSER ACTION
        // POST /api/multiplayer/next-question
        if (pathname === '/api/multiplayer/next-question' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId } = body;
          const room = ROOMS.get(roomId);
          if (!room) return sendJson({ success: false, message: 'Room not found' }, 404);

          // Reset question state for both players
          room.players.forEach(p => {
            p.answeredCurrent = false;
            p.selectedOption = null;
            p.isCorrect = null;
          });

          // Check if game is completed (10 questions completed)
          if (room.currentQuestionIndex + 1 >= room.questions.length) {
            room.status = 'completed';
            const [p1, p2] = room.players;
            if (p1.score > p2.score) {
              room.winnerId = p1.id;
              room.isDraw = false;
            } else if (p2.score > p1.score) {
              room.winnerId = p2.id;
              room.isDraw = false;
            } else {
              room.winnerId = null;
              room.isDraw = true;
            }
          } else {
            room.currentQuestionIndex += 1;
            room.status = 'playing';
            // Start next turn with the chooser or alternate
            room.currentTurnPlayerId = room.nextChooserPlayerId || room.players[0].id;
          }

          room.updatedAt = Date.now();
          return sendJson({ success: true, room });
        }

        // 7. REMATCH / REPLAY
        // POST /api/multiplayer/replay
        if (pathname === '/api/multiplayer/replay' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId } = body;
          const room = ROOMS.get(roomId);
          if (!room) return sendJson({ success: false, message: 'Room not found' }, 404);

          // Generate fresh questions for rematch
          room.questions = loadThemeQuestionsSync(room.themeId, 10);
          room.currentQuestionIndex = 0;
          room.status = 'playing';
          room.winnerId = null;
          room.isDraw = false;
          room.players.forEach(p => {
            p.score = 0;
            p.cheeseCount = 0;
            p.answeredCurrent = false;
            p.selectedOption = null;
            p.isCorrect = null;
          });
          room.currentTurnPlayerId = room.players[0].id;
          room.updatedAt = Date.now();

          return sendJson({ success: true, room });
        }

        // 8. LEAVE ROOM
        // POST /api/multiplayer/leave
        if (pathname === '/api/multiplayer/leave' && req.method === 'POST') {
          const body = await readJsonBody();
          const { roomId, playerId } = body;
          const room = ROOMS.get(roomId);
          if (room) {
            room.players = room.players.filter(p => p.id !== playerId);
            if (room.players.length === 0) {
              ROOMS.delete(roomId);
            } else {
              room.status = 'waiting';
              room.updatedAt = Date.now();
            }
          }
          return sendJson({ success: true });
        }

        return sendJson({ error: 'Endpoint not found' }, 404);
      });
    }
  };
}
