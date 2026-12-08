import React, { useState } from 'react';

// Cute High-Quality Cartoon Characters (Exact from reference, no names/labels/titles)
const ASSET_MOUSE_CHARACTER = '/assets/jerry_cute_perfect.png';
const ASSET_CAT_CHARACTER = '/assets/tom_cute_perfect.png';

export interface CharacterProps {
  pose?: 'idle' | 'celebrate' | 'wrong_react';
  hidden?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showCheese?: boolean;
}

/**
 * 1. LEFT CHARACTER (Cute Mouse beside Question)
 * - Small and cute (~4 cm equivalent)
 * - Natural subtle idle breathing
 * - Cute celebration on correct answer
 * - Disappears completely on 3 consecutive wrong answers
 * - NO names, labels, or text
 */
export const ExactJerryBeside: React.FC<CharacterProps> = ({
  pose = 'idle',
  hidden = false,
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);
  const isCelebrating = pose === 'celebrate';
  const isWrongReact = pose === 'wrong_react';

  if (hidden) {
    return null;
  }

  return (
    <div
      className={`relative flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${className}`}
      aria-hidden="true"
    >
      {/* Floating Sparkle on correct answer */}
      {isCelebrating && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 animate-bounce flex items-center gap-1 bg-amber-400 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
          <span>✨</span>
          <span>+1</span>
        </div>
      )}

      {/* Cute Character Sprite: No boxes, no cards, transparent natural placement */}
      {!imgError ? (
        <div className="w-16 sm:w-20 h-20 sm:h-24 flex items-end justify-center">
          <img
            src={ASSET_MOUSE_CHARACTER}
            alt=""
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] transition-transform duration-300 ${
              isCelebrating
                ? 'animate-cartoonJump scale-110'
                : isWrongReact
                ? '-rotate-6 scale-95 opacity-90'
                : 'animate-cartoonHover'
            }`}
          />
        </div>
      ) : (
        <div className="w-12 h-12 flex items-center justify-center text-2xl animate-pulse">
          🐭
        </div>
      )}
    </div>
  );
};

/**
 * 2. RIGHT CHARACTER (Cute Cat beside Question)
 * - Small and cute (~5-6 cm equivalent)
 * - Natural subtle idle breathing
 * - Friendly smiling celebration on correct answer
 * - Disappears completely on 3 consecutive wrong answers
 * - NO names, labels, or text
 */
export const ExactTomBeside: React.FC<CharacterProps> = ({
  pose = 'idle',
  hidden = false,
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);
  const isCelebrating = pose === 'celebrate';
  const isWrongReact = pose === 'wrong_react';

  if (hidden) {
    return null;
  }

  return (
    <div
      className={`relative flex flex-col items-center select-none pointer-events-none transition-all duration-300 ${className}`}
      aria-hidden="true"
    >
      {isWrongReact && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 text-sm animate-bounce">
          😮
        </div>
      )}
      {/* Cute Character Sprite: No boxes, no cards, transparent natural placement */}
      {!imgError ? (
        <div className="w-20 sm:w-24 h-28 sm:h-32 flex items-end justify-center">
          <img
            src={ASSET_CAT_CHARACTER}
            alt=""
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain filter drop-shadow-[0_6px_16px_rgba(0,0,0,0.7)] transition-transform duration-300 ${
              isCelebrating
                ? 'animate-cartoonBounce scale-105'
                : isWrongReact
                ? 'rotate-6 scale-105'
                : 'animate-cartoonHover'
            }`}
          />
        </div>
      ) : (
        <div className="w-14 h-14 flex items-center justify-center text-3xl animate-pulse">
          🐱
        </div>
      )}
    </div>
  );
};

/**
 * 3. THREE CONSECUTIVE WRONG ANSWERS REACTION
 * - Both side character pictures are completely removed/hidden!
 * - NO fighting picture is displayed anywhere!
 * - Only a respectful, encouraging learning message appears.
 */
export const EncouragingLearningReaction: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  return (
    <div className={`relative w-full flex flex-col items-center justify-center py-2 animate-fadeIn select-none ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900/90 border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-serif font-bold shadow-xl animate-pulse">
        <span>🌸</span>
        <span>Take a deep breath! Every question is a stepping stone to wisdom.</span>
      </div>
    </div>
  );
};

// Aliases for backwards compatibility in other views (without any labels or text)
export const Realistic3DJerry = ExactJerryBeside;
export const Realistic3DTom = ExactTomBeside;
export const TomCat = ExactTomBeside;
export const JerryMouse = ExactJerryBeside;
export const ExactFightingReaction = EncouragingLearningReaction;
