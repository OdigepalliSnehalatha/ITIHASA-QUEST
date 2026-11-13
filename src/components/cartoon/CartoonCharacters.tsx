import React from 'react';

export interface CharacterProps {
  pose?: 'idle' | 'eating_cheese' | 'running' | 'squashed' | 'celebrate' | 'surprised' | 'chasing_with_mallet' | 'swinging_mallet';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showCheese?: boolean;
}

// 1. AUTHENTIC NATURAL JERRY (Matching the exact character design in the reference image)
export const NaturalJerry: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = '',
  showCheese = false
}) => {
  const sizeMap = {
    sm: 'w-20 h-28',
    md: 'w-28 h-38',
    lg: 'w-36 h-48',
    xl: 'w-48 h-64'
  };

  const isEating = pose === 'eating_cheese' || showCheese;
  const isRunning = pose === 'running';
  const isSquashed = pose === 'squashed';
  const isCelebrating = pose === 'celebrate';

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-200 ${sizeMap[size]} ${className}`}>
      {/* DIZZY ORBITING STARS (when squashed by mallet) */}
      {isSquashed && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center animate-dizzyStars pointer-events-none">
          <span className="text-xl drop-shadow-[0_0_8px_#FACC15]">💫</span>
          <span className="text-sm text-yellow-300 font-bold ml-1">✦</span>
          <span className="text-xs text-amber-400 font-bold ml-1">✧</span>
        </div>
      )}

      {/* FLOATING GOLDEN CHEESE WEDGE (when correct answer) */}
      {isEating && (
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 animate-cheesePop flex flex-col items-center">
          <svg viewBox="0 0 44 32" className="w-12 h-9 drop-shadow-[0_0_14px_#FACC15]">
            <polygon points="4,28 40,28 22,4" fill="#FACC15" stroke="#D97706" strokeWidth="1.8" />
            <circle cx="16" cy="21" r="2.8" fill="#CA8A04" />
            <circle cx="28" cy="23" r="2.2" fill="#CA8A04" />
            <circle cx="22" cy="13" r="1.8" fill="#CA8A04" />
          </svg>
          <span className="text-[10px] font-black bg-amber-500 text-stone-950 px-2 py-0.5 rounded-full shadow-lg border border-yellow-200">
            +1 CHEESE 🧀
          </span>
        </div>
      )}

      {/* Jerry Vector Model - Transparent, High Quality */}
      <svg
        viewBox="0 0 160 210"
        className={`w-full h-full overflow-visible drop-shadow-2xl ${
          isSquashed ? 'animate-squash' : isCelebrating ? 'animate-cartoonJump' : isEating ? 'animate-cheeseEat' : ''
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Jerry Caramel-Brown Fur */}
          <linearGradient id="jerryFurRef" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C97E3A" />
            <stop offset="50%" stopColor="#A86024" />
            <stop offset="100%" stopColor="#8A4816" />
          </linearGradient>
          {/* Jerry Cream Tummy & Snout */}
          <linearGradient id="jerrySnoutRef" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2D6" />
            <stop offset="100%" stopColor="#FED8A4" />
          </linearGradient>
          {/* Jerry Pink Inner Ear */}
          <linearGradient id="jerryEarRef" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFDDE2" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Tail */}
        <path
          d={
            isCelebrating
              ? "M 52 165 Q 20 155 12 120 Q 8 95 24 85 Q 28 100 18 125 Q 32 155 60 170 Z"
              : isRunning
              ? "M 48 165 Q 12 175 4 190 Q -2 200 14 192 Q 28 180 55 170 Z"
              : "M 52 165 Q 18 180 12 205 Q 16 215 26 205 Q 26 190 58 170 Z"
          }
          fill="url(#jerryEarRef)"
          stroke="#713F1A"
          strokeWidth="1.2"
        />

        {/* Legs / Feet */}
        <g>
          {isRunning ? (
            // Comical spinning wheel legs blur!
            <g className="animate-spin" style={{ transformOrigin: '75px 190px', animationDuration: '0.35s' }}>
              <ellipse cx="60" cy="188" rx="18" ry="7" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
              <ellipse cx="90" cy="192" rx="18" ry="7" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
              <circle cx="75" cy="190" r="14" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
            </g>
          ) : (
            // Natural standing feet
            <g>
              <ellipse cx="58" cy="202" rx="15" ry="7" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
              <ellipse cx="102" cy="202" rx="15" ry="7" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
            </g>
          )}
        </g>

        {/* Body */}
        <ellipse
          cx="80"
          cy="150"
          rx={isSquashed ? "44" : "36"}
          ry={isSquashed ? "28" : "44"}
          fill="url(#jerryFurRef)"
          stroke="#5C2D0C"
          strokeWidth="2.5"
        />

        {/* Cream Tummy */}
        <ellipse
          cx="80"
          cy="154"
          rx={isSquashed ? "30" : "22"}
          ry={isSquashed ? "18" : "28"}
          fill="url(#jerrySnoutRef)"
          stroke="#713F1A"
          strokeWidth="1"
        />

        {/* Arms */}
        <g>
          {isEating ? (
            // Holding golden cheese wedge up to mouth happily
            <g>
              <path d="M 52 136 Q 42 118 60 110 Q 66 122 58 138 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <path d="M 108 136 Q 118 118 100 110 Q 94 122 102 138 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              {/* Cheese in hands */}
              <polygon points="65,116 95,116 80,95" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="72" cy="110" r="2" fill="#CA8A04" />
              <circle cx="85" cy="112" r="1.5" fill="#CA8A04" />
            </g>
          ) : isCelebrating ? (
            // Both paws waving in triumph
            <g>
              <path d="M 55 135 Q 35 105 46 88 Q 56 88 64 112 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <path d="M 105 135 Q 125 105 114 88 Q 104 88 96 112 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <circle cx="48" cy="86" r="6" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
              <circle cx="112" cy="86" r="6" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
            </g>
          ) : isRunning ? (
            // Panicked running arms
            <g>
              <path d="M 55 140 Q 22 130 16 142 Q 24 152 55 148 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <path d="M 105 140 Q 138 125 144 138 Q 136 148 105 148 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <circle cx="18" cy="142" r="5" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
              <circle cx="142" cy="138" r="5" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1.5" />
            </g>
          ) : (
            // Resting paws playfully on tummy (Exactly like reference image!)
            <g>
              <path d="M 54 135 Q 64 150 74 148 Q 72 138 58 132 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <path d="M 106 135 Q 96 150 86 148 Q 88 138 102 132 Z" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2" />
              <circle cx="74" cy="148" r="5" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1" />
              <circle cx="86" cy="148" r="5" fill="url(#jerryEarRef)" stroke="#713F1A" strokeWidth="1" />
            </g>
          )}
        </g>

        {/* Big Classic Round Ears */}
        {/* Left Ear */}
        <circle cx="38" cy="48" r="28" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2.5" />
        <circle cx="40" cy="48" r="20" fill="url(#jerryEarRef)" stroke="#8A4816" strokeWidth="1" />

        {/* Right Ear */}
        <circle cx="122" cy="48" r="28" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2.5" />
        <circle cx="120" cy="48" r="20" fill="url(#jerryEarRef)" stroke="#8A4816" strokeWidth="1" />

        {/* Head */}
        <g id="jerryHead">
          <ellipse cx="80" cy="78" rx="36" ry="32" fill="url(#jerryFurRef)" stroke="#5C2D0C" strokeWidth="2.5" />
          <ellipse cx="62" cy="88" rx="14" ry="12" fill="url(#jerryFurRef)" />
          <ellipse cx="98" cy="88" rx="14" ry="12" fill="url(#jerryFurRef)" />

          {/* Snout */}
          <ellipse cx="80" cy="90" rx="19" ry="15" fill="url(#jerrySnoutRef)" stroke="#713F1A" strokeWidth="1.2" />

          {/* Whiskers */}
          <g stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round">
            <line x1="58" y1="90" x2="26" y2="88" />
            <line x1="58" y1="94" x2="24" y2="98" />
            <line x1="102" y1="90" x2="134" y2="88" />
            <line x1="102" y1="94" x2="136" y2="98" />
          </g>

          {/* Shiny Black Nose */}
          <ellipse cx="80" cy="83" rx="5.5" ry="4" fill="#0F172A" />
          <circle cx="78" cy="82" r="1.3" fill="#FFFFFF" />

          {/* Eyes (Matching Reference Image!) */}
          {isSquashed ? (
            // Dizzy spiral eyes!
            <g>
              <ellipse cx="68" cy="68" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="92" cy="68" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <path d="M 65 68 Q 68 64 71 68 Q 68 72 65 68" stroke="#0F172A" strokeWidth="2" fill="none" />
              <path d="M 89 68 Q 92 64 95 68 Q 92 72 89 68" stroke="#0F172A" strokeWidth="2" fill="none" />
            </g>
          ) : isRunning ? (
            // Big wide scared eyes looking backwards
            <g>
              <ellipse cx="68" cy="68" rx="10" ry="13" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <ellipse cx="92" cy="68" rx="10" ry="13" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="63" cy="68" r="5" fill="#0F172A" />
              <circle cx="87" cy="68" r="5" fill="#0F172A" />
              <circle cx="62" cy="66" r="1.8" fill="#FFFFFF" />
              <circle cx="86" cy="66" r="1.8" fill="#FFFFFF" />
            </g>
          ) : (
            // Warm smiling cartoon eyes looking delightfully forward
            <g>
              <ellipse cx="68" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
              <ellipse cx="92" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
              {/* Brown iris */}
              <ellipse cx="69" cy="70" rx="6" ry="8" fill="#5C2D0C" />
              <ellipse cx="91" cy="70" rx="6" ry="8" fill="#5C2D0C" />
              {/* Pupils */}
              <circle cx="69" cy="70" r="4.2" fill="#0F172A" />
              <circle cx="91" cy="70" r="4.2" fill="#0F172A" />
              {/* Eye Catchlights */}
              <circle cx="67" cy="67" r="2.2" fill="#FFFFFF" />
              <circle cx="89" cy="67" r="2.2" fill="#FFFFFF" />
            </g>
          )}

          {/* Big Open Laughing Mouth with Pink Tongue (Exact match to reference image!) */}
          <g>
            <path d="M 65 92 Q 80 114 95 92 Z" fill="#7F1D1D" stroke="#0F172A" strokeWidth="1.8" />
            <rect x="76" y="92" width="8" height="5" rx="1.5" fill="#FFFFFF" />
            <path d="M 72 104 Q 80 99 88 104 Q 80 112 72 104 Z" fill="#F472B6" />
          </g>
        </g>
      </svg>
    </div>
  );
};

