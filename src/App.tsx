import React, { useState, useEffect } from 'react';
import { PlayerStats, AdventureWorld, LevelData, Question, CategoryId, Difficulty } from './types/game';
import { ADVENTURE_WORLDS } from './data/worlds';
import {
  getAllQuestions,
  getRandomQuizQuestions,
  getQuestionsByCategory,
  getUnseenQuizQuestionsAsync,
  CATEGORY_INFO
} from './data/questions';
import { questionHistoryService } from './services/questionHistoryService';
import { soundManager } from './audio/soundManager';

// Components
import { Realistic3DTom, Realistic3DJerry } from './components/cartoon/CartoonCharacters';
import { WorldViewer3D } from './components/3d/WorldViewer3D';
import { QuizGame } from './components/quiz/QuizGame';
import { QuizResults } from './components/quiz/QuizResults';
import { ExploreQuestions } from './components/explore/ExploreQuestions';
import { AdminQuestionManager } from './components/admin/AdminQuestionManager';
import { WorldSelect } from './components/worlds/WorldSelect';
import { LevelSelect } from './components/levels/LevelSelect';
import { TopicSelect } from './components/topics/TopicSelect';
import { ProgressDashboard } from './components/dashboard/ProgressDashboard';
import { SettingsModal } from './components/settings/SettingsModal';

// Icons
import {
  Play,
  Compass,
  BookOpen,
  Trophy,
  Database,
  Settings,
  Sparkles,
  Award,
  ChevronRight,
  Flame,
  Volume2,
  VolumeX,
  Music
} from 'lucide-react';

