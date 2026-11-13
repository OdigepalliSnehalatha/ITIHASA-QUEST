import React from 'react';
import { PlayerStats, Achievement, CategoryId } from '../../types/game';
import { CATEGORY_INFO } from '../../data/questions';
import { INITIAL_ACHIEVEMENTS } from '../../data/achievements';
import { Award, Trophy, Star, Flame, CheckCircle, Shield, ChevronRight } from 'lucide-react';

interface ProgressDashboardProps {
  stats: PlayerStats;
  onBack: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ stats, onBack }) => {
  const accuracy = stats.questionsAnswered > 0
    ? Math.round((stats.questionsCorrect / stats.questionsAnswered) * 100)
    : 0;

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="gold-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-gold-gradient">
              Knowledge Dashboard & Hall of Fame
            </h1>
          </div>
          <p className="text-xs md:text-sm text-amber-200/70 mt-1">
            Track your journey through Indian wisdom, historical mastery, and rewards.
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 text-xs md:text-sm"
        >
          Back to Menu
        </button>
      </div>

      {/* Main Stats Overview Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">👑</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Total Score</span>
          <span className="text-xl font-mono font-black text-amber-300">{stats.totalScore}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">🧀</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Jerry's Cheese</span>
          <span className="text-xl font-mono font-black text-yellow-300">{stats.cheeseCount}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">🪙</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Gold Coins</span>
          <span className="text-xl font-mono font-black text-amber-400">{stats.goldCoins}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">🔥</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Best Streak</span>
          <span className="text-xl font-mono font-black text-orange-400">{stats.bestStreak}</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">🎯</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Accuracy</span>
          <span className="text-xl font-mono font-black text-emerald-400">{accuracy}%</span>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center">
          <span className="text-2xl mb-1 block">📜</span>
          <span className="text-xs text-amber-200/60 font-semibold block">Answered</span>
          <span className="text-xl font-mono font-black text-amber-200">{stats.questionsAnswered}</span>
        </div>
      </div>

      {/* Category Mastery Progress */}
      <div className="gold-card p-6 md:p-8">
        <h2 className="font-serif text-lg font-bold text-amber-300 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-400" />
          <span>Category Knowledge Mastery</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(CATEGORY_INFO).map(([catKey, info]) => {
            const catStat = stats.categoryStats[catKey as CategoryId] || { answered: 0, correct: 0 };
            const catAccuracy = catStat.answered > 0
              ? Math.round((catStat.correct / catStat.answered) * 100)
              : 0;

            return (
              <div key={catKey} className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{info.icon}</span>
                    <span className="font-bold text-xs md:text-sm text-amber-100">{info.name}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {catStat.correct} / {catStat.answered} ({catAccuracy}%)
                  </span>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-amber-500/10">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                    style={{ width: `${Math.min(100, catAccuracy)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trophy Room & Achievements */}
      <div className="gold-card p-6 md:p-8">
        <h2 className="font-serif text-lg font-bold text-amber-300 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-400" />
          <span>Achievements & Badges</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INITIAL_ACHIEVEMENTS.map((ach) => {
            // Check dynamic condition
            let unlocked = false;
            if (ach.id === 'ach_first_correct' && stats.questionsCorrect >= 1) unlocked = true;
            if (ach.id === 'ach_cheese_10' && stats.cheeseCount >= 10) unlocked = true;
            if (ach.id === 'ach_streak_3' && stats.bestStreak >= 3) unlocked = true;
            if (ach.id === 'ach_streak_5' && stats.bestStreak >= 5) unlocked = true;
            if (ach.id === 'ach_ramayana' && (stats.categoryStats.ramayana?.correct || 0) >= 5) unlocked = true;
            if (ach.id === 'ach_mahabharata' && (stats.categoryStats.mahabharata?.correct || 0) >= 5) unlocked = true;
            if (ach.id === 'ach_vedas' && (stats.categoryStats.sacred_literature?.correct || 0) >= 5) unlocked = true;
            if (ach.id === 'ach_science' && (stats.categoryStats.science_math?.correct || 0) >= 5) unlocked = true;
            if (ach.id === 'ach_first_level' && stats.totalScore >= 300) unlocked = true;

            return (
              <div
                key={ach.id}
                className={`p-4 rounded-xl border flex items-start gap-3 transition ${
                  unlocked
                    ? 'bg-amber-950/60 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'bg-slate-900/40 border-slate-800 opacity-50'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 border ${
                    unlocked
                      ? 'bg-amber-500/20 border-amber-400'
                      : 'bg-slate-800 border-slate-700'
                  }`}
                >
                  {ach.icon}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-xs md:text-sm text-amber-100">{ach.title}</h3>
                    {unlocked && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <p className="text-[11px] text-amber-200/70 mt-0.5 leading-snug">
                    {ach.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-[10px] font-bold text-amber-400">
                    <span>+{ach.rewardCheese} 🧀</span>
                    <span>+{ach.rewardCoins} 🪙</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