// 2. AUTHENTIC NATURAL TOM (Matching the exact character design in the reference image)
export const NaturalTom: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = ''
}) => {
  const sizeMap = {
    sm: 'w-26 h-34',
    md: 'w-38 h-50',
    lg: 'w-48 h-64',
    xl: 'w-60 h-80'
  };

  const isSurprised = pose === 'surprised';
  const isChasing = pose === 'chasing_with_mallet';
  const isSwinging = pose === 'swinging_mallet';
  const isCelebrating = pose === 'celebrate';

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-200 ${sizeMap[size]} ${className}`}>
      {/* Tom Vector Model - Transparent, High Quality */}
      <svg
        viewBox="0 0 210 260"
        className={`w-full h-full overflow-visible drop-shadow-2xl ${
          isChasing ? 'animate-cartoonWobble' : isCelebrating ? 'animate-cartoonJump' : ''
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Authentic Tom Grey-Blue Fur */}
          <linearGradient id="tomFurRef" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A9CAE" />
            <stop offset="50%" stopColor="#6C8094" />
            <stop offset="100%" stopColor="#516478" />
          </linearGradient>
          {/* White Snout & Chest */}
          <linearGradient id="tomWhiteRef" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          {/* Pink Inner Ear */}
          <linearGradient id="tomPinkRef" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEE2E2" />
            <stop offset="100%" stopColor="#F87171" />
          </linearGradient>
          {/* Classic Cartoon Mallet Wood Gradient */}
          <linearGradient id="malletWood" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>

        {/* Tail */}
        <path
          d={
            isSurprised
              ? "M 60 190 Q 20 150 15 110 Q 12 90 25 95 Q 35 100 30 130 Q 35 170 70 200 Z"
              : isChasing || isSwinging
              ? "M 50 190 Q 10 180 5 170 Q 0 160 15 160 Q 30 165 60 195 Z"
              : "M 60 190 Q 20 220 25 245 Q 30 255 40 245 Q 45 230 70 205 Z"
          }
          fill="url(#tomFurRef)"
          stroke="#334155"
          strokeWidth="2"
        />
        <circle cx={isSurprised ? 20 : isChasing || isSwinging ? 10 : 32} cy={isSurprised ? 102 : isChasing || isSwinging ? 165 : 248} r="8" fill="#FFFFFF" stroke="#334155" strokeWidth="1" />

        {/* Legs & Feet */}
        <g>
          {isChasing || isSwinging ? (
            // Comical running stride legs!
            <g>
              <ellipse cx="40" cy="235" rx="22" ry="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" transform="rotate(-25 40 235)" />
              <ellipse cx="140" cy="245" rx="22" ry="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" transform="rotate(28 140 245)" />
            </g>
          ) : (
            <g>
              <ellipse cx="70" cy="245" rx="20" ry="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
              <ellipse cx="130" cy="245" rx="20" ry="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            </g>
          )}
        </g>

        {/* Body */}
        <ellipse
          cx="100"
          cy={isChasing || isSwinging ? "170" : "175"}
          rx={isSurprised ? "42" : "48"}
          ry={isSurprised ? "58" : "55"}
          fill="url(#tomFurRef)"
          stroke="#334155"
          strokeWidth="2.5"
        />

        {/* White Chest Patch */}
        <path
          d={
            isSurprised
              ? "M 80 135 Q 100 135 120 135 Q 130 185 100 220 Q 70 185 80 135 Z"
              : "M 75 135 Q 100 135 125 135 Q 138 185 100 225 Q 62 185 75 135 Z"
          }
          fill="url(#tomWhiteRef)"
          stroke="#334155"
          strokeWidth="1.2"
        />

        {/* Arms with PROPS */}
        <g>
          {isChasing || isSwinging ? (
            // Tom Holding & Swinging the Classic Wooden Mallet Prop!
            <g>
              {/* Left Arm forward */}
              <path d="M 65 155 Q 110 145 135 155 Q 140 165 130 172 Q 100 165 65 170 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <circle cx="135" cy="158" r="9" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />

              {/* Right Arm Holding the Mallet with animated swing! */}
              <g className={isSwinging ? 'animate-malletSwing' : ''}>
                <path d="M 135 150 Q 165 125 175 110 Q 185 115 170 135 Q 150 160 130 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
                {/* White Glove Paw gripping mallet */}
                <circle cx="175" cy="110" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />

                {/* --- CLASSIC CARTOON WOODEN MALLET PROP --- */}
                {/* Mallet Wooden Handle */}
                <rect x="170" y="55" width="8" height="60" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="1.5" transform="rotate(-15 174 85)" />
                {/* Mallet Cylindrical Head */}
                <g transform="rotate(-15 174 85)">
                  <rect x="150" y="40" width="48" height="24" rx="5" fill="url(#malletWood)" stroke="#451A03" strokeWidth="2" />
                  {/* Metal Reinforcement Bands */}
                  <line x1="158" y1="40" x2="158" y2="64" stroke="#FDE68A" strokeWidth="2.5" />
                  <line x1="190" y1="40" x2="190" y2="64" stroke="#FDE68A" strokeWidth="2.5" />
                </g>
              </g>
            </g>
          ) : isSurprised ? (
            // Hands flying up in amazement
            <g>
              <path d="M 60 150 Q 30 110 40 85 Q 50 80 55 95 Q 60 120 70 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <path d="M 140 150 Q 170 110 160 85 Q 150 80 145 95 Q 140 120 130 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <circle cx="45" cy="88" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
              <circle cx="155" cy="88" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
            </g>
          ) : isCelebrating ? (
            // Cheering celebratory paws in the air
            <g>
              <path d="M 60 150 Q 25 100 35 70 Q 50 70 55 90 Q 65 125 70 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <path d="M 140 150 Q 175 100 165 70 Q 150 70 145 90 Q 135 125 130 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <circle cx="40" cy="75" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
              <circle cx="160" cy="75" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
            </g>
          ) : (
            // Leaning forward playfully with white glove open (Exact match to reference image!)
            <g>
              <path d="M 62 150 Q 50 185 55 210 Q 65 215 70 200 Q 72 175 75 155 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
              <circle cx="60" cy="210" r="10" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />

              {/* Classic Open White Glove Hand reaching out friendly (like reference image!) */}
              <g>
                <path d="M 135 155 Q 155 165 175 168 Q 170 180 150 178 Q 135 172 128 160 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />
                <path d="M 165 160 Q 185 160 195 170 Q 192 185 175 182 Q 160 180 165 160 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
                <path d="M 172 165 Q 185 166 188 175" stroke="#334155" strokeWidth="1.2" fill="none" />
              </g>
            </g>
          )}
        </g>

        {/* Head with Characteristic Cheek Tufts (Exact match to reference image!) */}
        <g id="tomHead">
          {/* Base head shape */}
          <ellipse cx="100" cy="90" rx="46" ry="40" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2.5" />

          {/* Left Cheek Fur Tufts (3 distinct spikes like image!) */}
          <path d="M 54 84 L 35 88 L 48 98 L 30 104 L 50 114 L 62 110 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />

          {/* Right Cheek Fur Tufts (3 distinct spikes like image!) */}
          <path d="M 146 84 L 165 88 L 152 98 L 170 104 L 150 114 L 138 110 Z" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2" />

          {/* Left Ear */}
          <polygon points="62,68 48,18 84,54" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2.5" />
          <polygon points="65,64 54,28 80,54" fill="url(#tomPinkRef)" stroke="#7F1D1D" strokeWidth="1" />

          {/* Right Ear */}
          <polygon points="138,68 152,18 116,54" fill="url(#tomFurRef)" stroke="#334155" strokeWidth="2.5" />
          <polygon points="135,64 146,28 120,54" fill="url(#tomPinkRef)" stroke="#7F1D1D" strokeWidth="1" />

          {/* White Muzzle Pads */}
          <ellipse cx="86" cy="104" rx="18" ry="13" fill="url(#tomWhiteRef)" stroke="#334155" strokeWidth="1.8" />
          <ellipse cx="114" cy="104" rx="18" ry="13" fill="url(#tomWhiteRef)" stroke="#334155" strokeWidth="1.8" />

          {/* Whiskers */}
          <g stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round">
            <line x1="72" y1="102" x2="30" y2="98" />
            <line x1="72" y1="107" x2="28" y2="108" />
            <line x1="128" y1="102" x2="170" y2="98" />
            <line x1="128" y1="107" x2="172" y2="108" />
          </g>

          {/* Dark Oval Nose */}
          <ellipse cx="100" cy="95" rx="6.5" ry="4.5" fill="#334155" />
          <circle cx="98" cy="94" r="1.5" fill="#FFFFFF" />

          {/* Characteristic Yellow-Green Eyes (Exact match to reference image!) */}
          {isSurprised ? (
            // Huge cartoon shock eyes
            <g>
              <ellipse cx="80" cy="70" rx="16" ry="19" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.2" />
              <ellipse cx="120" cy="70" rx="16" ry="19" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.2" />
              <circle cx="80" cy="70" r="4" fill="#0F172A" />
              <circle cx="120" cy="70" r="4" fill="#0F172A" />
            </g>
          ) : (
            // Mischievous emerald-green eyes with yellow sclera
            <g>
              <ellipse cx="82" cy="74" rx="13" ry="16" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
              <ellipse cx="118" cy="74" rx="13" ry="16" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
              {/* Green Iris ring */}
              <ellipse cx="84" cy="74" rx="8" ry="11" fill="#4ADE80" stroke="#16A34A" strokeWidth="1" />
              <ellipse cx="116" cy="74" rx="8" ry="11" fill="#4ADE80" stroke="#16A34A" strokeWidth="1" />
              {/* Pupils */}
              <ellipse cx="85" cy="74" rx="5" ry="8" fill="#0F172A" />
              <ellipse cx="115" cy="74" rx="5" ry="8" fill="#0F172A" />
              {/* Eye catchlights */}
              <circle cx="83" cy="70" r="2.2" fill="#FFFFFF" />
              <circle cx="113" cy="70" r="2.2" fill="#FFFFFF" />
            </g>
          )}

          {/* Big Open Laughing Mouth with Pink Tongue (Exact match to reference image!) */}
          <g>
            <path d="M 76 108 Q 100 138 124 108 Z" fill="#881337" stroke="#0F172A" strokeWidth="2" />
            {/* Pink tongue */}
            <path d="M 88 122 Q 100 114 112 122 Q 100 134 88 122 Z" fill="#F472B6" />
          </g>
        </g>
      </svg>
    </div>
  );
};
