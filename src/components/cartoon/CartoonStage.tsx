import React, { useEffect, useState } from 'react';
import { CartoonReactionType } from '../../types/game';
import { TomCat, JerryMouse } from './CartoonCharacters';
import confetti from 'canvas-confetti';

interface CartoonStageProps {
  reaction: CartoonReactionType;
  message?: string;
  subMessage?: string;
  cheeseGained?: number;
  streakCount?: number;
  onRetry?: () => void;
  onContinue?: () => void;
  className?: string;
}

export const CartoonStage: React.FC<CartoonStageProps> = ({
  reaction,
  message,
  subMessage,
  cheeseGained = 0,
  streakCount = 0,
  onRetry,
  onContinue,
  className = ''
}) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; char: string }>>([]);

  // Trigger confetti or particle showers on celebratory reactions
  useEffect(() => {
    if (reaction === 'correct_single') {
      // Small sparkle
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7, x: 0.7 },
        colors: ['#F59E0B', '#FBBF24', '#FDE68A', '#FEF08A']
      });
    } else if (reaction === 'streak_three_correct') {
      // Grand celebratory fireworks
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
      });
    } else if (reaction === 'level_complete' || reaction === 'level_unlocked') {
      // Massive victory explosion
      confetti({
        particleCount: 120,
        spread: 120,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#F59E0B', '#DC2626', '#8B5CF6', '#10B981']
      });
    }
  }, [reaction]);

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border border-amber-500/30 bg-gradient-to-b from-indigo-950/80 via-slate-900/90 to-black/95 shadow-2xl backdrop-blur-md p-4 transition-all duration-500 ${className}`}
      style={{ minHeight: '260px' }}
    >
      {/* Royal Indian Architectural Arch & Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#F59E0B]" />

      {/* Floating Sparkles & Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-6 left-12 text-amber-300/40 text-lg animate-pulse">✦</div>
        <div className="absolute top-16 right-16 text-amber-300/40 text-sm animate-pulse delay-300">✧</div>
        <div className="absolute bottom-12 left-1/4 text-amber-300/30 text-xs animate-ping">✦</div>
      </div>

      {/* STAGE FLOOR */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-stone-950 to-transparent border-t border-amber-500/10">
        <div className="h-full w-full opacity-10 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* --- REACTION 1: CORRECT ANSWER (Rule A) --- */}
      {reaction === 'correct_single' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10 animate-bounceShort">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-600/90 via-teal-600/90 to-emerald-700/90 border border-emerald-400 text-white font-bold shadow-lg shadow-emerald-500/30 text-sm md:text-base">
              <span>✨</span>
              <span>Splendid! Correct Answer!</span>
              <span>🧀 +1 Cheese</span>
            </span>
          </div>

          {/* Character Action Scene */}
          <div className="w-full flex items-end justify-around px-4 md:px-16 mt-4">
            {/* Tom: Shocked & Surprised */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-amber-200/70 mb-1 font-semibold italic">"Wait... he knew that?!"</span>
              <TomCat pose="surprised" size="md" className="animate-pulse" />
            </div>

            {/* Middle: Floating Floating Golden Cheese & Stars */}
            <div className="flex flex-col items-center justify-center mb-10 animate-bounce">
              <div className="relative">
                <span className="text-5xl drop-shadow-[0_0_15px_#FACC15]">🧀</span>
                <span className="absolute -top-3 -right-2 text-xs bg-amber-500 text-black font-extrabold px-1.5 py-0.5 rounded-full shadow">
                  +1
                </span>
              </div>
              <span className="text-xs font-bold text-amber-300 mt-1">Yummy!</span>
            </div>

            {/* Jerry: Celebrating & Dancing Happily */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-amber-200/90 mb-1 font-semibold italic">"Woohoo! Knowledge is power!"</span>
              <JerryMouse pose="happy_dance" size="md" showCheese={true} className="animate-bounce" />
            </div>
          </div>
        </div>
      )}

      {/* --- REACTION 2: WRONG ANSWER (Rule B) --- */}
      {reaction === 'wrong_single' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-600/90 via-red-600/90 to-amber-700/90 border border-rose-400 text-white font-bold shadow-lg shadow-rose-500/30 text-sm md:text-base">
              <span>💨</span>
              <span>Oops! Try Again!</span>
              <span>Every Mistake Helps You Learn!</span>
            </span>
          </div>

          {/* Tom Chasing Jerry Across Stage */}
          <div className="relative w-full flex items-end justify-between px-6 md:px-20 mt-4 overflow-hidden">
            {/* Tom Chasing aggressively but harmlessly */}
            <div className="flex flex-col items-center transform translate-x-4 md:translate-x-12 animate-pulse">
              <span className="text-xs text-red-200 mb-1 font-semibold italic">"Come back here, Jerry!"</span>
              <TomCat pose="chase_run" size="md" />
            </div>

            {/* Cartoon Speed Dust Effect */}
            <div className="text-2xl text-amber-400/60 font-mono tracking-widest animate-ping">
              💨 💨 💨
            </div>

            {/* Jerry Sprinting with comically fast legs */}
            <div className="flex flex-col items-center transform -translate-x-4 md:-translate-x-12 animate-bounceShort">
              <span className="text-xs text-amber-200 mb-1 font-semibold italic">"Gotta review my history!"</span>
              <JerryMouse pose="chased_run" size="md" />
            </div>
          </div>
        </div>
      )}

      {/* --- REACTION 3: THREE CONSECUTIVE CORRECT ANSWERS (Rule C) --- */}
      {reaction === 'streak_three_correct' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10 animate-bounce">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 border-2 border-yellow-200 text-stone-950 font-black shadow-xl shadow-yellow-500/50 text-base md:text-lg">
              <span>👑</span>
              <span>SUPER STREAK! 3 IN A ROW!</span>
              <span>🎉 +50 BONUS COINS!</span>
            </span>
          </div>

          {/* Tom & Jerry Doing Synchronized High-Five Celebration Dance */}
          <div className="w-full flex items-end justify-center gap-6 md:gap-14 mt-3">
            <div className="flex flex-col items-center">
              <span className="text-xs text-amber-300 font-bold mb-1">"You're a genius, Jerry!"</span>
              <TomCat pose="duo_celebrate" size="md" className="animate-bounce" />
            </div>

            {/* Center Fireworks & Medallion */}
            <div className="flex flex-col items-center justify-center mb-8">
              <div className="text-4xl animate-spin-slow">✨</div>
              <span className="text-xl font-black text-amber-300 tracking-wider">UNSTOPPABLE!</span>
              <div className="text-2xl">🎆</div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xs text-amber-300 font-bold mb-1">"We make a great team, Tom!"</span>
              <JerryMouse pose="duo_celebrate" size="md" showCheese={true} className="animate-bounce" />
            </div>
          </div>
        </div>
      )}

      {/* --- REACTION 4: THREE CONSECUTIVE WRONG ANSWERS (Rule D) --- */}
      {reaction === 'streak_three_wrong' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 border border-amber-300 text-white font-bold shadow-lg text-sm md:text-base">
              <span>🛡️</span>
              <span>Don't Give Up! Every Mistake Helps You Learn!</span>
            </span>
          </div>

          {/* Tom Harmlessly Traps Jerry Under Colander while encouraging him */}
          <div className="w-full flex items-end justify-center gap-8 mt-3">
            <div className="flex flex-col items-center">
              <span className="text-xs text-amber-200 mb-1 font-semibold italic">"Caught ya! Let's study together."</span>
              <TomCat pose="catch_trap" size="md" />
            </div>

            {/* Jerry peeking out giggling from under colander */}
            <div className="flex flex-col items-center mb-2">
              <div className="relative">
                <JerryMouse pose="trapped" size="sm" />
                <div className="text-xs bg-amber-900/90 text-amber-200 border border-amber-500 rounded px-2 py-0.5 mt-1 text-center font-bold">
                  "Ready to try again!"
                </div>
              </div>
            </div>
          </div>

          {/* Learning Options */}
          {(onRetry || onContinue) && (
            <div className="flex items-center gap-3 z-10 mt-2">
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="px-4 py-1.5 text-xs md:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg shadow-md transition"
                >
                  🔄 Retry Question
                </button>
              )}
              {onContinue && (
                <button
                  onClick={onContinue}
                  className="px-4 py-1.5 text-xs md:text-sm font-bold bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/40 rounded-lg shadow-md transition"
                >
                  📖 View Explanation & Continue
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* --- REACTION 5: LEVEL COMPLETE (Rule E) --- */}
      {reaction === 'level_complete' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10">
            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 border-2 border-yellow-100 text-stone-950 font-black shadow-xl shadow-amber-500/50 text-base md:text-xl animate-bounce">
              <span>🏆</span>
              <span>LEVEL COMPLETED! VICTORY!</span>
              <span>⭐</span>
            </span>
          </div>

          {/* Winner's Podium Scene */}
          <div className="w-full flex items-end justify-center gap-6 mt-2">
            <div className="flex flex-col items-center">
              <TomCat pose="podium_win" size="md" className="animate-bounce" />
              <div className="w-24 h-12 bg-gradient-to-t from-amber-700 to-amber-600 border border-amber-400 rounded-t-lg flex items-center justify-center font-bold text-black shadow-lg">
                2nd
              </div>
            </div>

            <div className="flex flex-col items-center -mb-2">
              <span className="text-3xl animate-bounce">👑</span>
              <JerryMouse pose="podium_win" size="md" showCheese={true} className="animate-bounce" />
              <div className="w-28 h-20 bg-gradient-to-t from-yellow-500 to-amber-300 border-2 border-yellow-100 rounded-t-lg flex flex-col items-center justify-center font-black text-black shadow-2xl">
                <span>1st</span>
                <span className="text-xs">CHAMPION</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- REACTION 6: UNLOCK A NEW LEVEL / WORLD (Rule F) --- */}
      {reaction === 'level_unlocked' && (
        <div className="relative w-full h-full flex flex-col items-center justify-between py-2 animate-fadeIn">
          {/* Reaction Banner */}
          <div className="text-center z-10">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-600 border-2 border-cyan-300 text-white font-black shadow-xl shadow-cyan-500/40 text-sm md:text-base animate-pulse">
              <span>🌌</span>
              <span>NEW ADVENTURE WORLD UNLOCKED!</span>
              <span>🚀</span>
            </span>
          </div>

          {/* Cinematic Vimana Chariot Flying Into Celestial Glowing Portal */}
          <div className="relative w-full flex items-center justify-center py-4">
            {/* Celestial Swirling Portal */}
            <div className="absolute w-44 h-44 rounded-full border-4 border-dashed border-cyan-400/60 bg-gradient-to-tr from-cyan-900/40 via-purple-900/40 to-amber-500/20 animate-spin-slow blur-[1px]" />

            {/* Flying Chariot with Tom & Jerry */}
            <div className="relative z-10 flex items-center gap-4 bg-gradient-to-r from-amber-900/80 via-yellow-700/80 to-amber-900/80 border-2 border-amber-400 rounded-3xl px-6 py-3 shadow-[0_0_30px_#06B6D4] animate-float-slow">
              <TomCat pose="idle" size="sm" />
              <div className="flex flex-col items-center px-2">
                <span className="text-2xl">🪽</span>
                <span className="text-xs font-black text-amber-200 tracking-wider">VIMANA</span>
              </div>
              <JerryMouse pose="happy_dance" size="sm" showCheese={true} />
            </div>
          </div>

          <div className="text-xs font-bold text-cyan-200 tracking-widest uppercase">
            Embarking on the next grand chapter of Indian history...
          </div>
        </div>
      )}

      {/* --- DEFAULT IDLE STAGE --- */}
      {reaction === 'idle' && (
        <div className="relative w-full h-full flex items-end justify-around px-8 md:px-24 py-4">
          <div className="flex flex-col items-center">
            <span className="text-xs text-amber-300/70 mb-1 font-serif">Tom • The Scholar Cat</span>
            <TomCat pose="idle" size="md" />
          </div>

          <div className="flex flex-col items-center justify-center pb-8 text-center">
            <div className="text-2xl mb-1">📜</div>
            <span className="text-xs md:text-sm font-serif font-bold text-amber-300">ITIHASA ADVENTURE</span>
            <span className="text-[11px] text-amber-100/60 italic">Answer questions to guide our friends!</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xs text-amber-300/70 mb-1 font-serif">Jerry • The Brave Mouse</span>
            <JerryMouse pose="idle" size="md" />
          </div>
        </div>
      )}
    </div>
  );
};
