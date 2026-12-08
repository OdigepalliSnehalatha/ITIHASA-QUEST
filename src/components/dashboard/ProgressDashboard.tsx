import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Coins,
  CheckCircle2,
  XCircle,
  Percent,
  Compass,
  Star,
  Lock,
  ChevronDown,
  ChevronUp,
  History,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { playerProgressService, OverallPlayerStats, ThemeStatSummary, ActivityRecord, GoldTransaction } from '../../services/playerProgressService';
import { adventureProgressService } from '../../services/adventureProgressService';
import { BottomRightBackButton } from '../common/BottomRightBackButton';

interface ProgressDashboardProps {
  onBack: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ onBack }) => {
  const [overall, setOverall] = useState<OverallPlayerStats>(() => playerProgressService.getOverallStats());
  const [themes, setThemes] = useState<ThemeStatSummary[]>(() => playerProgressService.getAllThemeStats());
  const [activity, setActivity] = useState<ActivityRecord[]>(() => playerProgressService.getRecentActivity(15));
  const [goldHistory, setGoldHistory] = useState<GoldTransaction[]>(() => playerProgressService.getGoldHistory().slice(0, 10));
  
  // Expanded theme for Level-wise breakdown
  const [expandedThemeId, setExpandedThemeId] = useState<string | null>(null);

  useEffect(() => {
    // Refresh stats on load
    setOverall(playerProgressService.getOverallStats());
    setThemes(playerProgressService.getAllThemeStats());
    setActivity(playerProgressService.getRecentActivity(15));
    setGoldHistory(playerProgressService.getGoldHistory().slice(0, 10));
  }, []);

  const toggleThemeExpand = (themeId: string) => {
    setExpandedThemeId(prev => prev === themeId ? null : themeId);
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-stone-950 via-[#181109] to-stone-950 text-stone-100 p-4 sm:p-6 lg:p-8 animate-fadeIn pb-28">
      {/* Container */}
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-500/20 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-500/20">
              <Trophy className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400">
                Player Progress & Statistics
              </h1>
              <p className="text-xs sm:text-sm text-amber-200/60 font-sans">
                Real-time gameplay records, theme mastery, and gold transaction history.
              </p>
            </div>
          </div>

          {/* Player Level Badge */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-amber-950/40 border border-amber-500/30 self-start sm:self-auto">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <div className="text-[10px] uppercase font-bold text-amber-300/70 tracking-wider">Player Rank</div>
              <div className="text-sm font-serif font-bold text-amber-200">
                Lv. {overall.playerLevel} · {overall.levelTitle}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 1: OVERALL STATISTICS (10 DATA POINTS) */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400/80 mb-3 flex items-center gap-2">
            <span>Overall Career Record</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {/* 1. Total Quizzes */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-stone-400 font-medium">Quizzes Played</span>
              <span className="text-2xl font-black font-mono text-amber-200 mt-2">{overall.totalQuizzes}</span>
            </div>

            {/* 2. Levels Completed */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-stone-400 font-medium">Levels Cleared</span>
              <span className="text-2xl font-black font-mono text-emerald-300 mt-2">{overall.levelsCompleted}</span>
            </div>

            {/* 3. Questions Attempted */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-stone-400 font-medium">Questions Attempted</span>
              <span className="text-2xl font-black font-mono text-amber-100 mt-2">{overall.questionsAttempted}</span>
            </div>

            {/* 4. Correct Answers */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-emerald-400 font-medium">
                <span>Correct</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <span className="text-2xl font-black font-mono text-emerald-400 mt-2">{overall.questionsCorrect}</span>
            </div>

            {/* 5. Wrong Answers */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-rose-400 font-medium">
                <span>Wrong</span>
                <XCircle className="w-3.5 h-3.5" />
              </div>
              <span className="text-2xl font-black font-mono text-rose-400 mt-2">{overall.questionsWrong}</span>
            </div>

            {/* 6. Overall Accuracy */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-sky-400 font-medium">
                <span>Accuracy Rate</span>
                <Percent className="w-3.5 h-3.5" />
              </div>
              <span className="text-2xl font-black font-mono text-sky-300 mt-2">{overall.accuracy}%</span>
            </div>

            {/* 7. Total Score */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-amber-400 font-medium">Total Score</span>
              <span className="text-2xl font-black font-mono text-amber-300 mt-2">{overall.totalScore}</span>
            </div>

            {/* 8. Gold Balance */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-yellow-400 font-medium">
                <span>Gold Coins</span>
                <Coins className="w-3.5 h-3.5" />
              </div>
              <span className="text-2xl font-black font-mono text-yellow-300 mt-2">{overall.goldBalance}</span>
            </div>

            {/* 9. Themes Played */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-stone-400 font-medium">Themes Explored</span>
              <span className="text-2xl font-black font-mono text-purple-300 mt-2">{overall.themesPlayed} / 11</span>
            </div>

            {/* 10. Player Rank Level */}
            <div className="p-4 rounded-2xl bg-stone-900/80 border border-amber-500/20 flex flex-col justify-between">
              <span className="text-xs text-stone-400 font-medium">Wisdom Level</span>
              <span className="text-2xl font-black font-mono text-amber-200 mt-2">Lv. {overall.playerLevel}</span>
            </div>
          </div>
        </div>

        {/* SECTION 2: THEME-WISE PROGRESS (ALL 11 THEMES) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400/80 flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Theme-Wise Progress (Click Any Theme to View Levels)</span>
            </h2>
            <span className="text-xs text-amber-200/50">11 Heritage Themes</span>
          </div>

          <div className="flex flex-col gap-3">
            {themes.map((theme) => {
              const isExpanded = expandedThemeId === theme.themeId;
              const advProgress = adventureProgressService.getThemeProgress(theme.themeId);

              return (
                <div
                  key={theme.themeId}
                  className="rounded-2xl bg-stone-900/90 border border-amber-500/20 overflow-hidden transition-all duration-200"
                >
                  {/* Theme Header Row */}
                  <button
                    onClick={() => toggleThemeExpand(theme.themeId)}
                    className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-amber-950/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{theme.icon}</span>
                      <div>
                        <h3 className="font-serif font-bold text-amber-100 text-base">{theme.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                          <span>Highest Level Unlocked: {theme.highestLevel}</span>
                          <span>•</span>
                          <span>{theme.levelsCompleted} Levels Cleared</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5">
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <div className="text-right">
                          <span className="text-stone-500 block text-[10px] uppercase">Score</span>
                          <span className="font-bold text-amber-300">{theme.totalScore}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-stone-500 block text-[10px] uppercase">Stars</span>
                          <span className="font-bold text-yellow-400 flex items-center justify-end gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            {theme.totalStars}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-stone-500 block text-[10px] uppercase">Accuracy</span>
                          <span className="font-bold text-sky-400">{theme.accuracy}%</span>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </button>

                  {/* Level-Wise Breakdown (Collapsible) */}
                  {isExpanded && (
                    <div className="p-4 bg-stone-950/60 border-t border-amber-500/10">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-300/70 mb-3">
                        Level Progression Breakdown
                      </div>

                      {/* Display first 10 levels */}
                      <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2">
                        {Array.from({ length: 10 }).map((_, idx) => {
                          const levelNum = idx + 1;
                          const isUnlocked = levelNum <= advProgress.highestUnlockedLevel;
                          const record = advProgress.completedLevels[levelNum];
                          const isCompleted = record?.completed;
                          const stars = record?.stars || 0;

                          return (
                            <div
                              key={levelNum}
                              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                                isCompleted
                                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-100'
                                  : isUnlocked
                                  ? 'bg-stone-900 border-amber-500/20 text-stone-300'
                                  : 'bg-stone-950/40 border-stone-800 text-stone-600'
                              }`}
                            >
                              <div className="text-[10px] font-bold uppercase">Lvl {levelNum}</div>

                              {isCompleted ? (
                                <div className="flex gap-0.5 my-1">
                                  {Array.from({ length: 3 }).map((__, sIdx) => (
                                    <Star
                                      key={sIdx}
                                      className={`w-2.5 h-2.5 ${
                                        sIdx < stars ? 'fill-yellow-400 text-yellow-400' : 'text-stone-700'
                                      }`}
                                    />
                                  ))}
                                </div>
                              ) : isUnlocked ? (
                                <span className="text-[10px] text-amber-400 font-bold my-1">Ready</span>
                              ) : (
                                <Lock className="w-3 h-3 my-1 text-stone-600" />
                              )}

                              <div className="text-[9px] font-mono text-stone-400">
                                {isCompleted ? `${record.highScore} pts` : isUnlocked ? 'Open' : 'Locked'}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3 & 4: GOLD REWARDS HISTORY & RECENT ACTIVITY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Gold Transactions */}
          <div className="p-5 rounded-2xl bg-stone-900/90 border border-amber-500/20 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-400" />
                <h3 className="font-serif font-bold text-amber-100 text-sm">Gold & Rewards Ledger</h3>
              </div>
              <span className="text-xs font-mono font-bold text-yellow-300 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-500/30">
                Balance: {overall.goldBalance} 🪙
              </span>
            </div>

            <div className="flex flex-col gap-2 overflow-y-auto max-h-60 pr-1">
              {goldHistory.length === 0 ? (
                <div className="text-xs text-stone-500 py-6 text-center">No gold transactions yet.</div>
              ) : (
                goldHistory.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 text-xs"
                  >
                    <div>
                      <div className="font-medium text-stone-200">{item.reason}</div>
                      <div className="text-[10px] text-stone-500">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">
                      +{item.amount} 🪙
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="p-5 rounded-2xl bg-stone-900/90 border border-amber-500/20 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif font-bold text-amber-100 text-sm">Recent Activity Log</h3>
              </div>
              <span className="text-xs text-stone-400">Latest Quizzes</span>
            </div>

            <div className="flex flex-col gap-2 overflow-y-auto max-h-60 pr-1">
              {activity.length === 0 ? (
                <div className="text-xs text-stone-500 py-6 text-center">No quizzes played yet. Start an adventure!</div>
              ) : (
                activity.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-stone-950/60 border border-stone-800 text-xs"
                  >
                    <div>
                      <div className="font-medium text-stone-200 flex items-center gap-1.5">
                        <span>{act.themeName}</span>
                        {act.levelNumber && (
                          <span className="text-[10px] bg-amber-950 text-amber-300 px-1.5 py-0.2 rounded border border-amber-500/30">
                            Lvl {act.levelNumber}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-stone-500">
                        Score: {act.score} · Accuracy: {act.accuracy}%
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-amber-300 block">+{act.goldEarned} 🪙</span>
                      <span className="text-[9px] text-stone-500">
                        {new Date(act.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Standard Bottom-Right Back Button */}
      <BottomRightBackButton onClick={onBack} label="Back to Menu" />
    </div>
  );
};
