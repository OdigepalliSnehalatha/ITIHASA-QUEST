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
import { questionHistoryService } from './services/questionHistoryService';
import { soundManager } from './audio/soundManager';

// Components
import { Realistic3DTom, Realistic3DJerry } from './components/cartoon/CartoonCharacters';
import { ThemeSelectScreen } from './components/themes/ThemeSelectScreen';
import { CandyCrushLevelMap } from './components/levels/CandyCrushLevelMap';
import { QuizGame } from './components/quiz/QuizGame';
import { QuizResults } from './components/quiz/QuizResults';
import { ExploreQuestions } from './components/explore/ExploreQuestions';
import { ProgressDashboard } from './components/dashboard/ProgressDashboard';
import { SettingsModal } from './components/settings/SettingsModal';

// Icons
import {
  Play,
  Compass,
  BookOpen,
  Trophy,
  Settings,
  Sparkles,
  Award,
  Volume2,
  VolumeX,
  Music,
  ChevronRight
} from 'lucide-react';

const STORAGE_KEY = 'itihasa_player_stats_v2';

const DEFAULT_STATS: PlayerStats = {
  playerName: 'Seeker of Wisdom',
  totalScore: 0,
  cheeseCount: 0,
  goldCoins: 100,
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

export const App: React.FC = () => {
  // Screen Router:
  // 'welcome' | 'theme_select' | 'level_map' | 'quiz' | 'results' | 'explore' | 'dashboard'
  const [screen, setScreen] = useState<
    'welcome' | 'theme_select' | 'level_map' | 'quiz' | 'results' | 'explore' | 'dashboard'
  >('welcome');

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
    stars: number;
    incorrectQuestions: Question[];
  } | null>(null);

  // Settings Modal State
  const [showSettings, setShowSettings] = useState<boolean>(false);

  // Player Stats with localStorage persistence
  const [stats, setStats] = useState<PlayerStats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_STATS, ...JSON.parse(saved) };
    } catch {
      // fallback
    }
    return DEFAULT_STATS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  const updateStats = (newStats: Partial<PlayerStats>) => {
    setStats(prev => ({ ...prev, ...newStats }));
  };

  const handleResetProgress = () => {
    setStats(DEFAULT_STATS);
    localStorage.removeItem(STORAGE_KEY);
    soundManager.playWrongAnswer();
  };

  // --- ADVENTURE GAMEPLAY FLOW ---

  // 1. Enter Dedicated Level Map for a Theme
  const handleSelectTheme = (theme: AdventureThemeConfig) => {
    soundManager.playClick();
    setActiveTheme(theme);
    setScreen('level_map');
  };

  // 2. Start a Level Quiz (EXACTLY 10 Questions Per Level)
  const handleStartAdventureLevel = async (themeId: string, levelNumber: number) => {
    soundManager.playClick();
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
    incorrectQuestions: Question[];
    stars: number;
  }) => {
    setLatestResults(results);

    // Automatically record level completion in adventureProgressService
    adventureProgressService.recordLevelComplete(
      activeTheme.id,
      activeLevelNumber,
      results.correctCount,
      results.score,
      results.totalQuestions
    );

    // Update Player Stats
    setStats(prev => {
      const newScore = prev.totalScore + results.score;
      const newCheese = prev.cheeseCount + results.cheeseCollected;
      const newCoins = prev.goldCoins + results.cheeseCollected * 10;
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

  return (
    <div className="min-h-screen flex flex-col justify-between p-3 md:p-6 text-amber-50 relative selection:bg-amber-500 selection:text-black">
      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          stats={stats}
          onUpdateStats={updateStats}
          onResetProgress={handleResetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* --- TOP GLOBAL NAVIGATION BAR --- */}
      <header className="w-full max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 p-3 md:p-4 rounded-2xl gold-card shadow-2xl backdrop-blur-md">
        {/* Brand Identity */}
        <div
          onClick={() => { soundManager.playClick(); setScreen('theme_select'); }}
          className="flex items-center gap-3 cursor-pointer group"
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
            Trophy Room
          </button>
          <button
            onClick={() => { soundManager.playClick(); setScreen('explore'); }}
            className={`hidden sm:inline-block px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition ${
              screen === 'explore'
                ? 'bg-amber-500 text-stone-950 shadow-md'
                : 'bg-slate-900/80 text-amber-200 hover:bg-slate-800 border border-amber-500/20'
            }`}
          >
            Explore Bank
          </button>
        </div>

        {/* Player Stats Bar & Controls */}
        <div className="flex items-center gap-2 text-xs md:text-sm font-bold">
          {/* Cheese */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 shadow">
            <span>🧀</span>
            <span>{stats.cheeseCount}</span>
          </div>

          {/* Coins */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-400 shadow">
            <span>🪙</span>
            <span>{stats.goldCoins}</span>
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
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* --- MAIN BODY SCREENS --- */}
      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center items-center">
        {/* 1. WELCOME SCREEN */}
        {screen === 'welcome' && (
          <div className="w-full max-w-4xl text-center flex flex-col items-center gap-8 py-8 animate-fadeIn">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs md:text-sm font-serif font-bold uppercase tracking-widest mb-4 shadow-lg">
                👑 The Grand Indian Educational Adventure
              </div>

              <h1 className="font-serif text-5xl md:text-7xl font-black text-gold-gradient tracking-wide drop-shadow-2xl mb-3">
                ITIHASA
              </h1>

              <p className="font-serif text-xl md:text-2xl text-amber-200/90 tracking-wider">
                Knowledge, Culture & Adventure
              </p>
            </div>

            {/* Tom & Jerry Presentation */}
            <div className="w-full max-w-xl flex items-end justify-center gap-8 md:gap-16 py-4 select-none">
              <div className="flex flex-col items-center">
                <span className="text-xs font-serif text-amber-300/80 mb-1 font-bold">Tom • The Scholar</span>
                <Realistic3DTom pose="idle" />
              </div>

              <div className="flex flex-col items-center justify-center pb-6 text-center">
                <div className="text-4xl mb-1 animate-bounce">📜</div>
                <span className="text-xs font-serif font-bold text-amber-300 tracking-wider uppercase">11 Adventure Themes</span>
                <span className="text-[11px] text-amber-200/70 italic">6,810+ Questions • 10 Qs / Level</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs font-serif text-amber-300/80 mb-1 font-bold">Jerry • The Brave</span>
                <Realistic3DJerry pose="celebrate" />
              </div>
            </div>

            {/* Adventure Intro Description */}
            <p className="text-sm md:text-base text-amber-100/90 max-w-2xl leading-relaxed">
              Embark on an epic educational quest with <strong>Tom & Jerry</strong> across 11 separate historical themes:
              Ramayana, Mahabharata, Ancient India, Medieval Forts, Freedom Fighters, Indian Science & Mathematics,
              Sacred Scriptures, and World History. Progress through winding <strong>Candy Crush-style Level Maps</strong>!
            </p>

            {/* Start Button */}
            <button
              onClick={() => {
                soundManager.playLevelUnlocked();
                soundManager.startAmbientMusic();
                setScreen('theme_select');
              }}
              className="btn-royal-gold px-10 py-4 rounded-2xl text-base md:text-lg font-black flex items-center gap-3 shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-pulse active:scale-95 transition"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Begin Your Adventure</span>
            </button>
          </div>
        )}

        {/* 2. MAIN THEME SELECTION SCREEN (11 SEPARATE THEMES) */}
        {screen === 'theme_select' && (
          <ThemeSelectScreen
            onSelectTheme={handleSelectTheme}
          />
        )}

        {/* 3. CANDY CRUSH-STYLE LEVEL MAP FOR ACTIVE THEME */}
        {screen === 'level_map' && activeTheme && (
          <CandyCrushLevelMap
            theme={activeTheme}
            onSelectLevel={handleStartAdventureLevel}
            onBack={() => setScreen('theme_select')}
          />
        )}

        {/* 4. QUIZ GAMEPLAY SCREEN (EXACTLY 10 QUESTIONS PER LEVEL) */}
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

        {/* 5. LEVEL COMPLETION SCREEN */}
        {screen === 'results' && latestResults && (
          <QuizResults
            score={latestResults.score}
            correctCount={latestResults.correctCount}
            totalQuestions={latestResults.totalQuestions}
            cheeseCollected={latestResults.cheeseCollected}
            stars={latestResults.stars}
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

        {/* 6. EXPLORE ALL QUESTIONS */}
        {screen === 'explore' && (
          <ExploreQuestions
            onBack={() => setScreen('theme_select')}
            onStartQuizWithFilter={(category) => {
              const th = ADVENTURE_THEMES.find(t => t.id === category || t.categoryFileKey === category) || ADVENTURE_THEMES[0];
              handleSelectTheme(th);
            }}
          />
        )}

        {/* 7. TROPHY ROOM & PROGRESS DASHBOARD */}
        {screen === 'dashboard' && (
          <ProgressDashboard
            stats={stats}
            onBack={() => setScreen('theme_select')}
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
          <span>Starring Tom & Jerry with In-Screen Cartoon Animations</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
