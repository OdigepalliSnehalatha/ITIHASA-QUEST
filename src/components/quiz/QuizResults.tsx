import React, { useEffect, useState } from 'react';
import { Question } from '../../types/game';
import { Realistic3DJerry, Realistic3DTom } from '../cartoon/CartoonCharacters';
import { themeBackgroundService } from '../../services/themeBackgroundService';
import { Star, Award, RotateCcw, Home, BookOpen, CheckCircle, Coins, Unlock, Gem } from 'lucide-react';
import { TreasureChest } from '../../services/economyAndStateService';
import { soundManager } from '../../audio/soundManager';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import confetti from 'canvas-confetti';

interface QuizResultsProps {
  themeId: string;
  themeName: string;
  levelNumber: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  cheeseCollected: number;
  goldEarned: number;
  diamondsEarned?: number;
  chestGranted?: TreasureChest | null;
  stars: number;
  maxCombo?: number;
  isBossCleared?: boolean;
  nextLevelUnlocked: boolean;
  hasNextLevel: boolean;
  incorrectQuestions: Question[];
  onRetry: () => void;
  onHome: () => void;
  onNextLevel?: () => void;
  onOpenTreasureHunt?: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  themeId,
  themeName,
  levelNumber,
  score,
  correctCount,
  totalQuestions,
  goldEarned,
  diamondsEarned = 0,
  chestGranted = null,
  stars,
  maxCombo = 0,
  isBossCleared = false,
  nextLevelUnlocked,
  hasNextLevel,
  incorrectQuestions,
  onRetry,
  onHome,
  onNextLevel,
  onOpenTreasureHunt
}) => {
  const wrongCount = Math.max(0, totalQuestions - correctCount);
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Permanent static category panoramic background (never slideshows or changes)
  const panoramaImage = themeBackgroundService.getLevelMapPanorama(themeId);

  // Subtle score count-up & treasure chest opening UI animation without moving background
  const [displayedScore, setDisplayedScore] = useState(0);
  const [displayedGold, setDisplayedGold] = useState(0);
  const [chestOpened, setChestOpened] = useState(false);

  useEffect(() => {
    soundManager.startCategoryMusic(themeId);
    soundManager.playScoreScreenOpen();

    const starTimer = window.setTimeout(() => {
      soundManager.playEarnStars(stars);
    }, 300);

    const chestTimer = window.setTimeout(() => {
      setChestOpened(true);
      soundManager.playTreasureUnlock();
    }, 600);

    const goldTimer = window.setTimeout(() => {
      if (goldEarned > 0) soundManager.playEarnGold();
    }, 750);

    const unlockTimer = window.setTimeout(() => {
      if (nextLevelUnlocked && hasNextLevel) {
        soundManager.playLevelUnlocked();
      }
    }, 1050);

    // Count-up animation for score and gold
    const duration = 650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayedScore(Math.round(score * eased));
      setDisplayedGold(Math.round(goldEarned * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
    });

    return () => {
      clearTimeout(starTimer);
      clearTimeout(chestTimer);
      clearTimeout(goldTimer);
      clearTimeout(unlockTimer);
      cancelAnimationFrame(rafId);
    };
  }, [themeId, score, goldEarned, stars, nextLevelUnlocked, hasNextLevel]);

  let motivationalMessage = 'Every Mistake Helps You Learn!';
  if (percentage >= 90) motivationalMessage = 'Amazing! You Are an Indian History & Culture Star!';
  else if (percentage >= 70) motivationalMessage = 'Fantastic! You Are Becoming a Knowledge Champion!';
  else if (percentage >= 50) motivationalMessage = 'Splendid Effort! Keep Learning & Discovering!';

  const handleBackToMap = () => {
    soundManager.playBackReturn();
    onHome();
  };

  return (
    <div
      className="relative w-screen min-h-screen flex flex-col text-amber-50 select-none overflow-x-hidden bg-stone-950 p-4 sm:p-6 pb-24"
      style={{ width: '100vw', minHeight: '100dvh' }}
    >
      {/* STATIC PERMANENT CATEGORY BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-stone-950">
        {panoramaImage && (
          <img
            src={panoramaImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            draggable={false}
          />
        )}
        <div className="absolute inset-0 bg-stone-950/78 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn">
        {/* Small Victory Characters Celebration (Cat on Left, Mouse on Right) */}
        <div className="w-full flex items-end justify-center gap-6 md:gap-14 pt-2 select-none">
          <div className="flex flex-col items-center">
            <Realistic3DTom pose="celebrate" />
          </div>

          <div className="flex flex-col items-center justify-center mb-4">
            <span className="text-4xl animate-bounce">👑</span>
            <span className="text-xs font-black tracking-widest text-gold-gradient uppercase mt-1">
              {themeName} • LEVEL {levelNumber}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Realistic3DJerry pose="celebrate" />
          </div>
        </div>

        {/* Main Score & Completion Card */}
        <div className="gold-card p-6 md:p-8 text-center flex flex-col items-center bg-stone-950/85 backdrop-blur-xl">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
            Level Complete
          </span>

          <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-gold-gradient mb-2">
            {percentage >= 70 ? 'Glorious Victory!' : 'Knowledge Gained!'}
          </h1>

          <p className="text-sm md:text-base text-amber-200/90 italic font-serif mb-5 max-w-lg">
            "{motivationalMessage}"
          </p>

          {/* Stars Display */}
          <div className="flex items-center justify-center gap-3 mb-4">
            {[1, 2, 3].map(s => (
              <Star
                key={s}
                className={`w-10 h-10 transition-all duration-300 ${
                  s <= stars
                    ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_#FACC15] scale-110'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Interactive Treasure Chest Opening Reward Box */}
          <button
            onClick={() => {
              setChestOpened(true);
              soundManager.playTreasureUnlock();
            }}
            className={`mb-5 px-6 py-3 rounded-2xl border transition-all duration-500 flex items-center gap-3 ${
              chestOpened
                ? 'bg-amber-950/75 border-yellow-400/60 shadow-[0_0_24px_rgba(250,204,21,0.3)] scale-105'
                : 'bg-stone-900/90 border-amber-500/40 animate-pulse'
            }`}
          >
            <span className="text-3xl">{chestOpened ? '🪙✨🏆' : '🧰'}</span>
            <div className="text-left">
              <div className="text-xs font-bold text-yellow-300 uppercase tracking-wider">
                {chestOpened ? 'Victory Treasure Opened!' : 'Tap to Open Reward Chest'}
              </div>
              <div className="text-[11px] text-amber-100/90">
                +{displayedGold} Coins Earned {diamondsEarned > 0 ? `• +${diamondsEarned} 💎` : ''}
                {maxCombo >= 2 ? ` • Best Combo: ${maxCombo}x` : ''}
                {isBossCleared ? ' • 🐉 Boss Defeated!' : ''}
              </div>
              {chestGranted && (
                <div className="text-[10px] font-bold text-cyan-300 mt-0.5 flex items-center gap-1">
                  <Gem className="w-3 h-3" />
                  <span>New Vault Reward Unlocked: {chestGranted.title}!</span>
                </div>
              )}
            </div>
          </button>

          {/* Next-Level Status Pill */}
          {hasNextLevel ? (
            <div
              className={`mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold ${
                nextLevelUnlocked
                  ? 'bg-emerald-950/75 border-emerald-400/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                  : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
              }`}
            >
              <Unlock className="w-4 h-4" />
              <span>
                {nextLevelUnlocked
                  ? `Level ${levelNumber + 1} Unlocked! Ready for Next Adventure`
                  : `Level ${levelNumber + 1} is Unlocked & Ready`}
              </span>
            </div>
          ) : (
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-amber-950/70 border-amber-400/60 text-amber-200 text-xs font-bold">
              <span>🏆</span>
              <span>Final Level of {themeName} Mastered!</span>
            </div>
          )}

          {/* Complete Stats Grid: Score, Correct Answers, Wrong Answers, Gold Earned */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full mb-8">
            <div className="p-4 rounded-xl bg-slate-900/85 border border-amber-500/25">
              <span className="block text-[11px] text-amber-200/70 font-semibold mb-1">Score</span>
              <span className="text-2xl font-black text-amber-300 font-mono">{displayedScore}</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/85 border border-emerald-500/30">
              <span className="block text-[11px] text-emerald-300/80 font-semibold mb-1">Correct</span>
              <span className="text-2xl font-black text-emerald-400 font-mono">{correctCount}</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/85 border border-rose-500/30">
              <span className="block text-[11px] text-rose-300/80 font-semibold mb-1">Wrong</span>
              <span className="text-2xl font-black text-rose-400 font-mono">{wrongCount}</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/85 border border-sky-500/30">
              <span className="block text-[11px] text-sky-300/80 font-semibold mb-1">Accuracy</span>
              <span className="text-2xl font-black text-sky-300 font-mono">{percentage}%</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/85 border border-yellow-500/35 col-span-2 sm:col-span-1">
              <span className="text-[11px] text-yellow-200/80 font-semibold mb-1 flex items-center justify-center gap-1">
                <Coins className="w-3.5 h-3.5 text-yellow-400" />
                <span>Gold Earned</span>
              </span>
              <span className="text-2xl font-black text-yellow-400 font-mono">+{displayedGold} 🪙</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => { soundManager.playLevelStart(); onRetry(); }}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 flex items-center gap-2 text-sm font-bold shadow-md transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>

            {onNextLevel && (
              <button
                onClick={() => { soundManager.playLevelStart(); onNextLevel(); }}
                className="btn-royal-gold px-8 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl hover:scale-[1.02] active:scale-95 transition"
              >
                <Award className="w-4 h-4" />
                <span>Start Level {levelNumber + 1}</span>
              </button>
            )}

            <button
              onClick={handleBackToMap}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 flex items-center gap-2 text-sm font-bold shadow-md transition"
            >
              <Home className="w-4 h-4" />
              <span>Level Map</span>
            </button>

            {onOpenTreasureHunt && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenTreasureHunt();
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-900/90 to-amber-900/90 hover:from-cyan-800 hover:to-amber-800 text-cyan-100 border border-cyan-400/50 flex items-center gap-2 text-sm font-bold shadow-lg transition"
              >
                <Gem className="w-4 h-4 text-cyan-300" />
                <span>{chestGranted ? 'Open Earned Treasure' : 'Treasure Hunt'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Incorrect Answers Review Section */}
        {incorrectQuestions.length > 0 && (
          <div className="gold-card p-6 md:p-8 bg-stone-950/85 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-amber-400 font-serif font-bold text-lg mb-4">
              <BookOpen className="w-5 h-5" />
              <span>Review Missed Questions ({incorrectQuestions.length})</span>
            </div>

            <div className="flex flex-col gap-4">
              {incorrectQuestions.map((q, idx) => (
                <div key={q.id || idx} className="p-4 rounded-xl bg-slate-950/80 border border-rose-500/30">
                  <h4 className="text-sm font-bold text-amber-100 mb-2">
                    {idx + 1}. {q.question}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Correct Answer: {String(q.correctAnswer)}</span>
                  </div>
                  <p className="text-xs text-amber-100/80 leading-relaxed bg-slate-900/70 p-3 rounded-lg border border-amber-500/10">
                    {q.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomRightBackButton onClick={handleBackToMap} label="Return to Level Map" />
    </div>
  );
};
