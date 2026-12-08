import React, { useState, useEffect } from 'react';
import { PlayerStats, Question } from './types/game';
import {
  ADVENTURE_THEMES,
  AdventureThemeConfig,
  getThemeById
} from './data/adventureThemes';
import { loadCategoryQuestions } from './data/questions/bankLoader';
import {
  adventureProgressService,
  QUESTIONS_PER_LEVEL
} from './services/adventureProgressService';
import { soundManager } from './audio/soundManager';

// Components
import { WelcomeLoginScreen } from './components/auth/WelcomeLoginScreen';
import { MainGameMenu } from './components/menu/MainGameMenu';
import { ThemeSelectScreen } from './components/themes/ThemeSelectScreen';
import { CategoryIntroScreen } from './components/themes/CategoryIntroScreen';
import { ItihasaLevelMap } from './components/levels/ItihasaLevelMap';
import { QuizGame } from './components/quiz/QuizGame';
import { QuizResults } from './components/quiz/QuizResults';
import { ExploreQuestions } from './components/explore/ExploreQuestions';
import { ProgressDashboard } from './components/dashboard/ProgressDashboard';
import { SettingsModal } from './components/settings/SettingsModal';
import { BeginnerJourneyScreen } from './components/beginner/BeginnerJourneyScreen';

// Multiplayer Components
import { CreateRoomScreen } from './components/multiplayer/CreateRoomScreen';
import { JoinRoomScreen } from './components/multiplayer/JoinRoomScreen';
import { MultiplayerMatchScreen } from './components/multiplayer/MultiplayerMatchScreen';
import { MultiplayerResultsScreen } from './components/multiplayer/MultiplayerResultsScreen';
import { MultiplayerRoom } from './server/multiplayerPlugin';

// Icons
import {
  Settings,
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  Menu,
  ChevronLeft
} from 'lucide-react';

const STORAGE_KEY = 'itihasa_player_stats_v2';
const PLAYER_NAME_KEY = 'itihasa_player_name_v3';
const PLAYER_EMAIL_KEY = 'itihasa_player_email_v3';
const PLAYER_ID_KEY = 'itihasa_player_id_v3';

const DEFAULT_STATS: PlayerStats = {
  playerName: 'Seeker of Wisdom',
  totalScore: 0,
  cheeseCount: 0,
  goldCoins: 100,
  medals: { bronze: 0, silver: 0, gold: 0 },
  currentStreak: 0,
  bestStreak: 0,
  questionsAnswered: 0,
  questionsCorrect: 0,
  categoryStats: {
    indian_history: { answered: 0, correct: 0 },
    ramayana: { answered: 0, correct: 0 },
    mahabharata: { answered: 0, correct: 0 },
    sacred_literature: { answered: 0, correct: 0 },
    historical_literature: { answered: 0, correct: 0 },
    culture_heritage: { answered: 0, correct: 0 },
    science_math: { answered: 0, correct: 0 },
    general_knowledge: { answered: 0, correct: 0 }
  },
  unlockedWorlds: ['ramayana', 'mahabharata'],
  levelProgress: {},
  bookmarkedQuestionIds: [],
  incorrectQuestionIds: [],
  soundVolume: 0.8,
  musicVolume: 0.5,
  enableSound: true,
  enableMusic: true,
  quality3D: 'high'
};

export type AppScreen =
  | 'welcome'
  | 'main_menu'
  | 'beginner_journey'
  | 'theme_select'
  | 'category_intro'
  | 'level_map'
  | 'quiz'
  | 'results'
  | 'create_room'
  | 'join_room'
  | 'multiplayer_match'
  | 'multiplayer_results'
  | 'explore'
  | 'dashboard';

