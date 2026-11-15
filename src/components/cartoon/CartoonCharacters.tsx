import React, { useState } from 'react';

export interface CharacterProps {
  pose?:
    | 'idle'
    | 'celebrate'
    | 'eating_cheese'
    | 'running'
    | 'squashed'
    | 'surprised'
    | 'crying'
    | 'chasing'
    | 'chasing_with_mallet'
    | 'swinging_mallet';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showCheese?: boolean;
}

// 1. JERRY THE MOUSE (Small ~4cm displayed height, proportional & responsive)
export const Realistic3DJerry: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = '',
  showCheese = false
}) => {
  const [imgError, setImgError] = useState(false);

  // Proportional height ~ 4 cm on screen (45px to 64px max)
  const sizeMap = {
    sm: 'h-10 w-9 sm:h-12 sm:w-10',
    md: 'h-12 w-11 sm:h-14 sm:w-12 md:h-16 md:w-14',
    lg: 'h-14 w-12 sm:h-16 sm:w-14 md:h-20 md:w-16'
  };

  const isEating = pose === 'eating_cheese' || showCheese;
  const isRunning = pose === 'running';
  const isSquashed = pose === 'squashed';
  const isCelebrating = pose === 'celebrate';

  // Distinct pose sprites matching the reference character
  let imgSrc = '/assets/jerry_standing_exact.png';
  if (isSquashed) {
    imgSrc = '/assets/jerry_squashed_exact.png';
  } else if (isEating) {
    imgSrc = '/assets/jerry_cheese_exact.png';
  } else if (isCelebrating) {
    imgSrc = '/assets/jerry_celebrate_exact.png';
  } else if (isRunning) {
    imgSrc = '/assets/jerry_running_exact.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 shrink-0 ${sizeMap[size]} ${className}`}>
      {/* Dizzy Orbiting Stars when squashed */}
      {isSquashed && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center animate-dizzyStars pointer-events-none">
          <span className="text-sm drop-shadow-[0_0_8px_#FACC15]">💫</span>
          <span className="text-[10px] text-yellow-300 font-bold ml-0.5">✦</span>
        </div>
      )}

      {/* Floating Cheese Badge on correct answer */}
      {isEating && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 animate-cheesePop flex flex-col items-center pointer-events-none">
          <span className="text-[9px] font-black bg-gradient-to-r from-amber-400 to-yellow-400 text-stone-950 px-1.5 py-0.5 rounded-full shadow-md border border-yellow-100 flex items-center gap-0.5 whitespace-nowrap">
            <span>🧀</span>
            <span>+1 CHEESE</span>
          </span>
        </div>
      )}

      {/* Jerry transparent sprite with proper animation */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="Jerry"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)] ${
            isSquashed
              ? 'animate-squash'
              : isCelebrating
              ? 'animate-cartoonJump'
              : isEating
              ? 'animate-cheeseEat'
              : isRunning
              ? 'animate-cartoonWobble'
              : 'animate-cartoonHover'
          }`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-2xl">
          🐭
        </div>
      )}
    </div>
  );
};

// 2. TOM THE CAT (Small ~5-6cm displayed height, proportional & responsive)
export const Realistic3DTom: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = ''
}) => {
  const [imgError, setImgError] = useState(false);

  // Proportional height ~ 5-6 cm on screen (60px to 84px max)
  const sizeMap = {
    sm: 'h-14 w-10 sm:h-16 sm:w-12',
    md: 'h-16 w-12 sm:h-18 sm:w-14 md:h-20 md:w-16',
    lg: 'h-18 w-14 sm:h-20 sm:w-16 md:h-24 md:w-18'
  };

  const isCrying = pose === 'crying';
  const isChasing = pose === 'chasing' || pose === 'chasing_with_mallet';
  const isSwinging = pose === 'swinging_mallet';
  const isSurprised = pose === 'surprised';
  const isCelebrating = pose === 'celebrate';

  // Distinct pose sprites matching the reference character
  let imgSrc = '/assets/tom_standing_exact.png';
  if (isCrying) {
    imgSrc = '/assets/tom_crying_exact.png';
  } else if (isSwinging) {
    imgSrc = '/assets/tom_3d_hit.png';
  } else if (pose === 'chasing_with_mallet') {
    imgSrc = '/assets/tom_3d_mallet.png';
  } else if (isChasing) {
    imgSrc = '/assets/tom_running_exact.png';
  } else if (isSurprised || isCelebrating) {
    imgSrc = '/assets/tom_surprised_exact.png';
  }

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 shrink-0 ${sizeMap[size]} ${className}`}>
      {/* Crying tears bubble */}
      {isCrying && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center animate-bounce pointer-events-none">
          <span className="text-xs">😭</span>
          <span className="text-[9px] font-bold text-sky-300 ml-0.5">Boohoo!</span>
        </div>
      )}

      {/* Tom transparent sprite with proper animation */}
      {!imgError ? (
        <img
          src={imgSrc}
          alt="Tom"
          onError={() => setImgError(true)}
          className={`w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.55)] ${
            isCrying
              ? 'animate-pulse'
              : isSwinging
              ? 'animate-malletSwing'
              : isCelebrating
              ? 'animate-cartoonJump'
              : isChasing
              ? 'animate-cartoonWobble'
              : isSurprised
              ? 'animate-cartoonBounce'
              : 'animate-cartoonHover'
          }`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-3xl">
          🐱
        </div>
      )}
    </div>
  );
};

