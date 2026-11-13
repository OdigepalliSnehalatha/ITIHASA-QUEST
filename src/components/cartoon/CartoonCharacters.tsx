import React from 'react';

export interface CharacterProps {
  pose?: 'idle' | 'happy_dance' | 'surprised' | 'chase_run' | 'chased_run' | 'duo_celebrate' | 'catch_trap' | 'trapped' | 'podium_win';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showCheese?: boolean;
}

// 1. Permanent Natural Jerry (The Mouse) Component
// Designed with 100% transparent background, authentic cartoon proportions, expressive face, and fluid animation
export const NaturalJerry: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = '',
  showCheese = false
}) => {
  const sizeMap = {
    sm: 'w-20 h-28',
    md: 'w-28 h-36',
    lg: 'w-36 h-48',
    xl: 'w-48 h-64'
  };

  const isDancing = pose === 'happy_dance' || pose === 'duo_celebrate' || pose === 'podium_win';
  const isRunning = pose === 'chased_run';
  const isTrapped = pose === 'trapped';

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* Floating Golden Cheese Wedge when celebrating */}
      {(showCheese || isDancing) && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 animate-cheesePop flex flex-col items-center">
          <svg viewBox="0 0 40 32" className="w-10 h-8 drop-shadow-[0_0_12px_#FACC15]">
            <polygon points="4,28 36,28 20,4" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="16" cy="20" r="2.5" fill="#CA8A04" />
            <circle cx="26" cy="23" r="2" fill="#CA8A04" />
            <circle cx="20" cy="12" r="1.5" fill="#CA8A04" />
          </svg>
          <span className="text-[10px] font-black bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded-full shadow">
            +1 Cheese
          </span>
        </div>
      )}

      {/* Jerry Vector Model - Transparent Background */}
      <svg
        viewBox="0 0 160 210"
        className={`w-full h-full overflow-visible drop-shadow-xl ${
          isDancing ? 'animate-cartoonJump' : isRunning ? 'animate-cartoonWobble' : ''
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Natural Jerry Brown Gradient */}
          <linearGradient id="jerryBrown" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A76D38" />
            <stop offset="50%" stopColor="#8C5326" />
            <stop offset="100%" stopColor="#713F1A" />
          </linearGradient>
          {/* Natural Jerry Cream Tummy */}
          <linearGradient id="jerryCream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="100%" stopColor="#FED7AA" />
          </linearGradient>
          {/* Jerry Soft Pink Inner Ear */}
          <linearGradient id="jerryPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE8E8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Tail */}
        <g>
          <path
            d={
              isDancing
                ? "M 52 165 Q 20 155 12 120 Q 8 95 24 85 Q 28 100 18 125 Q 32 155 60 170 Z"
                : isRunning
                ? "M 48 165 Q 12 175 4 190 Q -2 200 14 192 Q 28 180 55 170 Z"
                : "M 52 165 Q 18 180 12 205 Q 16 215 26 205 Q 26 190 58 170 Z"
            }
            fill="url(#jerryPink)"
            stroke="#9D174D"
            strokeWidth="0.5"
          />
        </g>

        {/* Feet / Paws */}
        <g>
          <ellipse
            cx={isRunning ? "32" : "58"}
            cy={isRunning ? "192" : "202"}
            rx="15"
            ry="7"
            fill="url(#jerryPink)"
            stroke="#8C5326"
            strokeWidth="1"
            transform={isRunning ? "rotate(-25 32 192)" : ""}
          />
          <ellipse
            cx={isRunning ? "108" : "102"}
            cy={isRunning ? "202" : "202"}
            rx="15"
            ry="7"
            fill="url(#jerryPink)"
            stroke="#8C5326"
            strokeWidth="1"
            transform={isRunning ? "rotate(25 108 202)" : ""}
          />
        </g>

        {/* Body */}
        <ellipse
          cx="80"
          cy="150"
          rx={isTrapped ? "32" : "36"}
          ry={isTrapped ? "38" : "44"}
          fill="url(#jerryBrown)"
        />

        {/* Cream Tummy */}
        <ellipse
          cx="80"
          cy="154"
          rx="22"
          ry="28"
          fill="url(#jerryCream)"
        />

        {/* Arms */}
        <g>
          {isDancing ? (
            // Arms raised high in joy
            <g>
              <path d="M 55 135 Q 35 110 46 90 Q 56 90 64 112 Z" fill="url(#jerryBrown)" />
              <path d="M 105 135 Q 125 110 114 90 Q 104 90 96 112 Z" fill="url(#jerryBrown)" />
              <circle cx="48" cy="88" r="6" fill="url(#jerryPink)" />
              <circle cx="112" cy="88" r="6" fill="url(#jerryPink)" />
            </g>
          ) : isRunning ? (
            // Sprinting comedic arms
            <g>
              <path d="M 55 140 Q 25 130 18 142 Q 26 152 55 148 Z" fill="url(#jerryBrown)" />
              <path d="M 105 140 Q 135 125 142 138 Q 134 148 105 148 Z" fill="url(#jerryBrown)" />
              <circle cx="20" cy="142" r="5" fill="url(#jerryPink)" />
              <circle cx="140" cy="138" r="5" fill="url(#jerryPink)" />
            </g>
          ) : (
            // Relaxed friendly arms holding a small golden parchment scroll
            <g>
              <path d="M 55 135 Q 46 155 50 174 Q 60 176 62 158 Z" fill="url(#jerryBrown)" />
              <path d="M 105 135 Q 114 155 110 174 Q 100 176 98 158 Z" fill="url(#jerryBrown)" />
              <circle cx="52" cy="174" r="5.5" fill="url(#jerryPink)" />
              <circle cx="108" cy="174" r="5.5" fill="url(#jerryPink)" />
              {/* Little rolled manuscript scroll in hands */}
              <rect x="52" y="166" width="56" height="8" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
            </g>
          )}
        </g>

        {/* Large Iconic Round Ears */}
        {/* Left Ear */}
        <circle cx="40" cy="50" r="28" fill="url(#jerryBrown)" />
        <circle cx="42" cy="50" r="20" fill="url(#jerryPink)" />

        {/* Right Ear */}
        <circle cx="120" cy="50" r="28" fill="url(#jerryBrown)" />
        <circle cx="118" cy="50" r="20" fill="url(#jerryPink)" />

        {/* Head */}
        <g id="jerryHead">
          <ellipse cx="80" cy="80" rx="36" ry="32" fill="url(#jerryBrown)" />
          <ellipse cx="62" cy="90" rx="14" ry="12" fill="url(#jerryBrown)" />
          <ellipse cx="98" cy="90" rx="14" ry="12" fill="url(#jerryBrown)" />

          {/* Snout */}
          <ellipse cx="80" cy="92" rx="18" ry="14" fill="url(#jerryCream)" />

          {/* Whiskers */}
          <g stroke="#1E293B" strokeWidth="1" strokeLinecap="round">
            <line x1="60" y1="92" x2="34" y2="90" />
            <line x1="60" y1="96" x2="32" y2="98" />
            <line x1="100" y1="92" x2="126" y2="90" />
            <line x1="100" y1="96" x2="128" y2="98" />
          </g>

          {/* Nose */}
          <ellipse cx="80" cy="85" rx="5" ry="3.5" fill="#0F172A" />
          <circle cx="78" cy="84" r="1.2" fill="#FFFFFF" />

          {/* Expressive Eyes */}
          {isRunning ? (
            <g>
              <ellipse cx="68" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="92" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <circle cx="64" cy="70" r="4.5" fill="#0F172A" />
              <circle cx="88" cy="70" r="4.5" fill="#0F172A" />
              <circle cx="63" cy="68" r="1.5" fill="#FFFFFF" />
              <circle cx="87" cy="68" r="1.5" fill="#FFFFFF" />
            </g>
          ) : isDancing ? (
            <g>
              <ellipse cx="68" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="92" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="69" cy="70" rx="6" ry="8" fill="#451A03" />
              <ellipse cx="91" cy="70" rx="6" ry="8" fill="#451A03" />
              <circle cx="69" cy="70" r="4" fill="#0F172A" />
              <circle cx="91" cy="70" r="4" fill="#0F172A" />
              <circle cx="67" cy="67" r="2" fill="#FFFFFF" />
              <circle cx="89" cy="67" r="2" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <ellipse cx="68" cy="72" rx="8" ry="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <ellipse cx="92" cy="72" rx="8" ry="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <circle cx="70" cy="72" r="4" fill="#0F172A" />
              <circle cx="90" cy="72" r="4" fill="#0F172A" />
              <circle cx="68" cy="70" r="1.5" fill="#FFFFFF" />
              <circle cx="88" cy="70" r="1.5" fill="#FFFFFF" />
            </g>
          )}

          {/* Smile & Teeth */}
          {isDancing ? (
            <g>
              <path d="M 66 94 Q 80 114 94 94 Z" fill="#881337" stroke="#0F172A" strokeWidth="1.2" />
              <rect x="76" y="94" width="8" height="5" rx="1" fill="#FFFFFF" />
              <path d="M 72 104 Q 80 100 88 104 Q 80 112 72 104 Z" fill="#F472B6" />
            </g>
          ) : isRunning ? (
            <ellipse cx="80" cy="98" rx="6" ry="7" fill="#881337" stroke="#0F172A" strokeWidth="1.2" />
          ) : (
            <path d="M 72 94 Q 80 102 88 94" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};

// 2. Permanent Natural Tom (The Cat) Component
// Designed with 100% transparent background, authentic cartoon proportions, expressive face, and fluid animation
export const NaturalTom: React.FC<CharacterProps> = ({
  pose = 'idle',
  size = 'md',
  className = ''
}) => {
  const sizeMap = {
    sm: 'w-24 h-32',
    md: 'w-36 h-48',
    lg: 'w-44 h-60',
    xl: 'w-56 h-76'
  };

  const isSurprised = pose === 'surprised';
  const isChasing = pose === 'chase_run';
  const isCelebrating = pose === 'happy_dance' || pose === 'duo_celebrate' || pose === 'podium_win';
  const isCatching = pose === 'catch_trap';

  return (
    <div className={`relative select-none pointer-events-none transition-all duration-300 ${sizeMap[size]} ${className}`}>
      {/* Tom Vector Model - Transparent Background */}
      <svg
        viewBox="0 0 200 260"
        className={`w-full h-full overflow-visible drop-shadow-xl ${
          isChasing ? 'animate-cartoonWobble' : isCelebrating ? 'animate-cartoonJump' : ''
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Natural Tom Blue-Grey Fur */}
          <linearGradient id="tomBlueGrey" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7E93A8" />
            <stop offset="50%" stopColor="#5E748B" />
            <stop offset="100%" stopColor="#4A5F76" />
          </linearGradient>
          {/* White Chest & Muzzle */}
          <linearGradient id="tomWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>
          {/* Soft Pink Inner Ear */}
          <linearGradient id="tomPinkEar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE2E4" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Tail */}
        <g>
          <path
            d={
              isSurprised
                ? "M 60 190 Q 20 150 15 110 Q 12 90 25 95 Q 35 100 30 130 Q 35 170 70 200 Z"
                : isChasing
                ? "M 50 190 Q 10 180 5 170 Q 0 160 15 160 Q 30 165 60 195 Z"
                : "M 60 190 Q 20 220 25 245 Q 30 255 40 245 Q 45 230 70 205 Z"
            }
            fill="url(#tomBlueGrey)"
          />
          <circle cx={isSurprised ? 20 : isChasing ? 10 : 32} cy={isSurprised ? 102 : isChasing ? 165 : 248} r="8" fill="#FFFFFF" />
        </g>

        {/* Feet / Paws */}
        <g>
          <ellipse
            cx={isChasing ? "45" : "70"}
            cy={isChasing ? "232" : "245"}
            rx="20"
            ry="10"
            fill="#FFFFFF"
            stroke="#4A5F76"
            strokeWidth="1.5"
            transform={isChasing ? "rotate(-20 45 232)" : ""}
          />
          <ellipse
            cx={isChasing ? "135" : "130"}
            cy={isChasing ? "245" : "245"}
            rx="20"
            ry="10"
            fill="#FFFFFF"
            stroke="#4A5F76"
            strokeWidth="1.5"
            transform={isChasing ? "rotate(25 135 245)" : ""}
          />
        </g>

        {/* Body */}
        <ellipse
          cx="100"
          cy={isChasing ? "170" : "175"}
          rx={isSurprised ? "42" : "48"}
          ry={isSurprised ? "58" : "55"}
          fill="url(#tomBlueGrey)"
        />

        {/* White Chest Patch */}
        <path
          d={
            isSurprised
              ? "M 80 135 Q 100 135 120 135 Q 130 185 100 220 Q 70 185 80 135 Z"
              : "M 75 135 Q 100 135 125 135 Q 138 185 100 225 Q 62 185 75 135 Z"
          }
          fill="url(#tomWhite)"
        />

        {/* Arms */}
        <g>
          {isSurprised ? (
            // Hands flying up in amazement
            <g>
              <path d="M 60 150 Q 30 110 40 85 Q 50 80 55 95 Q 60 120 70 155 Z" fill="url(#tomBlueGrey)" />
              <path d="M 140 150 Q 170 110 160 85 Q 150 80 145 95 Q 140 120 130 155 Z" fill="url(#tomBlueGrey)" />
              <circle cx="45" cy="88" r="10" fill="#FFFFFF" />
              <circle cx="155" cy="88" r="10" fill="#FFFFFF" />
            </g>
          ) : isCelebrating ? (
            // Waving celebratory paws
            <g>
              <path d="M 60 150 Q 25 100 35 70 Q 50 70 55 90 Q 65 125 70 155 Z" fill="url(#tomBlueGrey)" />
              <path d="M 140 150 Q 175 100 165 70 Q 150 70 145 90 Q 135 125 130 155 Z" fill="url(#tomBlueGrey)" />
              <circle cx="40" cy="75" r="10" fill="#FFFFFF" />
              <circle cx="160" cy="75" r="10" fill="#FFFFFF" />
            </g>
          ) : isChasing ? (
            // Outstretched running paws
            <g>
              <path d="M 65 155 Q 110 145 140 155 Q 145 165 135 172 Q 100 165 65 170 Z" fill="url(#tomBlueGrey)" />
              <path d="M 135 150 Q 165 145 180 155 Q 180 165 165 170 Q 145 165 130 155 Z" fill="url(#tomBlueGrey)" />
              <circle cx="140" cy="155" r="9" fill="#FFFFFF" />
              <circle cx="180" cy="155" r="9" fill="#FFFFFF" />
            </g>
          ) : (
            // Standing pose holding a scroll or resting hand on hip
            <g>
              <path d="M 62 150 Q 50 185 55 210 Q 65 215 70 200 Q 72 175 75 155 Z" fill="url(#tomBlueGrey)" />
              <path d="M 138 150 Q 150 185 145 210 Q 135 215 130 200 Q 128 175 125 155 Z" fill="url(#tomBlueGrey)" />
              <circle cx="60" cy="210" r="10" fill="#FFFFFF" />
              <circle cx="140" cy="210" r="10" fill="#FFFFFF" />
            </g>
          )}
        </g>

        {/* Head */}
        <g id="tomHead">
          <ellipse
            cx="100"
            cy={isSurprised ? "82" : "90"}
            rx="46"
            ry="40"
            fill="url(#tomBlueGrey)"
          />

          {/* Left Ear */}
          <polygon points="62,68 50,22 84,56" fill="url(#tomBlueGrey)" />
          <polygon points="65,64 56,32 80,56" fill="url(#tomPinkEar)" />

          {/* Right Ear */}
          <polygon points="138,68 150,22 116,56" fill="url(#tomBlueGrey)" />
          <polygon points="135,64 144,32 120,56" fill="url(#tomPinkEar)" />

          {/* Cheeks */}
          <path d="M 54 90 Q 40 98 48 112 Q 62 115 70 106 Z" fill="url(#tomBlueGrey)" />
          <path d="M 146 90 Q 160 98 152 112 Q 138 115 130 106 Z" fill="url(#tomBlueGrey)" />

          {/* White Muzzle */}
          <ellipse cx="88" cy={isSurprised ? "96" : "104"} rx="16" ry="12" fill="#FFFFFF" />
          <ellipse cx="112" cy={isSurprised ? "96" : "104"} rx="16" ry="12" fill="#FFFFFF" />

          {/* Whiskers */}
          <g stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round">
            <line x1="72" y1="102" x2="35" y2="98" />
            <line x1="72" y1="106" x2="33" y2="108" />
            <line x1="128" y1="102" x2="165" y2="98" />
            <line x1="128" y1="106" x2="167" y2="108" />
          </g>

          {/* Pink Nose */}
          <polygon points="95,96 105,96 100,103" fill="#F43F5E" />

          {/* Eyes */}
          {isSurprised ? (
            <g>
              <ellipse cx="82" cy="74" rx="15" ry="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
              <ellipse cx="118" cy="74" rx="15" ry="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
              <circle cx="82" cy="74" r="4" fill="#0F172A" />
              <circle cx="118" cy="74" r="4" fill="#0F172A" />
              <circle cx="80" cy="71" r="1.5" fill="#FFFFFF" />
              <circle cx="116" cy="71" r="1.5" fill="#FFFFFF" />
            </g>
          ) : isCelebrating ? (
            <g stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M 75 78 Q 85 70 95 78" />
              <path d="M 105 78 Q 115 70 125 78" />
            </g>
          ) : (
            <g>
              <ellipse cx="84" cy="78" rx="12" ry="15" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
              <ellipse cx="116" cy="78" rx="12" ry="15" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
              <ellipse cx="86" cy="78" rx="8" ry="11" fill="#84CC16" />
              <ellipse cx="114" cy="78" rx="8" ry="11" fill="#84CC16" />
              <ellipse cx="87" cy="78" rx="5" ry="8" fill="#0F172A" />
              <ellipse cx="113" cy="78" rx="5" ry="8" fill="#0F172A" />
              <circle cx="85" cy="74" r="2" fill="#FFFFFF" />
              <circle cx="111" cy="74" r="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Mouth */}
          {isSurprised ? (
            <ellipse cx="100" cy="115" rx="12" ry="15" fill="#881337" stroke="#1E293B" strokeWidth="1.5" />
          ) : isCelebrating ? (
            <path d="M 78 108 Q 100 132 122 108 Z" fill="#881337" stroke="#1E293B" strokeWidth="1.5" />
          ) : isChasing ? (
            <g>
              <path d="M 82 108 Q 100 126 118 108 Z" fill="#881337" stroke="#1E293B" strokeWidth="1.5" />
              <path d="M 88 108 L 112 108 L 108 114 L 92 114 Z" fill="#FFFFFF" />
            </g>
          ) : (
            <path d="M 86 108 Q 100 118 114 108" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};
