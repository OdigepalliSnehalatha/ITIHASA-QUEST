import React, { useState } from 'react';

export interface CharacterProps {
  pose?: 'idle' | 'eating_cheese' | 'running' | 'squashed' | 'celebrate' | 'surprised' | 'crying' | 'chasing' | 'chasing_with_mallet' | 'swinging_mallet';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showCheese?: boolean;
}

// 1. JERRY THE MOUSE (Using the exact user-uploaded single image)
export const Realistic3DJerry: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = '',
  showCheese = false
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: 'w-20 h-24 md:w-24 md:h-28',
    md: 'w-28 h-34 md:w-36 md:h-44',
    lg: 'w-36 h-44 md:w-48 md:h-60',
    xl: 'w-48 h-60 md:w-60 md:h-76'
  };

  const isEating = pose === 'eating_cheese' || showCheese;
  const isRunning = pose === 'running';
  const isSquashed = pose === 'squashed';
  const isCelebrating = pose === 'celebrate';

  // Select asset image source based on action state
  let imgSrc = '/assets/jerry_standing_exact.png';
  if (isSquashed) {
    imgSrc = '/assets/jerry_squashed_exact.png';
  } else if (isEating) {
    imgSrc = '/assets/jerry_cheese_exact.png';
  } else if (isRunning) {
    imgSrc = '/assets/jerry_running_exact.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* DIZZY ORBITING STARS (When squashed or hit) */}
      {isSquashed && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center animate-dizzyStars pointer-events-none">
          <span className="text-2xl drop-shadow-[0_0_12px_#FACC15]">💫</span>
          <span className="text-base text-yellow-300 font-bold ml-1">✦</span>
          <span className="text-xs text-amber-400 font-bold ml-1">✧</span>
        </div>
      )}

      {/* FLOATING CHEESE BANNER (When correct answer) */}
      {isEating && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 animate-cheesePop flex flex-col items-center">
          <span className="text-xs font-black bg-gradient-to-r from-amber-400 to-yellow-400 text-stone-950 px-2.5 py-0.5 rounded-full shadow-xl border-2 border-yellow-100 flex items-center gap-1">
            <span>🧀</span>
            <span>+1 CHEESE</span>
          </span>
        </div>
      )}

      {/* Jerry transparent image with gentle cartoon hover / action bounce */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="Jerry the Mouse"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] ${
            isSquashed ? 'animate-squash' :
            isCelebrating ? 'animate-cartoonJump' :
            isEating ? 'animate-cheeseEat' :
            isRunning ? 'animate-cartoonWobble' :
            'animate-cartoonHover'
          }`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-4xl">
          🐭
        </div>
      )}
    </div>
  );
};

// 2. TOM THE CAT (Using the exact user-uploaded single image)
export const Realistic3DTom: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeMap = {
    sm: 'w-24 h-28 md:w-32 md:h-38',
    md: 'w-36 h-44 md:w-48 md:h-60',
    lg: 'w-48 h-60 md:w-64 md:h-80',
    xl: 'w-60 h-76 md:w-76 md:h-96'
  };

  const isCrying = pose === 'crying';
  const isChasing = pose === 'chasing' || pose === 'chasing_with_mallet';
  const isSwinging = pose === 'swinging_mallet';
  const isCelebrating = pose === 'celebrate';

  // Select asset image source based on action state
  let imgSrc = '/assets/tom_standing_exact.png';
  if (isCrying) {
    imgSrc = '/assets/tom_crying_exact.png';
  } else if (isSwinging) {
    imgSrc = '/assets/tom_3d_hit.png';
  } else if (pose === 'chasing_with_mallet') {
    imgSrc = '/assets/tom_3d_mallet.png';
  } else if (isChasing) {
    imgSrc = '/assets/tom_running_exact.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* Crying Tears Effect */}
      {isCrying && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center animate-bounce">
          <span className="text-xl">😭</span>
          <span className="text-xs font-bold text-sky-300 ml-1">Boohoo!</span>
        </div>
      )}

      {/* Tom transparent image with gentle cartoon hover / action bounce */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="Tom the Cat"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.65)] ${
            isCrying ? 'animate-pulse' :
            isSwinging ? 'animate-malletSwing' :
            isCelebrating ? 'animate-cartoonJump' :
            isChasing ? 'animate-cartoonWobble' :
            'animate-cartoonHover'
          }`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-5xl">
          🐱
        </div>
      )}
    </div>
  );
};

// 3. TOM AND JERRY FIGHTING / CHASE SCENE (Using the exact user-uploaded fighting image)
export const FightingTomAndJerry: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md'
}) => {
  const sizeMap = {
    sm: 'w-48 h-32 md:w-64 md:h-40',
    md: 'w-72 h-48 md:w-96 md:h-60',
    lg: 'w-96 h-60 md:w-[480px] md:h-72'
  };

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      <img
        src="/assets/tom_and_jerry_fight_exact.png"
        alt="Tom Chasing Jerry Fighting Scene"
        className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] animate-cartoonWobble"
      />
    </div>
  );
};
