import React, { useEffect } from 'react';
import { Question } from '../../types/game';
import { Realistic3DJerry, Realistic3DTom } from '../cartoon/CartoonCharacters';
import { Star, Award, RotateCcw, Home, BookOpen, CheckCircle } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';
import confetti from 'canvas-confetti';

interface QuizResultsProps {
  score: number;
  correctCount: number;
  totalQuestions: number;
  cheeseCollected: number;
  stars: number;
  incorrectQuestions: Question[];
  onRetry: () => void;
  onHome: () => void;
  onNextLevel?: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  score,
  correctCount,
  totalQuestions,
  cheeseCollected,
  stars,
  incorrectQuestions,
  onRetry,
  onHome,
  onNextLevel
}) => {
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  useEffect(() => {
    // Grand celebration confetti shower on level completion
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
    });
  }, []);

  // Motivational message
  let motivationalMessage = "Every Mistake Helps You Learn!";
  if (percentage >= 90) motivationalMessage = "Amazing! You Are an Indian History & Culture Star!";
  else if (percentage >= 70) motivationalMessage = "Fantastic! You Are Becoming a Knowledge Champion!";
  else if (percentage >= 50) motivationalMessage = "Splendid Effort! Keep Learning & Discovering!";

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* SEAMLESS PODIUM CELEBRATION (No separate rectangular box!) */}
      <div className="w-full flex items-end justify-center gap-6 md:gap-14 pt-4 select-none">
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-amber-300 font-serif mb-1">3D Tom</span>
          <Realistic3DTom pose="celebrate" size="lg" />
        </div>

        {/* Center Podium Medal */}
        <div className="flex flex-col items-center justify-center mb-6">
          <span className="text-4xl animate-bounce">👑</span>
          <span className="text-xs font-black tracking-widest text-gold-gradient uppercase mt-1">
            VICTORIOUS QUEST
          </span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-amber-300 font-serif mb-1">3D Jerry</span>
          <Realistic3DJerry pose="eating_cheese" size="lg" showCheese={true} />
        </div>
      </div>

      {/* Main Results Card */}
      <div className="gold-card p-6 md:p-8 text-center flex flex-col items-center">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
          Quest Complete
        </span>

        <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-gold-gradient mb-2">
          {percentage >= 70 ? 'Glorious Victory!' : 'Knowledge Gained!'}
        </h1>

        <p className="text-sm md:text-base text-amber-200/90 italic font-serif mb-6 max-w-lg">
          "{motivationalMessage}"
        </p>

        {/* Stars */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {[1, 2, 3].map(s => (
            <Star
              key={s}
              className={`w-10 h-10 ${
                s <= stars
                  ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_#FACC15] animate-bounceShort'
                  : 'text-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-8">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <span className="block text-xs text-amber-200/60 font-semibold mb-1">Total Score</span>
            <span className="text-2xl font-black text-amber-300 font-mono">{score}</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <span className="block text-xs text-amber-200/60 font-semibold mb-1">Accuracy</span>
            <span className="text-2xl font-black text-emerald-400 font-mono">{percentage}%</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <span className="block text-xs text-amber-200/60 font-semibold mb-1">Correct Answers</span>
            <span className="text-2xl font-black text-amber-200 font-mono">{correctCount} / {totalQuestions}</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <span className="block text-xs text-amber-200/60 font-semibold mb-1">Jerry's Cheese</span>
            <span className="text-2xl font-black text-yellow-400 font-mono">+{cheeseCollected} 🧀</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => { soundManager.playClick(); onRetry(); }}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 flex items-center gap-2 text-sm font-bold shadow-md transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          {onNextLevel && (
            <button
              onClick={() => { soundManager.playClick(); onNextLevel(); }}
              className="btn-royal-gold px-8 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl"
            >
              <Award className="w-4 h-4" />
              <span>Continue to Next Quest</span>
            </button>
          )}

          <button
            onClick={() => { soundManager.playClick(); onHome(); }}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 flex items-center gap-2 text-sm font-bold shadow-md transition"
          >
            <Home className="w-4 h-4" />
            <span>Main Menu</span>
          </button>
        </div>
      </div>

      {/* Incorrect Answers Review Section */}
      {incorrectQuestions.length > 0 && (
        <div className="gold-card p-6 md:p-8">
          <div className="flex items-center gap-2 text-amber-400 font-serif font-bold text-lg mb-4">
            <BookOpen className="w-5 h-5" />
            <span>Review Missed Questions ({incorrectQuestions.length})</span>
          </div>

          <div className="flex flex-col gap-4">
            {incorrectQuestions.map((q, idx) => (
              <div key={q.id || idx} className="p-4 rounded-xl bg-slate-950/70 border border-rose-500/30">
                <h4 className="text-sm font-bold text-amber-100 mb-2">
                  {idx + 1}. {q.question}
                </h4>
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Correct Answer: {String(q.correctAnswer)}</span>
                </div>
                <p className="text-xs text-amber-100/80 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-amber-500/10">
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
