import React, { useState } from 'react';

// Exact Character Assets supplied by user
const ASSET_TOM_STANDING = '/assets/tom_standing_exact.png';
const ASSET_JERRY_STANDING = '/assets/jerry_standing_exact.png';
const ASSET_TOM_JERRY_FIGHT = '/assets/tom_and_jerry_fight_exact.png';

export interface CharacterProps {
  pose?: 'idle' | 'celebrate' | 'wrong_react' | 'running';
  className?: string;
}

// 1. JERRY STANDING BESIDE QUESTION (Exact Reference Image 2: Jerry standing alone cheerful)
// Small, proportionate height ~4 cm (approx 48px to 56px)
export const ExactJerryBeside: React.FC<CharacterProps> = ({
  pose = 'idle',
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);
  const isCelebrating = pose === 'celebrate';
  const isWrong = pose === 'wrong_react';

  return (
    <div className={`relative flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${className}`}>
      {/* Floating Golden Cheese pop on correct answer */}
      {isCelebrating && (
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 animate-bounce flex items-center gap-1 bg-amber-400 text-stone-950 text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-md whitespace-nowrap">
          <span>🧀</span>
          <span>+1</span>
        </div>
      )}

      {/* Jerry Exact Sprite: Sourced from user's Jerry standing image */}
      {!imgError ? (
        <div className="w-11 sm:w-13 h-12 sm:h-14 flex items-end justify-center">
          <img
            src={ASSET_JERRY_STANDING}
            alt="Jerry"
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)] ${
              isCelebrating
                ? 'animate-cartoonJump scale-110'
                : isWrong
                ? 'animate-pulse opacity-90'
                : 'animate-cartoonHover'
            }`}
          />
        </div>
      ) : (
        <span className="text-2xl">🐭</span>
      )}
      <span className="text-[9px] font-serif font-bold text-amber-300/80 mt-0.5 tracking-tight">
        Jerry
      </span>
    </div>
  );
};

// 2. TOM STANDING BESIDE QUESTION (Exact Reference Image 3: Tom standing alone with arms crossed)
// Small, proportionate height ~5-6 cm (approx 62px to 72px)
export const ExactTomBeside: React.FC<CharacterProps> = ({
  pose = 'idle',
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);
  const isCelebrating = pose === 'celebrate';
  const isWrong = pose === 'wrong_react';

  return (
    <div className={`relative flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${className}`}>
      {/* Tom Exact Sprite: Sourced from user's Tom standing with arms crossed image */}
      {!imgError ? (
        <div className="w-13 sm:w-15 h-16 sm:h-18 flex items-end justify-center">
          <img
            src={ASSET_TOM_STANDING}
            alt="Tom"
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain filter drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)] ${
              isCelebrating
                ? 'animate-cartoonBounce scale-105'
                : isWrong
                ? 'animate-pulse'
                : 'animate-cartoonHover'
            }`}
          />
        </div>
      ) : (
        <span className="text-3xl">🐱</span>
      )}
      <span className="text-[9px] font-serif font-bold text-amber-300/80 mt-0.5 tracking-tight">
        Tom
      </span>
    </div>
  );
};

// 3. THREE CONSECUTIVE WRONG ANSWERS: EXACT FIGHTING REFERENCE IMAGE
// Sourced from exact user reference Image 1: Tom lunging & chasing Jerry
export const ExactFightingReaction: React.FC<{
  onDismiss?: () => void;
  className?: string;
}> = ({ onDismiss, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative w-full flex flex-col items-center justify-center py-2 animate-fadeIn select-none ${className}`}>
      {/* Exact fighting reference image display */}
      {!imgError ? (
        <div className="relative max-w-xs sm:max-w-sm h-28 sm:h-32 flex items-center justify-center">
          <img
            src={ASSET_TOM_JERRY_FIGHT}
            alt="Tom chasing Jerry"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.8)] animate-cartoonWobble"
          />
          {/* Comic slapstick dust clouds */}
          <span className="absolute bottom-1 left-4 text-xs opacity-75">💨</span>
          <span className="absolute bottom-1 right-6 text-xs opacity-75">💥</span>
        </div>
      ) : (
        <div className="text-3xl animate-bounce">🐱💨🐭</div>
      )}

      {/* Encouragement message: stays clean and readable */}
      <div className="mt-1 flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900/90 border border-amber-400/40 text-amber-200 text-xs font-serif font-bold shadow-lg">
        <span>🛡️</span>
        <span>Three Misses! Don't Give Up — Every Mistake Helps You Learn!</span>
      </div>
    </div>
  );
};

// Aliases for backwards compatibility in other views (e.g. Welcome screen header)
export const Realistic3DJerry = ExactJerryBeside;
export const Realistic3DTom = ExactTomBeside;