export const App: React.FC = () => {
  // Screen Router
  const [screen, setScreen] = useState<AppScreen>('welcome');

  // Player Identity
  const [playerId] = useState<string>(() => {
    try {
      const savedId = localStorage.getItem(PLAYER_ID_KEY);
      if (savedId) return savedId;
      const newId = 'p_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem(PLAYER_ID_KEY, newId);
      return newId;
    } catch {
      return 'p_' + Math.random().toString(36).substring(2, 9);
    }
  });

  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return localStorage.getItem(PLAYER_NAME_KEY) || '';
    } catch {
      return '';
    }
  });

  const [playerEmail, setPlayerEmail] = useState<string>(() => {
    try {
      return localStorage.getItem(PLAYER_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });

  // Check URL query parameters for shareable room invite (?room=QUEST-XXXX)
  const [pendingRoomId, setPendingRoomId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const roomParam = new URLSearchParams(window.location.search).get('room');
      return roomParam ? roomParam.trim().toUpperCase() : null;
    }
    return null;
  });

  // Active Adventure State
  const [activeTheme, setActiveTheme] = useState<AdventureThemeConfig>(ADVENTURE_THEMES[0]);
  const [activeLevelNumber, setActiveLevelNumber] = useState<number>(1);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);

  // Active Results State
  const [latestResults, setLatestResults] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    cheeseCollected: number;
    goldEarned: number;
    stars: number;
    nextLevelUnlocked: boolean;
    incorrectQuestions: Question[];
  } | null>(null);

  // Active Multiplayer Room State
  const [multiplayerRoom, setMultiplayerRoom] = useState<MultiplayerRoom | null>(null);

  // Settings Modal State
  const [showSettings, setShowSettings] = useState<boolean>(false);

  // Player Stats with localStorage persistence (synced with saved audio settings)
  const [stats, setStats] = useState<PlayerStats>(() => {
    const audioPrefs = soundManager.getPreferences();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {
          ...DEFAULT_STATS,
          ...JSON.parse(saved),
          enableSound: audioPrefs.sfxEnabled,
          enableMusic: audioPrefs.musicEnabled,
          soundVolume: audioPrefs.sfxVolume,
          musicVolume: audioPrefs.musicVolume
        };
      }
    } catch {
      // fallback
    }
    return {
      ...DEFAULT_STATS,
      enableSound: audioPrefs.sfxEnabled,
      enableMusic: audioPrefs.musicEnabled,
      soundVolume: audioPrefs.sfxVolume,
      musicVolume: audioPrefs.musicVolume
    };
  });

  // Ensure category music plays ONLY inside category screens and stops cleanly on exit
  useEffect(() => {
    const isCategoryScreen =
      screen === 'category_intro' ||
      screen === 'level_map' ||
      screen === 'quiz' ||
      screen === 'results';

    if (!isCategoryScreen) {
      soundManager.stopCategoryMusic(true);
    }
  }, [screen]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  const updateStats = (newStats: Partial<PlayerStats>) => {
    setStats(prev => ({ ...prev, ...newStats }));
    if (newStats.playerName) {
      setPlayerName(newStats.playerName);
      localStorage.setItem(PLAYER_NAME_KEY, newStats.playerName);
    }
  };

  const handleResetProgress = () => {
    setStats(DEFAULT_STATS);
    localStorage.removeItem(STORAGE_KEY);
    soundManager.playWrongAnswer();
  };

  // --- WELCOME PAGE ACTIONS ---
  const handleStartAdventureFromWelcome = (
    name: string,
    email?: string,
    googleUser?: { googleId: string; name: string; email: string; picture?: string }
  ) => {
    const finalName = name.trim() || 'Seeker of Wisdom';
    setPlayerName(finalName);
    localStorage.setItem(PLAYER_NAME_KEY, finalName);

    const statsUpdate: Partial<PlayerStats> = { playerName: finalName };

    if (email !== undefined) {
      const finalEmail = email.trim();
      setPlayerEmail(finalEmail);
      localStorage.setItem(PLAYER_EMAIL_KEY, finalEmail);
      statsUpdate.email = finalEmail;
    }

    if (googleUser) {
      statsUpdate.googleId = googleUser.googleId;
      statsUpdate.avatar = googleUser.picture;
    }

    updateStats(statsUpdate);

    // If an invite link was opened (?room=...), route directly to join room
    if (pendingRoomId) {
      setScreen('join_room');
    } else {
      setScreen('main_menu');
    }
  };

  const handleBeginnerJourney = (name?: string, email?: string) => {
    if (name) {
      const finalName = name.trim() || 'Young Explorer';
      setPlayerName(finalName);
      localStorage.setItem(PLAYER_NAME_KEY, finalName);
      updateStats({ playerName: finalName });
    }
    if (email !== undefined) {
      const finalEmail = email.trim();
      setPlayerEmail(finalEmail);
      localStorage.setItem(PLAYER_EMAIL_KEY, finalEmail);
    }
    soundManager.playClick();
    setScreen('beginner_journey');
  };

  // --- ADVENTURE GAMEPLAY FLOW ---

  // 1. Open Category Introduction Screen (Dynamic 7-scene slideshow + Category Music)
  const handleSelectTheme = (theme: AdventureThemeConfig) => {
    soundManager.playCategoryClick();
    setActiveTheme(theme);
    setScreen('category_intro');
  };

  // 2. Start a Level Quiz (EXACTLY 10 Questions Per Level)
  const handleStartAdventureLevel = async (themeId: string, levelNumber: number) => {
    soundManager.playLevelStart();
    const th = getThemeById(themeId) || activeTheme;
    setActiveTheme(th);
    setActiveLevelNumber(levelNumber);

    // Load full verified questions for this theme
    const allThemeQuestions = await loadCategoryQuestions(th.categoryFileKey);

    // Exact 10 Questions Slicing: level 1 is 0..9, level 2 is 10..19, etc.
    const startIndex = (levelNumber - 1) * QUESTIONS_PER_LEVEL;
    const endIndex = Math.min(startIndex + QUESTIONS_PER_LEVEL, allThemeQuestions.length);
    const levelQuestions = allThemeQuestions.slice(startIndex, endIndex);

    if (levelQuestions.length > 0) {
      setActiveQuestions(levelQuestions);
      setScreen('quiz');
    } else {
      alert('All questions for this level completed!');
    }
  };

  // 3. Complete Level Quiz
  const handleFinishQuiz = (results: {
    totalQuestions: number;
    correctCount: number;
    score: number;
    cheeseCollected: number;
    goldEarned: number;
    incorrectQuestions: Question[];
    stars: number;
  }) => {
    // Automatically record level completion in adventureProgressService
    const levelRes = adventureProgressService.recordLevelComplete(
      activeTheme.id,
      activeLevelNumber,
      results.correctCount,
      results.score,
      results.totalQuestions
    );

    setLatestResults({
      ...results,
      nextLevelUnlocked: levelRes.nextLevelUnlocked
    });

    // Update Player Stats
    setStats(prev => {
      const newScore = prev.totalScore + results.score;
      const newCheese = prev.cheeseCount + results.cheeseCollected;
      const newCoins = prev.goldCoins + results.goldEarned;
      const newAnswered = prev.questionsAnswered + results.totalQuestions;
      const newCorrect = prev.questionsCorrect + results.correctCount;
      const newStreak = Math.max(prev.bestStreak, results.correctCount);

      return {
        ...prev,
        totalScore: newScore,
        cheeseCount: newCheese,
        goldCoins: newCoins,
        questionsAnswered: newAnswered,
        questionsCorrect: newCorrect,
        bestStreak: newStreak
      };
    });

    setScreen('results');
  };

  // --- SPECIAL CASE: FULL-SCREEN CLEAN LOGIN / WELCOME SCREEN ---
  // If screen is 'welcome', we render 100% clean heritage view with NO top stats header
  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-stone-950 text-amber-50 selection:bg-amber-500 selection:text-black">
        <WelcomeLoginScreen
          initialPlayerName={playerName}
          initialPlayerEmail={playerEmail}
          onStartAdventure={handleStartAdventureFromWelcome}
          onBeginnerJourney={handleBeginnerJourney}
        />
      </div>
    );
  }

  // --- FULL-SCREEN CATEGORY EXPERIENCE SCREENS (Edge-to-edge full backgrounds) ---
  if (
    screen === 'category_intro' ||
    screen === 'level_map' ||
    screen === 'quiz' ||
    screen === 'results'
  ) {
    return (
      <div className="min-h-screen bg-stone-950 text-amber-50 relative selection:bg-amber-500 selection:text-black overflow-x-hidden">
        {showSettings && (
          <SettingsModal
            stats={{ ...stats, playerName }}
            onUpdateStats={updateStats}
            onResetProgress={handleResetProgress}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Quick floating Audio & Settings controls on full-screen category views */}
        <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5">
          <button
            onClick={() => {
              const val = !stats.enableMusic;
              soundManager.setMusicEnabled(val);
              updateStats({ enableMusic: val });
            }}
            title={stats.enableMusic ? 'Mute Category Music' : 'Play Category Music'}
            className="p-2 rounded-full bg-stone-950/80 border border-amber-500/35 text-amber-300 hover:text-amber-100 backdrop-blur-md transition shadow-lg"
          >
            <Music className={`w-4 h-4 ${stats.enableMusic ? 'text-amber-400' : 'text-slate-500'}`} />
          </button>
          <button
            onClick={() => {
              const val = !stats.enableSound;
              soundManager.setSoundEnabled(val);
              updateStats({ enableSound: val });
            }}
            title={stats.enableSound ? 'Mute Sound Effects' : 'Enable Sound Effects'}
            className="p-2 rounded-full bg-stone-950/80 border border-amber-500/35 text-amber-300 hover:text-amber-100 backdrop-blur-md transition shadow-lg"
          >
            {stats.enableSound ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
          <button
            onClick={() => { soundManager.playClick(); setShowSettings(true); }}
            title="Game Settings"
            className="p-2 rounded-full bg-stone-950/80 border border-amber-500/35 text-amber-300 hover:text-amber-100 backdrop-blur-md transition shadow-lg"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {screen === 'category_intro' && activeTheme && (
          <CategoryIntroScreen
            key={activeTheme.id}
            theme={activeTheme}
            onPlay={() => setScreen('level_map')}
            onBack={() => setScreen('theme_select')}
          />
        )}

        {screen === 'level_map' && activeTheme && (
          <ItihasaLevelMap
            theme={activeTheme}
            onSelectLevel={handleStartAdventureLevel}
            onBack={() => setScreen('category_intro')}
            onBackToThemes={() => setScreen('theme_select')}
          />
        )}

        {screen === 'quiz' && (
          <QuizGame
            questions={activeQuestions}
            themeName={activeTheme.name}
            themeId={activeTheme.id}
            levelNumber={activeLevelNumber}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => setScreen('level_map')}
          />
        )}

        {screen === 'results' && latestResults && (
          <QuizResults
            themeId={activeTheme.id}
            themeName={activeTheme.name}
            levelNumber={activeLevelNumber}
            score={latestResults.score}
            correctCount={latestResults.correctCount}
            totalQuestions={latestResults.totalQuestions}
            cheeseCollected={latestResults.cheeseCollected}
            goldEarned={latestResults.goldEarned}
            stars={latestResults.stars}
            nextLevelUnlocked={latestResults.nextLevelUnlocked}
            hasNextLevel={activeLevelNumber < activeTheme.totalLevels}
            incorrectQuestions={latestResults.incorrectQuestions}
            onRetry={() => {
              handleStartAdventureLevel(activeTheme.id, activeLevelNumber);
            }}
            onHome={() => setScreen('level_map')}
            onNextLevel={
              activeLevelNumber < activeTheme.totalLevels
                ? () => handleStartAdventureLevel(activeTheme.id, activeLevelNumber + 1)
                : undefined
            }
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between p-3 md:p-6 text-amber-50 relative selection:bg-amber-500 selection:text-black">
      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          stats={{ ...stats, playerName }}
          onUpdateStats={updateStats}
          onResetProgress={handleResetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* --- TOP GLOBAL NAVIGATION BAR (Shown on inner screens) --- */}
      <header className="w-full max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 p-3 md:p-4 rounded-2xl gold-card shadow-2xl backdrop-blur-md">
        {/* Brand Identity & Main Menu Navigation */}
        <div
          onClick={() => { soundManager.playClick(); setScreen('main_menu'); }}
          className="flex items-center gap-3 cursor-pointer group"
          title="Return to Main Game Menu"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 flex items-center justify-center text-xl shadow-[0_0_15px_#F59E0B] group-hover:scale-105 transition">
            👑
          </div>
          <div>
            <h1 className="font-serif text-lg md:text-xl font-black tracking-widest text-gold-gradient">
              ITIHASA
            </h1>
            <p className="text-[10px] md:text-xs text-amber-300/80 font-serif tracking-wider uppercase">
              Knowledge, Culture & Adventure
            </p>
          </div>
        </div>

        {/* Quick Nav Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => { soundManager.playClick(); setScreen('main_menu'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition flex items-center gap-1.5 ${
              screen === 'main_menu'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            <Menu className="w-3.5 h-3.5" />
            <span>Menu</span>
          </button>
          <button
            onClick={() => { soundManager.playClick(); setScreen('theme_select'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'theme_select'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            11 Themes
          </button>
          <button
            onClick={() => { soundManager.playClick(); setScreen('dashboard'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'dashboard'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            Progress
          </button>
        </div>

        {/* Player Stats Bar & Controls */}
        <div className="flex items-center gap-2 text-xs md:text-sm font-bold">
          {/* Cheese */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 shadow">
            <span>🧀</span>
            <span>{stats.cheeseCount}</span>
          </div>

          {/* Total Score */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300 font-mono shadow">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>{stats.totalScore}</span>
          </div>

          {/* Audio Toggles */}
          <button
            onClick={() => {
              const val = !stats.enableMusic;
              soundManager.setMusicEnabled(val);
              updateStats({ enableMusic: val });
            }}
            title={stats.enableMusic ? 'Mute Adventure Music' : 'Play Adventure Music'}
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition shadow"
          >
            <Music className={`w-4 h-4 ${stats.enableMusic ? 'text-amber-400' : 'text-slate-600'}`} />
          </button>

          <button
            onClick={() => {
              const val = !stats.enableSound;
              soundManager.setSoundEnabled(val);
              updateStats({ enableSound: val });
            }}
            title={stats.enableSound ? 'Mute Cartoon SFX' : 'Enable Cartoon SFX'}
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition shadow"
          >
            {stats.enableSound ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Settings */}
          <button
            onClick={() => { soundManager.playClick(); setShowSettings(true); }}
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition shadow"
            title="Game Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* --- MAIN BODY SCREENS --- */}
      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center items-center">
        {/* 1. MAIN GAME MENU (6 ADVENTURE OPTIONS) */}
        {screen === 'main_menu' && (
          <MainGameMenu
            playerName={playerName || stats.playerName}
            totalScore={stats.totalScore}
            onPlayAdventure={() => {
              soundManager.playClick();
              setScreen('theme_select');
            }}
            onCreateRoom={() => {
              soundManager.playClick();
              setScreen('create_room');
            }}
            onJoinRoom={() => {
              soundManager.playClick();
              setScreen('join_room');
            }}
            onBeginnerJourney={() => {
              handleBeginnerJourney();
            }}
            onMyProgress={() => {
              soundManager.playClick();
              setScreen('dashboard');
            }}
            onOpenSettings={() => {
              soundManager.playClick();
              setShowSettings(true);
            }}
          />
        )}

        {/* 2. BEGINNER JOURNEY (10 MIXED QUESTIONS FROM ALL THEMES) */}
        {screen === 'beginner_journey' && (
          <BeginnerJourneyScreen
            playerName={playerName || stats.playerName}
            onExploreThemes={() => {
              soundManager.playClick();
              setScreen('theme_select');
            }}
            onReturnToMenu={() => {
              soundManager.playClick();
              setScreen('main_menu');
            }}
          />
        )}

        {/* 3. MAIN THEME SELECTION SCREEN (11 SEPARATE THEMES) */}
        {screen === 'theme_select' && (
          <ThemeSelectScreen
            onSelectTheme={handleSelectTheme}
            onBack={() => setScreen('main_menu')}
          />
        )}

        {/* 6. MULTIPLAYER: CREATE ROOM */}
        {screen === 'create_room' && (
          <CreateRoomScreen
            playerName={playerName || stats.playerName}
            playerId={playerId}
            onStartMatch={(room) => {
              setMultiplayerRoom(room);
              setScreen('multiplayer_match');
            }}
            onBack={() => setScreen('main_menu')}
          />
        )}

        {/* 7. MULTIPLAYER: JOIN ROOM */}
        {screen === 'join_room' && (
          <JoinRoomScreen
            initialRoomId={pendingRoomId || ''}
            playerName={playerName || stats.playerName}
            playerId={playerId}
            onJoinedMatch={(room) => {
              setMultiplayerRoom(room);
              setScreen('multiplayer_match');
            }}
            onBack={() => setScreen('main_menu')}
          />
        )}

        {/* 8. MULTIPLAYER: ACTIVE TURN-BASED MATCH */}
        {screen === 'multiplayer_match' && multiplayerRoom && (
          <MultiplayerMatchScreen
            initialRoom={multiplayerRoom}
            currentPlayerId={playerId}
            currentPlayerName={playerName || stats.playerName}
            onMatchComplete={(room) => {
              setMultiplayerRoom(room);
              setScreen('multiplayer_results');
            }}
            onExitMatch={() => {
              setScreen('main_menu');
            }}
          />
        )}

        {/* 9. MULTIPLAYER: MATCH RESULTS */}
        {screen === 'multiplayer_results' && multiplayerRoom && (
          <MultiplayerResultsScreen
            room={multiplayerRoom}
            currentPlayerId={playerId}
            onRematchStarted={(room) => {
              setMultiplayerRoom(room);
              setScreen('multiplayer_match');
            }}
            onReturnToMenu={() => {
              setScreen('main_menu');
            }}
          />
        )}

        {/* 10. EXPLORE ALL QUESTIONS */}
        {screen === 'explore' && (
          <ExploreQuestions
            onBack={() => setScreen('theme_select')}
            onStartQuizWithFilter={(category) => {
              const th = ADVENTURE_THEMES.find(t => t.id === category || t.categoryFileKey === category) || ADVENTURE_THEMES[0];
              handleSelectTheme(th);
            }}
          />
        )}

        {/* 11. TROPHY ROOM & PROGRESS DASHBOARD */}
        {screen === 'dashboard' && (
          <ProgressDashboard
            onBack={() => setScreen('main_menu')}
          />
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="w-full max-w-6xl mx-auto mt-8 pt-4 border-t border-amber-500/20 text-center text-xs text-amber-200/60 font-serif flex flex-wrap items-center justify-between gap-2">
        <div>
          <span>ITIHASA – Knowledge, Culture & Adventure</span>
          <span className="mx-2">•</span>
          <span>11 Separate Realms • 6,810 Questions • 10 Qs / Level</span>
        </div>
        <div>
          <span>Authentic Indian Heritage, Epics, Science & History</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
