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
import { PlayerProfileHub } from './components/profile/PlayerProfileHub';
import { StoryModeScreen } from './components/story/StoryModeScreen';
import { AvatarCollectionScreen } from './components/avatars/AvatarCollectionScreen';
import { BottomLeftAvatarWidget } from './components/avatars/BottomLeftAvatarWidget';
import { TreasureHuntScreen } from './components/treasure/TreasureHuntScreen';
import { GlobalThreeDotMenu } from './components/common/GlobalThreeDotMenu';
import { SettingsModal } from './components/settings/SettingsModal';
import { BeginnerJourneyScreen } from './components/beginner/BeginnerJourneyScreen';
import { missionsAndRewardsService } from './services/missionsAndRewardsService';
import {
  economyAndStateService,
  deriveAccountKey,
  TreasureChest
} from './services/economyAndStateService';
import { multiplayerClient } from './services/multiplayerClient';
import { androidBridgeService } from './services/androidBridgeService';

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
  quality3D: 'high',
  questionTimerSeconds: 25
};

export type AppScreen =
  | 'welcome'
  | 'main_menu'
  | 'beginner_journey'
  | 'theme_select'
  | 'category_intro'
  | 'story_mode'
  | 'level_map'
  | 'quiz'
  | 'results'
  | 'avatar_collection'
  | 'treasure_hunt'
  | 'create_room'
  | 'join_room'
  | 'multiplayer_match'
  | 'multiplayer_results'
  | 'explore'
  | 'profile_hub'
  | 'dashboard';

