// Real-Time Multiplayer & Rewards Backend Plugin for ITIHASA QUEST
// Runs inside Vite dev server using the shared apiRouter.mjs handler.

import type { Plugin } from 'vite';
import { handleItihasaApi } from './apiRouter.mjs';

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

export interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  avatar?: string;
  rankTitle: string;
  totalScore: number;
  goldCoins: number;
  levelsCompleted: number;
  accuracy: number;
  updatedAt: string;
}

export function multiplayerPlugin(): Plugin {
  return {
    name: 'multiplayer-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const handled = await handleItihasaApi(req, res);
        if (!handled) return next();
      });
    }
  };
}
