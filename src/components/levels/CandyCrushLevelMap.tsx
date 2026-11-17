import React, { useEffect, useRef, useMemo } from 'react';
import { AdventureThemeConfig } from '../../data/adventureThemes';
import { adventureProgressService, QUESTIONS_PER_LEVEL } from '../../services/adventureProgressService';
import { soundManager } from '../../audio/soundManager';
import { ArrowLeft, Star, Lock, Play, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

interface CandyCrushLevelMapProps {
  theme: AdventureThemeConfig;
  onSelectLevel: (themeId: string, levelNumber: number) => void;
  onBack: () => void;
}

export const CandyCrushLevelMap: React.FC<CandyCrushLevelMapProps> = ({
  theme,
  onSelectLevel,
  onBack
}) => {
  const currentLevelNodeRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const highestUnlocked = adventureProgressService.getHighestUnlockedLevel(theme.id);
  const completedCount = adventureProgressService.getCompletedLevelsCount(theme.id);
  const totalStars = adventureProgressService.getTotalStarsForTheme(theme.id);
  const maxPossibleStars = theme.totalLevels * 3;

  // Build list of all levels for this theme (1 to theme.totalLevels)
  const levels = useMemo(() => {
    const list = [];
    for (let i = 1; i <= theme.totalLevels; i++) {
      const isUnlocked = i <= highestUnlocked;
      const record = adventureProgressService.getLevelRecord(theme.id, i);
      const isCurrent = i === highestUnlocked;
      const isFinal = i === theme.totalLevels;

      // Find if this level has an epic landmark attached
      const landmark = theme.landmarks.find(lm => lm.atLevel === i);

      // S-curve winding path X offset (alternates smoothly left, center, right)
      // i % 8 cycle: 0 -> 50%, 1 -> 72%, 2 -> 88%, 3 -> 72%, 4 -> 50%, 5 -> 28%, 6 -> 12%, 7 -> 28%
      const cycle = i % 8;
      const xPositions = [50, 72, 86, 72, 50, 28, 14, 28];
      const xPercent = xPositions[cycle];

      list.push({
        levelNumber: i,
        isUnlocked,
        isCurrent,
        isCompleted: record?.completed || false,
        stars: record?.stars || 0,
        highScore: record?.highScore || 0,
        isFinal,
        landmark,
        xPercent
      });
    }
    return list;
  }, [theme, highestUnlocked]);

  // Smoothly scroll to the current player level on initial mount
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentLevelNodeRef.current) {
        currentLevelNodeRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [theme.id, highestUnlocked]);

  const handleLevelClick = (levelNumber: number, isUnlocked: boolean) => {
    if (!isUnlocked) {
      soundManager.playWrongAnswer();
      return;
    }
    soundManager.playClick();
    onSelectLevel(theme.id, levelNumber);
  };

  return (
    <div className={`relative w-full min-h-screen flex flex-col bg-gradient-to-b ${theme.mapBackgroundGradient} text-amber-50 select-none overflow-hidden`}>
      {/* Dynamic Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: theme.pathColor }} />
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: theme.pathColor }} />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: theme.pathColor }} />

        {/* Floating Thematic Emojis */}
        {theme.environmentElements.emojis.map((emoji, idx) => (
          <span
            key={idx}
            className="absolute text-5xl opacity-15 filter blur-[1px] animate-pulse"
            style={{
              top: `${(idx * 16 + 10) % 90}%`,
              left: `${(idx * 22 + 5) % 85}%`,
              animationDelay: `${idx * 0.7}s`
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* --- TOP FIXED ADVENTURE HUD --- */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-stone-950/80 border-b border-amber-500/20 px-4 py-3 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-serif font-bold transition shadow-md active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">11 Themes</span>
          </button>

          {/* Theme Title & Hero */}
          <div className="flex items-center gap-2.5 text-center">
            <span className="text-2xl filter drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]">
              {theme.icon}
            </span>
            <div className="flex flex-col items-start sm:items-center">
              <h1 className="font-serif text-base sm:text-lg font-black text-gold-gradient tracking-wide leading-tight">
                {theme.name}
              </h1>
              <span className="text-[10px] text-amber-300/80 font-mono">
                Level {highestUnlocked} of {theme.totalLevels} • 10 Qs / Level
              </span>
            </div>
          </div>

          {/* Player Progress Stats */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold font-mono shadow-inner">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{totalStars}</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{completedCount}/{theme.totalLevels}</span>
            </div>
          </div>
        </div>
      </header>

      {/* --- SCROLLABLE WINDING CANDY CRUSH LEVEL MAP --- */}
      <main
        ref={scrollContainerRef}
        className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 relative overflow-y-auto scroll-smooth"
      >
        {/* Intro Theme Header Banner */}
        <div className="text-center mb-8 pb-4 border-b border-amber-500/20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-[11px] font-serif font-bold text-amber-300 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Candy Crush-Style Winding Adventure Map</span>
          </div>
          <p className="text-xs text-amber-200/80 max-w-md mx-auto">
            {theme.description}
          </p>
          <div className="flex items-center justify-center gap-4 mt-2 text-[10px] text-amber-400/70 font-mono">
            <span>{theme.totalQuestions} Questions</span>
            <span>•</span>
            <span>{theme.totalLevels} Adventure Levels</span>
            <span>•</span>
            <span>10 Questions Each</span>
          </div>
        </div>

        {/* Winding Adventure Path Container */}
        <div className="relative w-full flex flex-col items-center">
          {levels.map((lvl, index) => {
            const isLastNode = index === levels.length - 1;
            const nextLvl = !isLastNode ? levels[index + 1] : null;

            return (
              <div
                key={lvl.levelNumber}
                ref={lvl.isCurrent ? currentLevelNodeRef : null}
                className="relative w-full h-24 sm:h-28 flex items-center justify-center my-1"
              >
                {/* SVG Connecting Track to next level */}
                {nextLvl && (
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
                    style={{ top: '50%' }}
                  >
                    <line
                      x1={`${lvl.xPercent}%`}
                      y1="0"
                      x2={`${nextLvl.xPercent}%`}
                      y2="100%"
                      stroke={lvl.isCompleted ? '#F59E0B' : '#475569'}
                      strokeWidth={lvl.isCompleted ? '4' : '2'}
                      strokeDasharray={lvl.isCompleted ? 'none' : '4 4'}
                      strokeLinecap="round"
                      opacity={lvl.isCompleted ? 0.8 : 0.4}
                    />
                  </svg>
                )}

                {/* Level Node Anchor */}
                <div
                  className="absolute z-10 -translate-x-1/2 flex flex-col items-center"
                  style={{ left: `${lvl.xPercent}%` }}
                >
                  {/* Landmark Banner Pin (if this level represents a major landmark) */}
                  {lvl.landmark && (
                    <div className="absolute -top-7 whitespace-nowrap px-2 py-0.5 rounded-full bg-stone-900/90 border border-amber-400/40 shadow-lg text-[9px] font-serif font-bold text-amber-300 flex items-center gap-1 animate-bounce">
                      <span>{lvl.landmark.emoji}</span>
                      <span>{lvl.landmark.title}</span>
                    </div>
                  )}

                  {/* Stars Display on Completed Levels */}
                  {lvl.isCompleted && (
                    <div className="flex items-center gap-0.5 -mt-3 mb-0.5 z-20">
                      {[1, 2, 3].map(starNum => (
                        <Star
                          key={starNum}
                          className={`w-3 h-3 ${
                            starNum <= lvl.stars
                              ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_#F59E0B]'
                              : 'fill-stone-800 text-stone-600'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Circular Level Node Button */}
                  <button
                    onClick={() => handleLevelClick(lvl.levelNumber, lvl.isUnlocked)}
                    disabled={!lvl.isUnlocked}
                    className={`relative rounded-full flex items-center justify-center font-mono font-bold transition-all duration-300 select-none ${
                      lvl.isCurrent
                        ? 'w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 text-stone-950 shadow-[0_0_24px_rgba(245,158,11,0.8)] scale-110 ring-4 ring-yellow-300/60 animate-pulse'
                        : lvl.isCompleted
                        ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-600 to-amber-800 text-amber-100 border-2 border-amber-300/80 shadow-lg hover:scale-105 active:scale-95'
                        : lvl.isUnlocked
                        ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-slate-700 to-slate-900 text-amber-200 border-2 border-amber-500/40 shadow-md hover:scale-105 active:scale-95'
                        : 'w-11 h-11 sm:w-12 sm:h-12 bg-stone-900/80 text-stone-500 border border-stone-700/50 cursor-not-allowed opacity-50'
                    }`}
                  >
                    {lvl.isUnlocked ? (
                      <div className="flex flex-col items-center justify-center leading-none">
                        <span className="text-xs sm:text-sm font-black">{lvl.levelNumber}</span>
                        {lvl.isCurrent && (
                          <span className="text-[8px] font-sans font-bold tracking-tight uppercase text-stone-900 mt-0.5">
                            Play
                          </span>
                        )}
                      </div>
                    ) : (
                      <Lock className="w-4 h-4 text-stone-500" />
                    )}

                    {/* Final Mastery Crown on last level */}
                    {lvl.isFinal && (
                      <span className="absolute -top-3 -right-2 text-base filter drop-shadow">
                        👑
                      </span>
                    )}
                  </button>

                  {/* Level Sub-label */}
                  <span className={`text-[9px] font-mono mt-1 ${lvl.isCurrent ? 'text-amber-300 font-bold' : 'text-amber-200/50'}`}>
                    Level {lvl.levelNumber}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Celebration Banner at End of Path */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-stone-950/80 border border-amber-500/30 max-w-md mx-auto shadow-2xl">
          <div className="text-4xl mb-2 animate-bounce">🏆</div>
          <h3 className="font-serif text-lg font-bold text-gold-gradient">
            {theme.name} Master Quest
          </h3>
          <p className="text-xs text-amber-200/70 mt-1">
            Complete all {theme.totalLevels} levels (10 questions each) to master every historical chronicle and earn the Grand Crown of Wisdom!
          </p>
        </div>
      </main>
    </div>
  );
};