const SCREEN_LABELS: Record<AppScreen, string> = {
  welcome: 'Login',
  main_menu: 'Main Menu',
  beginner_journey: 'Beginner Journey',
  theme_select: '11 Themes',
  category_intro: 'Category Overview',
  story_mode: 'Story Mode',
  level_map: 'Level Map',
  quiz: 'Quiz Adventure',
  results: 'Level Results',
  avatar_collection: 'Avatar Collection',
  treasure_hunt: 'Treasure Hunt',
  create_room: 'Create Room',
  join_room: 'Join Room',
  multiplayer_match: 'Multiplayer Match',
  multiplayer_results: 'Match Results',
  explore: 'Explore Questions',
  profile_hub: 'Profile & Ranks',
  dashboard: 'Progress Dashboard'
};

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
  const [activeIsBoss, setActiveIsBoss] = useState<boolean>(false);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);

  // Active Results State
  const [latestResults, setLatestResults] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    cheeseCollected: number;
    goldEarned: number;
    diamondsEarned?: number;
    chestGranted?: TreasureChest | null;
    stars: number;
    maxCombo: number;
    isBossCleared: boolean;
    nextLevelUnlocked: boolean;
    incorrectQuestions: Question[];
  } | null>(null);

  // Active Multiplayer Room State
  const [multiplayerRoom, setMultiplayerRoom] = useState<MultiplayerRoom | null>(null);
  const [reconnectRoom, setReconnectRoom] = useState<MultiplayerRoom | null>(null);
  const [navHistory, setNavHistory] = useState<AppScreen[]>([]);
  const [isQuizPaused, setIsQuizPaused] = useState(false);
  const [accountState, setAccountState] = useState(() => economyAndStateService.getAccount());
  const subBackHandlerRef = React.useRef<(() => boolean) | null>(null);
  const screenRef = React.useRef<AppScreen>(screen);
  screenRef.current = screen;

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
      screen === 'story_mode' ||
      screen === 'level_map' ||
      screen === 'quiz' ||
      screen === 'results';

    if (!isCategoryScreen) {
      soundManager.stopCategoryMusic(true);
    }
  }, [screen]);

  // Subscribe to reactive economy, avatar, story, & treasure account updates
  useEffect(() => {
    return economyAndStateService.subscribe(() => {
      setAccountState(economyAndStateService.getAccount());
    });
  }, []);

  // Load saved account from backend on mount if user previously signed in
  useEffect(() => {
    if (playerName || stats.googleId || playerEmail) {
      const key = deriveAccountKey(playerName || stats.playerName, stats.googleId, playerEmail);
      economyAndStateService.loadAccount(key, playerName || stats.playerName, playerEmail);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  // Navigation History Stack & Immediate-Previous-Screen Exit Router
  const navigateTo = (next: AppScreen) => {
    const cur = screenRef.current;
    if (next === cur) return;
    setIsQuizPaused(false);
    if (next === 'main_menu' || next === 'welcome') {
      setNavHistory([]);
    } else if (cur !== 'welcome') {
      setNavHistory(prev => {
        const last = prev[prev.length - 1];
        if (last === cur) return prev;
        return [...prev.slice(-15), cur];
      });
    }
    setScreen(next);
  };

  const getFallbackParentScreen = (cur: AppScreen): AppScreen => {
    if (cur === 'quiz' || cur === 'results') return 'level_map';
    if (cur === 'story_mode' || cur === 'level_map') return 'category_intro';
    if (cur === 'category_intro' || cur === 'explore') return 'theme_select';
    return 'main_menu';
  };

  const navigateBack = () => {
    if (showSettings) {
      setShowSettings(false);
      return;
    }
    if (subBackHandlerRef.current && subBackHandlerRef.current()) {
      return;
    }
    const cur = screenRef.current;
    if (cur === 'main_menu' || cur === 'welcome') return;

    if (navHistory.length > 0) {
      const prev = navHistory[navHistory.length - 1];
      setNavHistory(h => h.slice(0, -1));
      setScreen(prev);
      return;
    }
    setScreen(getFallbackParentScreen(cur));
  };

  const navigateBackRef = React.useRef(navigateBack);
  navigateBackRef.current = navigateBack;

  // Android / Capacitor lifecycle, offline SW, and hardware Back Button navigation
  useEffect(() => {
    androidBridgeService.initLifecycle(() => {
      navigateBackRef.current();
    });
  }, []);

  // Reconnect check for interrupted Multiplayer room
  useEffect(() => {
    let cancelled = false;
    try {
      const savedRoomId = localStorage.getItem('itihasa_active_room_id');
      if (!savedRoomId) return;
      multiplayerClient.getRoom(savedRoomId).then((res) => {
        if (cancelled) return;
        if (res.success && res.room && res.room.status !== 'completed') {
          setReconnectRoom(res.room);
        } else {
          try { localStorage.removeItem('itihasa_active_room_id'); } catch {}
        }
      }).catch(() => {});
    } catch {}
    return () => { cancelled = true; };
  }, []);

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

    const accountKey = deriveAccountKey(finalName, googleUser?.googleId, email ?? playerEmail);
    economyAndStateService.loadAccount(accountKey, finalName, email ?? playerEmail);

    // If an invite link was opened (?room=...), route directly to join room
    if (pendingRoomId) {
      navigateTo('join_room');
    } else {
      navigateTo('main_menu');
    }
  };

  const handleBeginnerJourney = (name?: string, email?: string) => {
    if (name) {
      const finalName = name.trim() || 'Young Explorer';
      setPlayerName(finalName);
      localStorage.setItem(PLAYER_NAME_KEY, finalName);
      updateStats({ playerName: finalName });
      economyAndStateService.loadAccount(deriveAccountKey(finalName, stats.googleId, email), finalName, email);
    }
    if (email !== undefined) {
      const finalEmail = email.trim();
      setPlayerEmail(finalEmail);
      localStorage.setItem(PLAYER_EMAIL_KEY, finalEmail);
    }
    soundManager.playClick();
    navigateTo('beginner_journey');
  };

  // --- ADVENTURE GAMEPLAY FLOW ---

  // 1. Open Category Introduction Screen (Dynamic 7-scene slideshow + Category Music)
  const handleSelectTheme = (theme: AdventureThemeConfig) => {
    soundManager.playCategoryClick();
    setActiveTheme(theme);
    navigateTo('category_intro');
  };

  const handleOpenCategoryStory = (theme: AdventureThemeConfig) => {
    soundManager.playCategoryClick();
    setActiveTheme(theme);
    navigateTo('story_mode');
  };

  // 2. Start a Level Quiz (10 Questions per normal level, 15 difficult questions for Boss Challenges)
  const handleStartAdventureLevel = async (themeId: string, levelNumber: number, isBossFlag?: boolean) => {
    soundManager.playLevelStart();
    const th = getThemeById(themeId) || activeTheme;
    const isBoss = isBossFlag ?? missionsAndRewardsService.isBossLevel(levelNumber);
    setActiveTheme(th);
    setActiveLevelNumber(levelNumber);
    setActiveIsBoss(isBoss);

    // Load full verified questions for this theme
    const allThemeQuestions = await loadCategoryQuestions(th.categoryFileKey);

    let levelQuestions: Question[] = [];
    if (isBoss) {
      // Boss Challenge: 15 difficult questions from this category
      const hardQs = allThemeQuestions.filter(q => String(q.difficulty).toLowerCase() === 'hard');
      const sourcePool = hardQs.length >= 15 ? hardQs : allThemeQuestions;
      const offset = ((Math.floor(levelNumber / 10) - 1) * 15) % Math.max(1, sourcePool.length - 15);
      levelQuestions = sourcePool.slice(offset, offset + 15);
    } else {
      const startIndex = (levelNumber - 1) * QUESTIONS_PER_LEVEL;
      const endIndex = Math.min(startIndex + QUESTIONS_PER_LEVEL, allThemeQuestions.length);
      levelQuestions = allThemeQuestions.slice(startIndex, endIndex);
    }

    if (levelQuestions.length > 0) {
      setActiveQuestions(levelQuestions);
      navigateTo('quiz');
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
    maxCombo: number;
    isBossCleared: boolean;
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
      diamondsEarned: 0,
      chestGranted: null,
      nextLevelUnlocked: levelRes.nextLevelUnlocked
    });

    // Calculate verified Coins, Bonus Diamonds & Unique Chest Grant via Backend Economy Service
    economyAndStateService
      .recordLevelPerformance({
        themeId: activeTheme.id,
        themeName: activeTheme.name,
        levelNumber: activeLevelNumber,
        correctCount: results.correctCount,
        totalQuestions: results.totalQuestions,
        streak: results.maxCombo,
        isBoss: activeIsBoss
      })
      .then((econRes) => {
        if (econRes) {
          setLatestResults(prev =>
            prev
              ? {
                  ...prev,
                  goldEarned: econRes.coinsAwarded > 0 ? econRes.coinsAwarded : prev.goldEarned,
                  diamondsEarned: econRes.diamondsAwarded,
                  chestGranted: econRes.chestGranted
                }
              : prev
          );
        }
      });

    // Update Player Stats
    setStats(prev => {
      const newScore = prev.totalScore + results.score;
      const newCheese = prev.cheeseCount + results.cheeseCollected;
      const newCoins = prev.goldCoins + results.goldEarned;
      const newAnswered = prev.questionsAnswered + results.totalQuestions;
      const newCorrect = prev.questionsCorrect + results.correctCount;
      const newStreak = Math.max(prev.bestStreak, results.maxCombo, results.correctCount);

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

    navigateTo('results');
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

  // Shared Global Permanent Top-Right Three-Dot Menu + Bottom-Left 3D Avatar Preview
  const previousScreen =
    navHistory.length > 0 ? navHistory[navHistory.length - 1] : getFallbackParentScreen(screen);

  const renderGlobalChrome = () => (
    <>
      <GlobalThreeDotMenu
        isGamePausedOrActive={screen === 'quiz' || screen === 'multiplayer_match' || showSettings}
        canGoBack={screen !== 'main_menu'}
        previousScreenLabel={SCREEN_LABELS[previousScreen] || 'Previous'}
        onExitBack={navigateBack}
        onMainMenu={() => navigateTo('main_menu')}
        onOpenSettings={() => setShowSettings(true)}
        onResumeGame={() => {
          setShowSettings(false);
          setIsQuizPaused(false);
        }}
        onPauseToggled={(isOpen) => setIsQuizPaused(isOpen)}
        onSwitchAccount={() => {
          soundManager.stopCategoryMusic(true);
          navigateTo('welcome');
        }}
      />
      <BottomLeftAvatarWidget
        quality={stats.quality3D || 'medium'}
        onOpenAvatarShop={() => navigateTo('avatar_collection')}
      />
    </>
  );

  // --- FULL-SCREEN CATEGORY & STORY EXPERIENCE SCREENS ---
  if (
    screen === 'category_intro' ||
    screen === 'story_mode' ||
    screen === 'level_map' ||
    screen === 'quiz' ||
    screen === 'results'
  ) {
    return (
      <div className="min-h-screen bg-stone-950 text-amber-50 relative selection:bg-amber-500 selection:text-black overflow-x-hidden">
        {renderGlobalChrome()}

        {showSettings && (
          <SettingsModal
            stats={{ ...stats, playerName }}
            onUpdateStats={updateStats}
            onResetProgress={handleResetProgress}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Quick floating Audio controls tucked left of the Fixed Three-Dot Menu */}
        <div className="fixed top-3 right-16 z-50 flex items-center gap-1.5">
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
            onPlay={() => navigateTo('level_map')}
            onReadStory={() => navigateTo('story_mode')}
            onBack={() => navigateTo('theme_select')}
          />
        )}

        {screen === 'story_mode' && activeTheme && (
          <StoryModeScreen
            key={activeTheme.id}
            theme={activeTheme}
            onPlayAdventure={() => navigateTo('level_map')}
            onBackToCategory={() => navigateTo('category_intro')}
            onRegisterBackHandler={(fn) => {
              subBackHandlerRef.current = fn;
            }}
          />
        )}

        {screen === 'level_map' && activeTheme && (
          <ItihasaLevelMap
            theme={activeTheme}
            playerId={playerId}
            onSelectLevel={handleStartAdventureLevel}
            onBack={() => navigateTo('category_intro')}
            onBackToThemes={() => navigateTo('theme_select')}
            onOpenStoryMode={() => navigateTo('story_mode')}
            onRegisterBackHandler={(fn) => {
              subBackHandlerRef.current = fn;
            }}
          />
        )}

        {screen === 'quiz' && (
          <QuizGame
            questions={activeQuestions}
            themeName={activeTheme.name}
            themeId={activeTheme.id}
            levelNumber={activeLevelNumber}
            playerId={playerId}
            questionTimerSeconds={stats.questionTimerSeconds ?? 25}
            isBossChallenge={activeIsBoss}
            paused={isQuizPaused || showSettings}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => navigateTo('level_map')}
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
            diamondsEarned={latestResults.diamondsEarned}
            chestGranted={latestResults.chestGranted}
            stars={latestResults.stars}
            maxCombo={latestResults.maxCombo}
            isBossCleared={latestResults.isBossCleared}
            nextLevelUnlocked={latestResults.nextLevelUnlocked}
            hasNextLevel={activeLevelNumber < activeTheme.totalLevels}
            incorrectQuestions={latestResults.incorrectQuestions}
            onRetry={() => {
              handleStartAdventureLevel(activeTheme.id, activeLevelNumber, activeIsBoss);
            }}
            onHome={() => navigateTo('level_map')}
            onOpenTreasureHunt={() => navigateTo('treasure_hunt')}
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
    <div className="min-h-screen flex flex-col justify-between p-3 md:p-6 pb-24 text-amber-50 relative selection:bg-amber-500 selection:text-black">
      {renderGlobalChrome()}

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          stats={{ ...stats, playerName }}
          onUpdateStats={updateStats}
          onResetProgress={handleResetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* --- TOP GLOBAL NAVIGATION BAR (Shown on inner screens, pr-14 clears Fixed Three-Dot Menu) --- */}
      <header className="w-full max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 p-3 md:p-4 pr-16 rounded-2xl gold-card shadow-2xl backdrop-blur-md">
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
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => { soundManager.playClick(); navigateTo('main_menu'); }}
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
            onClick={() => { soundManager.playClick(); navigateTo('theme_select'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'theme_select'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            11 Themes
          </button>
          <button
            onClick={() => { soundManager.playClick(); navigateTo('treasure_hunt'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'treasure_hunt'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-cyan-200 hover:bg-slate-800 border border-cyan-500/30'
            }`}
          >
            💎 Treasure
          </button>
          <button
            onClick={() => { soundManager.playClick(); navigateTo('avatar_collection'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'avatar_collection'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            3D Avatars
          </button>
          <button
            onClick={() => { soundManager.playClick(); navigateTo('profile_hub'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'profile_hub'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => { soundManager.playClick(); navigateTo('dashboard'); }}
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
          {/* Coins */}
          <button
            onClick={() => { soundManager.playClick(); navigateTo('treasure_hunt'); }}
            title="Coins Balance (Open Wallet)"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-950/60 border border-yellow-500/35 text-yellow-300 shadow hover:bg-amber-900/60 transition font-mono"
          >
            <span>🪙</span>
            <span>{accountState.wallet.coins}</span>
          </button>

          {/* Diamonds */}
          <button
            onClick={() => { soundManager.playClick(); navigateTo('treasure_hunt'); }}
            title="Diamonds Balance (Open Treasure Hunt)"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/35 text-cyan-300 shadow hover:bg-cyan-900/60 transition font-mono"
          >
            <span>💎</span>
            <span>{accountState.wallet.diamonds}</span>
          </button>

          {/* Total Score */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300 font-mono shadow">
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
        {reconnectRoom && screen === 'main_menu' && (
          <div className="w-full mb-4 px-4 py-3 rounded-2xl bg-indigo-950/90 border border-indigo-400/50 flex flex-wrap items-center justify-between gap-3 shadow-xl">
            <div className="text-xs md:text-sm font-serif text-indigo-100">
              <span className="font-bold text-amber-300">Active Multiplayer Match Found:</span> Room{' '}
              <span className="font-mono font-bold text-white">{reconnectRoom.id}</span> ({reconnectRoom.themeName})
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setMultiplayerRoom(reconnectRoom);
                  setReconnectRoom(null);
                  setScreen('multiplayer_match');
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-serif font-bold text-xs shadow transition"
              >
                Rejoin Match
              </button>
              <button
                onClick={() => {
                  try { localStorage.removeItem('itihasa_active_room_id'); } catch {}
                  setReconnectRoom(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-700 text-stone-300 hover:text-white text-xs font-serif transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
        {/* 1. MAIN GAME MENU */}
        {screen === 'main_menu' && (
          <MainGameMenu
            playerName={playerName || stats.playerName}
            totalScore={stats.totalScore}
            onPlayAdventure={() => {
              soundManager.playClick();
              navigateTo('theme_select');
            }}
            onCreateRoom={() => {
              soundManager.playClick();
              navigateTo('create_room');
            }}
            onJoinRoom={() => {
              soundManager.playClick();
              navigateTo('join_room');
            }}
            onBeginnerJourney={() => {
              handleBeginnerJourney();
            }}
            onMyProgress={() => {
              soundManager.playClick();
              navigateTo('dashboard');
            }}
            onOpenProfileHub={() => {
              soundManager.playClick();
              navigateTo('profile_hub');
            }}
            onOpenTreasureHunt={() => {
              soundManager.playClick();
              navigateTo('treasure_hunt');
            }}
            onOpenAvatarCollection={() => {
              soundManager.playClick();
              navigateTo('avatar_collection');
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
              navigateTo('theme_select');
            }}
            onReturnToMenu={() => {
              soundManager.playClick();
              navigateTo('main_menu');
            }}
          />
        )}

        {/* 3. MAIN THEME SELECTION SCREEN (11 SEPARATE THEMES) */}
        {screen === 'theme_select' && (
          <ThemeSelectScreen
            onSelectTheme={handleSelectTheme}
            onOpenStory={handleOpenCategoryStory}
            onBack={() => navigateTo('main_menu')}
          />
        )}

        {/* 4. 3D AVATAR COLLECTION & SHOP (15 READY-MADE 3D AVATARS) */}
        {screen === 'avatar_collection' && (
          <AvatarCollectionScreen
            quality={stats.quality3D || 'high'}
            onBack={navigateBack}
            onOpenTreasure={() => navigateTo('treasure_hunt')}
          />
        )}

        {/* 5. TREASURE HUNT, REWARD CHESTS & WALLET */}
        {screen === 'treasure_hunt' && (
          <TreasureHuntScreen
            onBack={navigateBack}
            onOpenAvatarShop={() => navigateTo('avatar_collection')}
          />
        )}

        {/* 6. MULTIPLAYER: CREATE ROOM */}
        {screen === 'create_room' && (
          <CreateRoomScreen
            playerName={playerName || stats.playerName}
            playerId={playerId}
            onStartMatch={(room) => {
              try { localStorage.setItem('itihasa_active_room_id', room.id); } catch {}
              setMultiplayerRoom(room);
              setScreen('multiplayer_match');
            }}
            onBack={() => setScreen('main_menu')}
          />
        )}

        {/* 7. MULTIPLAYER: JOIN ROOM */}
        {screen === 'join_room' && (
          <JoinRoomScreen
            initialRoomId={pendingRoomId || (() => { try { return localStorage.getItem('itihasa_active_room_id') || ''; } catch { return ''; } })()}
            playerName={playerName || stats.playerName}
            playerId={playerId}
            onJoinedMatch={(room) => {
              try { localStorage.setItem('itihasa_active_room_id', room.id); } catch {}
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
              try { localStorage.removeItem('itihasa_active_room_id'); } catch {}
              setMultiplayerRoom(room);
              setScreen('multiplayer_results');
            }}
            onExitMatch={() => {
              try { localStorage.removeItem('itihasa_active_room_id'); } catch {}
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

        {/* 11. PLAYER PROFILE, MISSIONS, SHOP & LEADERBOARD */}
        {screen === 'profile_hub' && (
          <PlayerProfileHub
            playerId={playerId}
            playerName={playerName || stats.playerName}
            onBack={() => setScreen('main_menu')}
          />
        )}

        {/* 12. TROPHY ROOM & PROGRESS DASHBOARD */}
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