const STORAGE_KEY = 'itihasa_player_stats_v2';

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
  unlockedWorlds: ['world_ancient_india'],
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
  // Screen Router: 'welcome' | 'menu' | 'world_select' | 'level_select' | 'topic_select' | 'quiz' | 'results' | 'explore' | 'admin' | 'dashboard'
  const [screen, setScreen] = useState<'welcome' | 'menu' | 'world_select' | 'level_select' | 'topic_select' | 'quiz' | 'results' | 'explore' | 'admin' | 'dashboard'>('welcome');

  // Active Quiz State
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [activeWorld, setActiveWorld] = useState<AdventureWorld | null>(null);
  const [activeLevel, setActiveLevel] = useState<LevelData | null>(null);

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

  // Category Exhaustion / Completion Modal State
  const [completedCategoryModal, setCompletedCategoryModal] = useState<{
    categoryKey: string;
    totalAvailable: number;
  } | null>(null);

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

  // --- Quiz Launch Handlers ---
  const handleStartQuickQuiz = async (
    category: string = 'all',
    difficulty: Difficulty | 'all' = 'all',
    count: number = 10
  ) => {
    soundManager.playClick();
    const result = await getUnseenQuizQuestionsAsync({ category, difficulty, count });

    if (result.isExhausted || result.questions.length === 0) {
      setCompletedCategoryModal({
        categoryKey: category,
        totalAvailable: result.totalAvailable
      });
      return;
    }

    setActiveQuestions(result.questions);
    setActiveWorld(null);
    setActiveLevel(null);
    setScreen('quiz');
  };

  const handleStartLevelQuiz = async (level: LevelData) => {
    soundManager.playClick();
    setActiveLevel(level);
    const cat = activeWorld?.categoryMatch || 'indian_history';
    const result = await getUnseenQuizQuestionsAsync({
      category: cat,
      difficulty: level.difficulty,
      count: level.questionCount
    });

    if (result.isExhausted || result.questions.length === 0) {
      setCompletedCategoryModal({
        categoryKey: cat,
        totalAvailable: result.totalAvailable
      });
      return;
    }

    setActiveQuestions(result.questions);
    setScreen('quiz');
  };

  const handleFinishQuiz = (results: {
    totalQuestions: number;
    correctCount: number;
    score: number;
    cheeseCollected: number;
    incorrectQuestions: Question[];
    stars: number;
  }) => {
    setLatestResults(results);

    // Update Player Stats
    setStats(prev => {
      const newScore = prev.totalScore + results.score;
      const newCheese = prev.cheeseCount + results.cheeseCollected;
      const newCoins = prev.goldCoins + results.cheeseCollected * 10;
      const newAnswered = prev.questionsAnswered + results.totalQuestions;
      const newCorrect = prev.questionsCorrect + results.correctCount;
      const newStreak = Math.max(prev.bestStreak, results.correctCount);

      const updatedProgress = { ...prev.levelProgress };
      const updatedWorlds = [...prev.unlockedWorlds];

      if (activeWorld && activeLevel) {
        const key = `${activeWorld.id}_level_${activeLevel.levelNumber}`;
        const existing = updatedProgress[key] || { highScore: 0, stars: 0, completed: false };
        updatedProgress[key] = {
          highScore: Math.max(existing.highScore, results.score),
          stars: Math.max(existing.stars, results.stars),
          completed: results.stars >= 1
        };

        // If completed level 5, unlock next world!
        if (activeLevel.levelNumber === 5 && results.stars >= 1) {
          const currentWorldIdx = ADVENTURE_WORLDS.findIndex(w => w.id === activeWorld.id);
          if (currentWorldIdx !== -1 && currentWorldIdx + 1 < ADVENTURE_WORLDS.length) {
            const nextWorld = ADVENTURE_WORLDS[currentWorldIdx + 1];
            if (!updatedWorlds.includes(nextWorld.id)) {
              updatedWorlds.push(nextWorld.id);
            }
          }
        }
      }

      return {
        ...prev,
        totalScore: newScore,
        cheeseCount: newCheese,
        goldCoins: newCoins,
        questionsAnswered: newAnswered,
        questionsCorrect: newCorrect,
        bestStreak: newStreak,
        levelProgress: updatedProgress,
        unlockedWorlds: updatedWorlds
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

      {/* Category Exhaustion / Completion Modal */}
      {completedCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="gold-card p-6 md:p-8 max-w-lg w-full text-center relative border-amber-400/80 shadow-[0_0_50px_rgba(245,158,11,0.3)]">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-400 mx-auto flex items-center justify-center text-4xl mb-4 animate-bounce">
              👑
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-black text-gold-gradient mb-2">
              Category Fully Mastered!
            </h3>
            <p className="text-sm text-amber-200/90 leading-relaxed mb-6">
              Congratulations! You have completed all <strong>{completedCategoryModal.totalAvailable} validated questions</strong> in this category with our permanent no-repeat system.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6 bg-black/40 p-4 rounded-xl border border-amber-500/20">
              <div className="flex flex-col items-center">
                <span className="text-xs text-amber-300/70 font-bold uppercase">Questions Mastered</span>
                <span className="font-mono text-xl font-bold text-amber-300">{completedCategoryModal.totalAvailable}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs text-amber-300/70 font-bold uppercase">Repeat Prevention</span>
                <span className="font-mono text-xl font-bold text-emerald-400">100% Active</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setCompletedCategoryModal(null);
                  setScreen('topic_select');
                }}
                className="flex-1 btn-royal-gold py-3 rounded-xl font-bold text-sm shadow-md"
              >
                Explore Other Topics
              </button>
              <button
                onClick={() => {
                  questionHistoryService.resetCategoryHistory(completedCategoryModal.categoryKey);
                  soundManager.playClick();
                  const cat = completedCategoryModal.categoryKey;
                  setCompletedCategoryModal(null);
                  handleStartQuickQuiz(cat);
                }}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-500/30 text-amber-300 font-serif font-bold text-sm transition"
              >
                Reset & Replay Topic
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TOP GLOBAL NAVIGATION BAR --- */}
      <header className="w-full max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 p-3 md:p-4 rounded-2xl gold-card">
        {/* Brand Identity */}
        <div
          onClick={() => { soundManager.playClick(); setScreen('menu'); }}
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

        {/* Player Stats Bar & Controls */}
        <div className="flex items-center gap-3 text-xs md:text-sm font-bold">
          {/* Cheese */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300">
            <span>🧀</span>
            <span>{stats.cheeseCount}</span>
          </div>

          {/* Coins */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-400">
            <span>🪙</span>
            <span>{stats.goldCoins}</span>
          </div>

          {/* Total Score */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>{stats.totalScore} pts</span>
          </div>

          {/* Audio Quick Toggles */}
          <button
            onClick={() => {
              const val = !stats.enableMusic;
              soundManager.setMusicEnabled(val);
              updateStats({ enableMusic: val });
            }}
            title={stats.enableMusic ? 'Mute Adventure Music' : 'Play Adventure Music'}
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition"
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
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition"
          >
            {stats.enableSound ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Settings */}
          <button
            onClick={() => { soundManager.playClick(); setShowSettings(true); }}
            className="p-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-300 hover:text-amber-100 transition"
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

            {/* Seamless 3D Tom & Jerry Presentation */}
            <div className="w-full max-w-xl flex items-end justify-center gap-8 md:gap-16 py-4 select-none">
              <div className="flex flex-col items-center">
                <span className="text-xs font-serif text-amber-300/80 mb-1 font-bold">3D Tom • The Scholar</span>
                <Realistic3DTom pose="idle" size="lg" />
              </div>

              <div className="flex flex-col items-center justify-center pb-12 text-center">
                <div className="text-4xl mb-1 animate-bounce">📜</div>
                <span className="text-xs font-serif font-bold text-amber-300 tracking-wider uppercase">Vedic Wisdom</span>
                <span className="text-[11px] text-amber-200/70 italic">& Slapstick Fun</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs font-serif text-amber-300/80 mb-1 font-bold">3D Jerry • The Brave</span>
                <Realistic3DJerry pose="eating_cheese" size="lg" showCheese={true} />
              </div>
            </div>

            {/* Adventure Intro Description */}
            <p className="text-sm md:text-base text-amber-100/90 max-w-2xl leading-relaxed">
              Embark on an epic educational quest with <strong>Tom & Jerry</strong> across ancient Indian kingdoms,
              the sacred verses of the Vedas, the heroic tales of the Ramayana and Mahabharata,
              timeless cultural heritage, and groundbreaking Indian scientific discoveries.
            </p>

            {/* Start Button */}
            <button
              onClick={() => {
                soundManager.playLevelUnlocked();
                soundManager.startAmbientMusic();
                setScreen('menu');
              }}
              className="btn-royal-gold px-10 py-4 rounded-2xl text-base md:text-lg font-black flex items-center gap-3 shadow-[0_0_30px_rgba(245,158,11,0.6)] animate-pulse"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Begin Your Adventure</span>
            </button>
          </div>
        )}

        {/* 2. MAIN MENU SCREEN */}
        {screen === 'menu' && (
          <div className="w-full max-w-5xl flex flex-col gap-8 animate-fadeIn pb-8">
            {/* Seamless 3D Companions Greeting Bar */}
            <div className="gold-card p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Realistic3DJerry pose="eating_cheese" size="sm" showCheese={true} />
                  <Realistic3DTom pose="idle" size="sm" />
                </div>
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-bold text-amber-100">
                    Welcome, Explorer!
                  </h2>
                  <p className="text-xs md:text-sm text-amber-200/80 mt-1 max-w-md">
                    Tom and Jerry are by your side to explore Indian history, scriptures, and cultural heritage!
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleStartQuickQuiz('all')}
                className="btn-royal-gold px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                <span>Quick Play (10 Questions)</span>
              </button>
            </div>

            {/* Menu Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Card 1: 3D Adventure Worlds */}
              <div
                onClick={() => { soundManager.playClick(); setScreen('world_select'); }}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl mb-4">
                    🧭
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    3D Adventure Worlds
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    Explore 9 architectural 3D worlds: Ancient India, Forts of Medieval India, Freedom Sites, Ramayana, Mahabharata, and more.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-amber-400 font-bold">
                  <span>9 Interactive Worlds</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card 2: Explore All Questions */}
              <div
                onClick={() => { soundManager.playClick(); setScreen('explore'); }}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-2xl mb-4">
                    📜
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    Explore All Questions
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    Search and study the entire question bank. View correct answers, historical context, and teachings without time limits.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-blue-400 font-bold">
                  <span>{getAllQuestions().length} Questions Available</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card 3: Dashboard & Hall of Fame */}
              <div
                onClick={() => { soundManager.playClick(); setScreen('dashboard'); }}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-2xl mb-4">
                    🏆
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    Trophy Room & Progress
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    View your knowledge medals, badges, cheese collection, category mastery bars, and streak records.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-purple-400 font-bold">
                  <span>View Badges & Medals</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card 4: Choose a Topic */}
              <div
                onClick={() => { soundManager.playClick(); setScreen('topic_select'); }}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl mb-4">
                    🪔
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    Choose a Topic
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    Play directly from 10 rich categories: Ramayana, Mahabharata, History, Culture, Science, Literature, Constitution & World History.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-amber-400 font-bold">
                  <span>10 Topic Categories</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card 5: Sacred Epics & Literature Focus */}
              <div
                onClick={() => handleStartQuickQuiz('ramayana')}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-2xl mb-4">
                    🏹
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    Ramayana & Mahabharata
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    Dive directly into questions on the great epics, characters, moral decisions, and the teachings of the Gita.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-rose-400 font-bold">
                  <span>Epic Challenges</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card 6: Science & Indian Discoveries Focus */}
              <div
                onClick={() => handleStartQuickQuiz('science_math')}
                className="gold-card p-6 cursor-pointer hover:border-amber-400/80 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-2xl mb-4">
                    🔭
                  </div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                    Indian Science & Math
                  </h3>
                  <p className="text-xs text-amber-200/70 leading-relaxed mb-4">
                    Explore the brilliance of Aryabhata, Sushruta, Charaka, Brahmagupta, Ramanujan, and modern pioneers.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs text-cyan-400 font-bold">
                  <span>Ancient & Modern Genius</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. 3D ADVENTURE WORLDS SELECTION */}
        {screen === 'world_select' && (
          <WorldSelect
            playerStats={stats}
            onSelectWorld={(world) => {
              setActiveWorld(world);
              setScreen('level_select');
            }}
            onBack={() => setScreen('menu')}
          />
        )}

        {/* 4. LEVEL SELECT IN A WORLD */}
        {screen === 'level_select' && activeWorld && (
          <LevelSelect
            world={activeWorld}
            playerStats={stats}
            onSelectLevel={handleStartLevelQuiz}
            onBack={() => setScreen('world_select')}
          />
        )}

        {/* 4.5. TOPIC SELECTION SCREEN */}
        {screen === 'topic_select' && (
          <TopicSelect
            onStartQuiz={handleStartQuickQuiz}
            onBack={() => setScreen('menu')}
          />
        )}

        {/* 5. QUIZ GAMEPLAY SCREEN */}
        {screen === 'quiz' && (
          <QuizGame
            questions={activeQuestions}
            worldName={activeWorld?.name || 'Grand Indian Quest'}
            levelNumber={activeLevel?.levelNumber}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => setScreen('menu')}
          />
        )}

        {/* 6. RESULTS SCREEN */}
        {screen === 'results' && latestResults && (
          <QuizResults
            score={latestResults.score}
            correctCount={latestResults.correctCount}
            totalQuestions={latestResults.totalQuestions}
            cheeseCollected={latestResults.cheeseCollected}
            stars={latestResults.stars}
            incorrectQuestions={latestResults.incorrectQuestions}
            onRetry={() => {
              if (activeLevel) handleStartLevelQuiz(activeLevel);
              else handleStartQuickQuiz();
            }}
            onHome={() => setScreen('menu')}
            onNextLevel={activeWorld && activeLevel && activeLevel.levelNumber < 5 ? () => {
              const nextLvl: LevelData = {
                ...activeLevel,
                levelNumber: activeLevel.levelNumber + 1,
                title: `Quest Level ${activeLevel.levelNumber + 1}`,
                isUnlocked: true
              };
              handleStartLevelQuiz(nextLvl);
            } : undefined}
          />
        )}

        {/* 7. EXPLORE ALL QUESTIONS */}
        {screen === 'explore' && (
          <ExploreQuestions
            onBack={() => setScreen('menu')}
            onStartQuizWithFilter={(category, difficulty) => {
              handleStartQuickQuiz(category, difficulty);
            }}
          />
        )}

        {/* 8. EXPANDABLE QUESTION BANK MANAGER */}
        {screen === 'admin' && (
          <AdminQuestionManager
            onBack={() => setScreen('menu')}
          />
        )}

        {/* 9. TROPHY ROOM & PROGRESS DASHBOARD */}
        {screen === 'dashboard' && (
          <ProgressDashboard
            stats={stats}
            onBack={() => setScreen('menu')}
          />
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="w-full max-w-6xl mx-auto mt-8 pt-4 border-t border-amber-500/20 text-center text-xs text-amber-200/60 font-serif flex flex-wrap items-center justify-between gap-2">
        <div>
          <span>ITIHASA – Knowledge, Culture & Adventure</span>
          <span className="mx-2">•</span>
          <span>Indian Heritage & Wisdom</span>
        </div>
        <div>
          <span>Starring 3D CGI Tom & Jerry with Natural In-Screen Cartoon Animations</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