// 3. DEDICATED BOTTOM ANIMATION STAGE (Placed strictly BELOW the answer options)
export interface DedicatedBottomStageProps {
  animationMode: 'idle' | 'correct_cheese' | 'wrong_chase' | 'middle_celebrate' | 'three_wrong_sad';
  wrongSubPhase?: 'chasing' | 'crying' | 'recovering';
  consecutiveStreak?: number;
}

export const DedicatedBottomStage: React.FC<DedicatedBottomStageProps> = ({
  animationMode,
  wrongSubPhase = 'chasing',
  consecutiveStreak = 0
}) => {
  const isWrong = animationMode === 'wrong_chase' || animationMode === 'three_wrong_sad';
  const isChasing = isWrong && wrongSubPhase === 'chasing';
  const isCrying = isWrong && wrongSubPhase === 'crying';
  const isMiddleCelebrate = animationMode === 'middle_celebrate';
  const isCorrect = animationMode === 'correct_cheese';

  return (
    <div className="w-full mt-2 pt-2 pb-1 px-4 rounded-xl bg-black/40 border border-amber-500/20 backdrop-blur-sm relative overflow-hidden select-none transition-all duration-300">
      {/* Visual Stage Runway Lane */}
      <div className="relative w-full h-20 sm:h-22 flex items-end justify-between px-2 sm:px-6">

        {/* --- SCENARIO A: NORMAL IDLE & IN-PLACE CORNER STATES --- */}
        {!isChasing && !isMiddleCelebrate && (
          <>
            {/* Left: Jerry in resting corner */}
            <div className="flex flex-col items-center transition-all duration-500">
              <Realistic3DJerry
                pose={isCorrect ? 'celebrate' : isCrying ? 'celebrate' : 'idle'}
                size="md"
                showCheese={isCorrect}
              />
              <span className="text-[9px] font-serif font-bold text-amber-300/70 mt-0.5">
                {isCorrect ? 'Jerry Celebrates!' : isCrying ? 'Jerry Laughs!' : 'Jerry'}
              </span>
            </div>

            {/* Middle Prompt / State Banner inside bottom area */}
            <div className="flex flex-col items-center justify-center text-center pb-1">
              {isCorrect && (
                <span className="text-xs font-bold text-emerald-300 animate-bounce flex items-center gap-1">
                  <span>✨</span>
                  <span>Correct Answer! Jerry collects delicious cheese!</span>
                  <span>🧀</span>
                </span>
              )}
              {isCrying && (
                <span className="text-xs font-bold text-rose-300 animate-fadeIn flex items-center gap-1">
                  <span>😭</span>
                  <span>Oops! Tom cries! Every mistake helps you learn!</span>
                </span>
              )}
              {animationMode === 'idle' && (
                <span className="text-[10px] text-amber-200/50 font-serif italic">
                  Select an answer above • Tom & Jerry are watching!
                </span>
              )}
            </div>

            {/* Right: Tom in resting corner */}
            <div className="flex flex-col items-center transition-all duration-500">
              <Realistic3DTom
                pose={isCrying ? 'crying' : isCorrect ? 'surprised' : 'idle'}
                size="md"
              />
              <span className="text-[9px] font-serif font-bold text-amber-300/70 mt-0.5">
                {isCrying ? 'Tom is Crying!' : isCorrect ? 'Tom is Amazed!' : 'Tom'}
              </span>
            </div>
          </>
        )}

        {/* --- SCENARIO B: WRONG ANSWER HORIZONTAL CHASE (Inside this compact bottom stage only) --- */}
        {isChasing && (
          <div className="absolute inset-0 flex items-end px-4 overflow-hidden pointer-events-none">
            <div className="relative w-full h-full flex items-end animate-chaseRunway">
              {/* Jerry running ahead with surprised look */}
              <div className="flex flex-col items-center mr-6">
                <Realistic3DJerry pose="running" size="md" />
                <span className="text-[9px] font-bold text-amber-300">Run Jerry!</span>
              </div>
              {/* Tom chasing behind with mallet prop raised */}
              <div className="flex flex-col items-center">
                <Realistic3DTom pose="chasing_with_mallet" size="md" />
                <span className="text-[9px] font-bold text-rose-300">Tom Pursuing!</span>
              </div>
            </div>
          </div>
        )}

        {/* --- SCENARIO C: CONSECUTIVE CORRECT STREAK (Both Celebrate in Center of Bottom Area) --- */}
        {isMiddleCelebrate && (
          <div className="absolute inset-0 flex items-center justify-center gap-6 sm:gap-10 pointer-events-none animate-fadeIn">
            <div className="flex flex-col items-center">
              <Realistic3DJerry pose="celebrate" size="lg" showCheese={true} />
              <span className="text-[9px] font-bold text-yellow-300 mt-0.5">Jerry Dancing!</span>
            </div>

            <div className="flex flex-col items-center justify-center pb-2 text-center">
              <span className="text-xl animate-bounce">👑</span>
              <span className="text-xs font-black text-yellow-300 font-serif tracking-wider whitespace-nowrap">
                {consecutiveStreak >= 3 ? 'SUPER STREAK!' : 'DOUBLE STREAK!'}
              </span>
              <span className="text-[9px] text-amber-200/90 bg-stone-900/80 px-2 py-0.5 rounded-full border border-yellow-400/30 mt-0.5">
                +50 BONUS COINS
              </span>
            </div>

            <div className="flex flex-col items-center">
              <Realistic3DTom pose="celebrate" size="lg" />
              <span className="text-[9px] font-bold text-yellow-300 mt-0.5">Tom Cheering!</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
