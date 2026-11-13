import React, { useState } from 'react';

export interface Character3DProps {
  pose?: 'idle' | 'eating_cheese' | 'running' | 'squashed' | 'celebrate' | 'surprised' | 'chasing_with_mallet' | 'swinging_mallet';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showCheese?: boolean;
}

// 1. REALISTIC 3D JERRY (Exact 3D CGI structure matching the movie image)
export const Realistic3DJerry: React.FC<Character3DProps> = ({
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

  // Select realistic 3D asset image source based on action state
  let imgSrc = '/assets/jerry_3d.png';
  if (isSquashed) {
    imgSrc = '/assets/jerry_3d_squashed.png';
  } else if (isEating) {
    imgSrc = '/assets/jerry_3d_cheese.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* DIZZY ORBITING STARS (When hit by mallet) */}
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

      {/* Realistic 3D CGI Image Render with transparent background */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="3D Jerry the Mouse"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] ${
            isSquashed ? 'animate-squash' : isCelebrating ? 'animate-cartoonJump' : isEating ? 'animate-cheeseEat' : isRunning ? 'animate-cartoonWobble' : ''
          }`}
        />
      ) : (
        /* Fallback Vector Artwork */
        <div className="w-full h-full flex items-center justify-center text-4xl">
          🐭
        </div>
      )}
    </div>
  );
};

// 2. REALISTIC 3D TOM (Exact 3D CGI structure matching the movie image)
export const Realistic3DTom: React.FC<Character3DProps> = ({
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

  const isChasing = pose === 'chasing_with_mallet';
  const isSwinging = pose === 'swinging_mallet';
  const isCelebrating = pose === 'celebrate';
  const isSurprised = pose === 'surprised';

  // Select realistic 3D asset image source based on action state
  let imgSrc = '/assets/tom_3d.png';
  if (isSwinging) {
    imgSrc = '/assets/tom_3d_hit.png';
  } else if (isChasing) {
    imgSrc = '/assets/tom_3d_mallet.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* Realistic 3D CGI Image Render with transparent background */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="3D Tom the Cat"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.65)] ${
            isSwinging ? 'animate-malletSwing' : isCelebrating ? 'animate-cartoonJump' : isChasing ? 'animate-cartoonWobble' : ''
          }`}
        />
      ) : (
        /* Fallback Vector Artwork */
        <div className="w-full h-full flex items-center justify-center text-5xl">
          🐱
        </div>
      )}
    </div>
  );
};
