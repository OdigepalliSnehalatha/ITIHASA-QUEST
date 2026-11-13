import React from 'react';

export interface CharacterProps {
  pose?: 'idle' | 'happy_dance' | 'surprised' | 'chase_run' | 'chased_run' | 'duo_celebrate' | 'catch_trap' | 'trapped' | 'podium_win' | 'flying_vimana';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

// Consistent Permanent Tom (Cat) Character Component
export const TomCat: React.FC<CharacterProps> = ({ pose = 'idle', size = 'md', className = '' }) => {
  const sizeMap = {
    sm: 'w-24 h-32',
    md: 'w-36 h-48',
    lg: 'w-48 h-64',
    xl: 'w-64 h-80'
  };

  // Determine pose-specific transforms
  const isSurprised = pose === 'surprised';
  const isChasing = pose === 'chase_run';
  const isCelebrating = pose === 'happy_dance' || pose === 'duo_celebrate' || pose === 'podium_win';
  const isCatching = pose === 'catch_trap';

  return (
    <div className={`relative select-none transition-transform duration-300 ${sizeMap[size]} ${className}`}>
      <svg
        viewBox="0 0 200 260"
        className="w-full h-full drop-shadow-2xl overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Tom Fur Gradient */}
          <linearGradient id="tomFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7E90A0" />
            <stop offset="50%" stopColor="#5E7080" />
            <stop offset="100%" stopColor="#4A5868" />
          </linearGradient>
          {/* Belly Gradient */}
          <linearGradient id="tomBelly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          {/* Inner Ear Gradient */}
          <linearGradient id="tomInnerEar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB6C1" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Tail */}
        <g className={isCelebrating ? 'animate-bounce' : isChasing ? 'animate-pulse' : ''}>
          <path
            d={
              isSurprised
                ? "M 60 190 Q 20 150 15 110 Q 12 90 25 95 Q 35 100 30 130 Q 35 170 70 200 Z"
                : isChasing
                ? "M 50 190 Q 10 180 5 170 Q 0 160 15 160 Q 30 165 60 195 Z"
                : "M 60 190 Q 20 220 25 245 Q 30 255 40 245 Q 45 230 70 205 Z"
            }
            fill="url(#tomFur)"
          />
          {/* White Tail Tip */}
          <circle cx={isSurprised ? 20 : isChasing ? 10 : 32} cy={isSurprised ? 102 : isChasing ? 165 : 248} r="8" fill="#FFFFFF" />
        </g>

        {/* Legs & Paws */}
        <g>
          {/* Left Foot */}
          <ellipse
            cx={isChasing ? "40" : "70"}
            cy={isChasing ? "230" : "245"}
            rx="20"
            ry="10"
            fill="#FFFFFF"
            stroke="#4A5868"
            strokeWidth="1.5"
            transform={isChasing ? "rotate(-20 40 230)" : ""}
          />
          {/* Right Foot */}
          <ellipse
            cx={isChasing ? "130" : "130"}
            cy={isChasing ? "245" : "245"}
            rx="20"
            ry="10"
            fill="#FFFFFF"
            stroke="#4A5868"
            strokeWidth="1.5"
            transform={isChasing ? "rotate(25 130 245)" : ""}
          />
        </g>

        {/* Body */}
        <ellipse
          cx="100"
          cy={isChasing ? "170" : "175"}
          rx={isSurprised ? "42" : "48"}
          ry={isSurprised ? "58" : "55"}
          fill="url(#tomFur)"
        />

        {/* White Chest & Belly Patch */}
        <path
          d={
            isSurprised
              ? "M 80 135 Q 100 135 120 135 Q 130 185 100 220 Q 70 185 80 135 Z"
              : "M 75 135 Q 100 135 125 135 Q 138 185 100 225 Q 62 185 75 135 Z"
          }
          fill="url(#tomBelly)"
        />

        {/* Arms / Hands */}
        <g>
          {/* Left Arm */}
          {isSurprised ? (
            // Hands flying up in surprise
            <path d="M 60 150 Q 30 110 40 85 Q 50 80 55 95 Q 60 120 70 155 Z" fill="url(#tomFur)" />
          ) : isCelebrating ? (
            // Waving celebratory arm
            <path d="M 60 150 Q 25 100 35 70 Q 50 70 55 90 Q 65 125 70 155 Z" fill="url(#tomFur)" />
          ) : isCatching ? (
            // Pouncing arms forward with cartoon colander/trap
            <path d="M 65 155 Q 85 160 125 165 Q 135 170 130 180 Q 95 180 65 165 Z" fill="url(#tomFur)" />
          ) : isChasing ? (
            // Running arm forward
            <path d="M 65 155 Q 110 145 140 155 Q 145 165 135 172 Q 100 165 65 170 Z" fill="url(#tomFur)" />
          ) : (
            // Relaxed arm
            <path d="M 62 150 Q 50 185 55 210 Q 65 215 70 200 Q 72 175 75 155 Z" fill="url(#tomFur)" />
          )}

          {/* Right Arm */}
          {isSurprised ? (
            <path d="M 140 150 Q 170 110 160 85 Q 150 80 145 95 Q 140 120 130 155 Z" fill="url(#tomFur)" />
          ) : isCelebrating ? (
            <path d="M 140 150 Q 175 100 165 70 Q 150 70 145 90 Q 135 125 130 155 Z" fill="url(#tomFur)" />
          ) : isCatching ? (
            // Holding cartoon colander
            <g>
              <path d="M 135 150 Q 155 155 175 160 Q 175 170 160 172 Q 140 168 130 155 Z" fill="url(#tomFur)" />
              {/* Harmless Cartoon Colander / Net */}
              <path d="M 160 140 Q 185 135 200 150 L 195 175 Q 180 185 155 175 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
              <line x1="170" y1="145" x2="175" y2="175" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="185" y1="145" x2="185" y2="175" stroke="#CBD5E1" strokeWidth="1.5" />
            </g>
          ) : (
            <path d="M 138 150 Q 150 185 145 210 Q 135 215 130 200 Q 128 175 125 155 Z" fill="url(#tomFur)" />
          )}

          {/* White Paws */}
          <circle cx={isSurprised ? 45 : isCelebrating ? 40 : 60} cy={isSurprised ? 88 : isCelebrating ? 75 : 210} r="10" fill="#FFFFFF" />
          <circle cx={isSurprised ? 155 : isCelebrating ? 160 : 140} cy={isSurprised ? 88 : isCelebrating ? 75 : 210} r="10" fill="#FFFFFF" />
        </g>

        {/* Head */}
        <g id="tomHead">
          {/* Base Head Circle */}
          <ellipse
            cx="100"
            cy={isSurprised ? "82" : "90"}
            rx="46"
            ry="40"
            fill="url(#tomFur)"
          />

          {/* Left Ear */}
          <polygon
            points="62,68 50,22 84,56"
            fill="url(#tomFur)"
          />
          <polygon
            points="65,64 56,32 80,56"
            fill="url(#tomInnerEar)"
          />

          {/* Right Ear */}
          <polygon
            points="138,68 150,22 116,56"
            fill="url(#tomFur)"
          />
          <polygon
            points="135,64 144,32 120,56"
            fill="url(#tomInnerEar)"
          />

          {/* Fluffy Cheeks */}
          <path d="M 54 90 Q 40 98 48 112 Q 62 115 70 106 Z" fill="url(#tomFur)" />
          <path d="M 146 90 Q 160 98 152 112 Q 138 115 130 106 Z" fill="url(#tomFur)" />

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
          <polygon
            points="95,96 105,96 100,103"
            fill="#F43F5E"
          />

          {/* Eyes */}
          {isSurprised ? (
            // Big comical bulging cartoon eyes!
            <g>
              <ellipse cx="82" cy="74" rx="15" ry="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
              <ellipse cx="118" cy="74" rx="15" ry="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
              {/* Tiny pupils for shock */}
              <circle cx="82" cy="74" r="4" fill="#0F172A" />
              <circle cx="118" cy="74" r="4" fill="#0F172A" />
              <circle cx="80" cy="71" r="1.5" fill="#FFFFFF" />
              <circle cx="116" cy="71" r="1.5" fill="#FFFFFF" />
            </g>
          ) : isCelebrating ? (
            // Joyful smiling squint eyes
            <g stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M 75 78 Q 85 70 95 78" />
              <path d="M 105 78 Q 115 70 125 78" />
            </g>
          ) : (
            // Classic Tom yellow eyes with green rim
            <g>
              <ellipse cx="84" cy="78" rx="12" ry="15" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
              <ellipse cx="116" cy="78" rx="12" ry="15" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
              {/* Green Iris ring */}
              <ellipse cx="86" cy="78" rx="8" ry="11" fill="#84CC16" />
              <ellipse cx="114" cy="78" rx="8" ry="11" fill="#84CC16" />
              {/* Black Pupils */}
              <ellipse cx="87" cy="78" rx="5" ry="8" fill="#0F172A" />
              <ellipse cx="113" cy="78" rx="5" ry="8" fill="#0F172A" />
              {/* Eye Catchlights */}
              <circle cx="85" cy="74" r="2" fill="#FFFFFF" />
              <circle cx="111" cy="74" r="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Mouth */}
          {isSurprised ? (
            // O-shaped open mouth of shock
            <ellipse cx="100" cy="115" rx="12" ry="15" fill="#881337" stroke="#1E293B" strokeWidth="1.5">
              <animate attributeName="ry" values="14;16;14" dur="0.8s" repeatCount="indefinite" />
            </ellipse>
          ) : isCelebrating ? (
            // Wide happy cartoon grin
            <path d="M 78 108 Q 100 132 122 108 Z" fill="#881337" stroke="#1E293B" strokeWidth="1.5" />
          ) : isChasing ? (
            // Determined grin with visible teeth
            <g>
              <path d="M 82 108 Q 100 126 118 108 Z" fill="#881337" stroke="#1E293B" strokeWidth="1.5" />
              <path d="M 88 108 L 112 108 L 108 114 L 92 114 Z" fill="#FFFFFF" />
            </g>
          ) : (
            // Gentle smug smile
            <path d="M 86 108 Q 100 118 114 108" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};

// Consistent Permanent Jerry (Mouse) Character Component
export const JerryMouse: React.FC<CharacterProps & { showCheese?: boolean }> = ({
  pose = 'idle',
  size = 'md',
  showCheese = false,
  className = ''
}) => {
  const sizeMap = {
    sm: 'w-16 h-24',
    md: 'w-24 h-36',
    lg: 'w-32 h-48',
    xl: 'w-44 h-60'
  };

  const isDancing = pose === 'happy_dance' || pose === 'duo_celebrate' || pose === 'podium_win';
  const isRunning = pose === 'chased_run';
  const isTrapped = pose === 'trapped';

  return (
    <div className={`relative select-none transition-transform duration-300 ${sizeMap[size]} ${className}`}>
      <svg
        viewBox="0 0 160 220"
        className="w-full h-full drop-shadow-2xl overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Jerry Brown Fur */}
          <linearGradient id="jerryFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A06334" />
            <stop offset="50%" stopColor="#854D26" />
            <stop offset="100%" stopColor="#693B1C" />
          </linearGradient>
          {/* Jerry Cream Belly */}
          <linearGradient id="jerryBelly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="100%" stopColor="#FDBA74" />
          </linearGradient>
          {/* Jerry Big Round Pink Ears */}
          <linearGradient id="jerryPinkEar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
          {/* Golden Delicious Cheese */}
          <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="60%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
        </defs>

        {/* Mouse Tail */}
        <path
          d={
            isDancing
              ? "M 45 160 Q 15 150 10 120 Q 5 100 20 90 Q 25 105 15 130 Q 30 155 55 165 Z"
              : isRunning
              ? "M 40 160 Q 5 170 0 180 Q -5 190 10 185 Q 25 175 50 165 Z"
              : "M 45 165 Q 15 180 10 205 Q 15 215 25 205 Q 25 190 55 170 Z"
          }
          fill="url(#jerryPinkEar)"
          stroke="#E11D48"
          strokeWidth="0.5"
        />

        {/* Feet / Paws */}
        <g>
          <ellipse
            cx={isRunning ? "30" : "55"}
            cy={isRunning ? "190" : "205"}
            rx="14"
            ry="7"
            fill="url(#jerryPinkEar)"
            stroke="#854D26"
            strokeWidth="1"
            transform={isRunning ? "rotate(-25 30 190)" : ""}
          />
          <ellipse
            cx={isRunning ? "110" : "105"}
            cy={isRunning ? "205" : "205"}
            rx="14"
            ry="7"
            fill="url(#jerryPinkEar)"
            stroke="#854D26"
            strokeWidth="1"
            transform={isRunning ? "rotate(25 110 205)" : ""}
          />
        </g>

        {/* Jerry Pear-Shaped Body */}
        <ellipse
          cx="80"
          cy="150"
          rx={isTrapped ? "32" : "36"}
          ry={isTrapped ? "40" : "44"}
          fill="url(#jerryFur)"
        />

        {/* Cream Tummy */}
        <ellipse
          cx="80"
          cy="154"
          rx="22"
          ry="28"
          fill="url(#jerryBelly)"
        />

        {/* Arms */}
        <g>
          {isDancing || showCheese ? (
            // Hands holding cheese up happily
            <g>
              <path d="M 55 135 Q 40 115 50 100 Q 60 100 65 115 Z" fill="url(#jerryFur)" />
              <path d="M 105 135 Q 120 115 110 100 Q 100 100 95 115 Z" fill="url(#jerryFur)" />
            </g>
          ) : isRunning ? (
            // Sprinting comical arms
            <g>
              <path d="M 55 140 Q 25 135 15 145 Q 25 155 55 148 Z" fill="url(#jerryFur)" />
              <path d="M 105 140 Q 135 130 145 140 Q 135 150 105 148 Z" fill="url(#jerryFur)" />
            </g>
          ) : (
            // Relaxed arms
            <g>
              <path d="M 55 135 Q 45 155 48 175 Q 58 178 60 160 Z" fill="url(#jerryFur)" />
              <path d="M 105 135 Q 115 155 112 175 Q 102 178 100 160 Z" fill="url(#jerryFur)" />
            </g>
          )}

          {/* Little Pink Hands */}
          <circle cx={isDancing || showCheese ? 52 : isRunning ? 18 : 50} cy={isDancing || showCheese ? 98 : isRunning ? 145 : 175} r="6" fill="url(#jerryPinkEar)" />
          <circle cx={isDancing || showCheese ? 108 : isRunning ? 142 : 110} cy={isDancing || showCheese ? 98 : isRunning ? 140 : 175} r="6" fill="url(#jerryPinkEar)" />
        </g>

        {/* CHEESE WEDGE (Collected on Correct Answer) */}
        {(showCheese || isDancing) && (
          <g className="animate-bounceShort">
            {/* Triangular Golden Cheese Wedge */}
            <polygon
              points="60,95 100,95 80,65"
              fill="url(#cheeseGrad)"
              stroke="#D97706"
              strokeWidth="1.5"
            />
            {/* Cheese Holes */}
            <circle cx="75" cy="85" r="3.5" fill="#CA8A04" />
            <circle cx="88" cy="88" r="2.5" fill="#CA8A04" />
            <circle cx="80" cy="74" r="2" fill="#CA8A04" />
          </g>
        )}

        {/* Large Iconic Round Ears */}
        {/* Left Ear */}
        <circle cx="40" cy="50" r="28" fill="url(#jerryFur)" />
        <circle cx="42" cy="50" r="20" fill="url(#jerryPinkEar)" />

        {/* Right Ear */}
        <circle cx="120" cy="50" r="28" fill="url(#jerryFur)" />
        <circle cx="118" cy="50" r="20" fill="url(#jerryPinkEar)" />

        {/* Head */}
        <g id="jerryHead">
          {/* Head Ellipse */}
          <ellipse cx="80" cy="80" rx="36" ry="32" fill="url(#jerryFur)" />

          {/* Chubby Cheeks */}
          <ellipse cx="62" cy="90" rx="14" ry="12" fill="url(#jerryFur)" />
          <ellipse cx="98" cy="90" rx="14" ry="12" fill="url(#jerryFur)" />

          {/* Light Snout */}
          <ellipse cx="80" cy="92" rx="18" ry="14" fill="url(#jerryBelly)" />

          {/* Tiny Whiskers */}
          <g stroke="#1E293B" strokeWidth="1" strokeLinecap="round">
            <line x1="60" y1="92" x2="35" y2="90" />
            <line x1="60" y1="96" x2="33" y2="98" />
            <line x1="100" y1="92" x2="125" y2="90" />
            <line x1="100" y1="96" x2="127" y2="98" />
          </g>

          {/* Shiny Black Nose */}
          <ellipse cx="80" cy="85" rx="5" ry="3.5" fill="#0F172A" />
          <circle cx="78" cy="84" r="1" fill="#FFFFFF" />

          {/* Expressive Eyes */}
          {isRunning ? (
            // Comical wide scared-yet-clever eyes looking back at Tom
            <g>
              <ellipse cx="68" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="92" cy="70" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <circle cx="64" cy="70" r="4.5" fill="#0F172A" />
              <circle cx="88" cy="70" r="4.5" fill="#0F172A" />
              <circle cx="63" cy="68" r="1.5" fill="#FFFFFF" />
              <circle cx="87" cy="68" r="1.5" fill="#FFFFFF" />
            </g>
          ) : isDancing ? (
            // Big sparkling happy eyes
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
            // Normal mischievous cute eyes
            <g>
              <ellipse cx="68" cy="72" rx="8" ry="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <ellipse cx="92" cy="72" rx="8" ry="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <circle cx="70" cy="72" r="4" fill="#0F172A" />
              <circle cx="90" cy="72" r="4" fill="#0F172A" />
              <circle cx="68" cy="70" r="1.5" fill="#FFFFFF" />
              <circle cx="88" cy="70" r="1.5" fill="#FFFFFF" />
            </g>
          )}

          {/* Cute Mischievous Smile */}
          {isDancing ? (
            // Big open happy mouth with little pink tongue and tooth
            <g>
              <path d="M 66 94 Q 80 114 94 94 Z" fill="#881337" stroke="#0F172A" strokeWidth="1.2" />
              {/* White buck tooth */}
              <rect x="76" y="94" width="8" height="5" rx="1" fill="#FFFFFF" />
              {/* Pink tongue */}
              <path d="M 72 104 Q 80 100 88 104 Q 80 112 72 104 Z" fill="#F472B6" />
            </g>
          ) : isRunning ? (
            // Gasping running mouth
            <ellipse cx="80" cy="98" rx="6" ry="7" fill="#881337" stroke="#0F172A" strokeWidth="1.2" />
          ) : (
            // Sweet smile
            <path d="M 72 94 Q 80 102 88 94" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};
