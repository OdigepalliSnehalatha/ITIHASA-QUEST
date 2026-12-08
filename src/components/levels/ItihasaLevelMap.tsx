import React, { useEffect, useRef, useMemo, useState } from 'react';
import { AdventureThemeConfig } from '../../data/adventureThemes';
import { adventureProgressService } from '../../services/adventureProgressService';
import { themeBackgroundService } from '../../services/themeBackgroundService';
import { missionsAndRewardsService } from '../../services/missionsAndRewardsService';
import { soundManager } from '../../audio/soundManager';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import { HiddenTreasureModal } from './HiddenTreasureModal';
import { StoryExplorationModal } from './StoryExplorationModal';
import { ArrowLeft, Star, Lock, Sparkles, CheckCircle2, BookOpen, Skull } from 'lucide-react';

interface ItihasaLevelMapProps {
  theme: AdventureThemeConfig;
  playerId?: string;
  onSelectLevel: (themeId: string, levelNumber: number, isBoss?: boolean) => void;
  onBack: () => void;
  onBackToThemes?: () => void;
  onOpenStoryMode?: () => void;
  onGoldUpdated?: () => void;
  onRegisterBackHandler?: (fn: (() => boolean) | null) => void;
}

export const ItihasaLevelMap: React.FC<ItihasaLevelMapProps> = ({
  theme,
  playerId = 'player_local',
  onSelectLevel,
  onBack,
  onBackToThemes,
  onOpenStoryMode,
  onGoldUpdated,
  onRegisterBackHandler
}) => {
  const currentLevelNodeRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [activeTreasureId, setActiveTreasureId] = useState<string | null>(null);
  const [storyPendingLevel, setStoryPendingLevel] = useState<number | null>(null);
  const [, setRefreshTick] = useState(0);

  const highestUnlocked = adventureProgressService.getHighestUnlockedLevel(theme.id);
  const completedCount = adventureProgressService.getCompletedLevelsCount(theme.id);
  const totalStars = adventureProgressService.getTotalStarsForTheme(theme.id);

  // Permanent static panoramic background for this entire category (never changes across levels)
  const panoramaImage = themeBackgroundService.getLevelMapPanorama(theme.id);

  // Ensure category music continues seamlessly on the level map
  useEffect(() => {
    soundManager.startCategoryMusic(theme.id);
  }, [theme.id]);

  // Build list of all levels for this theme (1 to theme.totalLevels)
  const levels = useMemo(() => {
    const list = [];
    for (let i = 1; i <= theme.totalLevels; i++) {
      const isUnlocked = i <= highestUnlocked;
      const record = adventureProgressService.getLevelRecord(theme.id, i);
      const isCurrent = i === highestUnlocked;
      const isFinal = i === theme.totalLevels;
      const isBoss = missionsAndRewardsService.isBossLevel(i);
      const hasTreasureAfter = i > 0 && i % 4 === 0 && i < theme.totalLevels;
      const treasureId = `${theme.id}_treasure_${i}`;

      // Thematic landmark attached to this level
      const landmark = theme.landmarks.find(lm => lm.atLevel === i);

      // Smooth winding S-curve offset (alternates left, center, right)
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
        isBoss,
        hasTreasureAfter,
        treasureId,
        landmark,
        xPercent
      });
    }
    return list;
  }, [theme, highestUnlocked]);

  // Smoothly scroll to player's current unlocked level on initial load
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
    setStoryPendingLevel(levelNumber);
  };

  useEffect(() => {
    if (!onRegisterBackHandler) return;
    onRegisterBackHandler(() => {
      if (storyPendingLevel !== null) {
        setStoryPendingLevel(null);
        return true;
      }
      if (activeTreasureId !== null) {
        setActiveTreasureId(null);
        return true;
      }
      return false;
    });
    return () => onRegisterBackHandler(null);
  }, [storyPendingLevel, activeTreasureId, onRegisterBackHandler]);

  const launchLevelAfterStory = (levelNumber: number) => {
    sessionStorage.setItem(`itihasa_story_seen_${theme.id}_${levelNumber}`, '1');
    setStoryPendingLevel(null);
    onSelectLevel(theme.id, levelNumber, missionsAndRewardsService.isBossLevel(levelNumber));
  };

  const handleBackClick = () => {
    soundManager.playBackReturn();
    onBack();
  };

  const handleThemesClick = () => {
    soundManager.playBackReturn();
    soundManager.stopCategoryMusic(true);
    if (onBackToThemes) {
      onBackToThemes();
    } else {
      onBack();
    }
  };

  return (
    <div
      className="relative w-screen min-h-screen flex flex-col text-amber-50 select-none overflow-x-hidden bg-stone-950"
      style={{ width: '100vw', minHeight: '100dvh' }}
    >
      {/* PERMANENT STATIC PANORAMIC BACKGROUND (Fixed, never rotates, never changes per level) */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-stone-950">
        {panoramaImage && (
          <img
            src={panoramaImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            draggable={false}
          />
        )}
        {/* Readability Overlay: Keeps panoramic world visible while making level nodes & paths clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/55 to-stone-950/85" />
      </div>

      {/* --- TOP FIXED ADVENTURE HUD --- */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-stone-950/80 border-b border-amber-500/30 px-4 py-3 pr-32 sm:pr-36 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          {/* Quick Return to 11 Themes */}
          <button
            onClick={handleThemesClick}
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
                {theme.name.toUpperCase()} – LEVEL MAP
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

      {/* --- SCROLLABLE WINDING ITIHASA ADVENTURE PATH --- */}
      <main
        ref={scrollContainerRef}
        className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 pb-24 relative z-10 overflow-y-auto scroll-smooth"
      >
        {/* Intro Theme Header Banner */}
        <div className="text-center mb-8 pb-4 border-b border-amber-500/25 bg-stone-950/60 backdrop-blur-md rounded-2xl p-4 shadow-xl">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-[11px] font-serif font-bold text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Itihasa Sacred Adventure Path</span>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                if (onOpenStoryMode) {
                  onOpenStoryMode();
                } else {
                  setStoryPendingLevel(highestUnlocked);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900/90 hover:bg-stone-800 border border-amber-400/40 text-[11px] font-bold text-amber-200 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Story Mode (10 Chapters)</span>
            </button>
          </div>
          <p className="text-xs text-amber-100/90 max-w-md mx-auto leading-relaxed">
            {theme.description}
          </p>
          <div className="flex items-center justify-center gap-4 mt-2 text-[10px] text-amber-300/85 font-mono">
            <span>{theme.totalQuestions} Questions</span>
            <span>•</span>
            <span>{theme.totalLevels} Levels (Boss every 10th)</span>
            <span>•</span>
            <span>Hidden Treasures 🧰</span>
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
                      stroke={lvl.isCompleted ? '#F59E0B' : '#94A3B8'}
                      strokeWidth={lvl.isCompleted ? '4' : '2.5'}
                      strokeDasharray={lvl.isCompleted ? 'none' : '5 5'}
                      strokeLinecap="round"
                      opacity={lvl.isCompleted ? 0.9 : 0.5}
                    />
                  </svg>
                )}

                {/* Level Node Anchor */}
                <div
                  className="absolute z-10 -translate-x-1/2 flex flex-col items-center"
                  style={{ left: `${lvl.xPercent}%` }}
                >
                  {/* Thematic Landmark Pin */}
                  {lvl.landmark && (
                    <div className="absolute -top-7 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-stone-900/95 border border-amber-400/50 shadow-lg text-[9px] font-serif font-bold text-amber-300 flex items-center gap-1">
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
                    className={`relative rounded-full flex items-center justify-center font-mono font-bold transition-all duration-300 select-none ${
                      lvl.isBoss
                        ? lvl.isUnlocked
                          ? 'w-15 h-15 sm:w-18 sm:h-18 bg-gradient-to-br from-rose-500 via-amber-500 to-rose-700 text-white shadow-[0_0_28px_rgba(244,63,94,0.8)] ring-4 ring-rose-300/60 hover:scale-105'
                          : 'w-13 h-13 sm:w-14 sm:h-14 bg-rose-950/75 text-rose-400 border-2 border-rose-500/40 cursor-not-allowed opacity-80'
                        : lvl.isCurrent
                        ? 'w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 text-stone-950 shadow-[0_0_26px_rgba(245,158,11,0.9)] scale-110 ring-4 ring-yellow-300/60 animate-pulse'
                        : lvl.isCompleted
                        ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-600 to-amber-800 text-amber-100 border-2 border-amber-300/80 shadow-lg hover:scale-105 active:scale-95'
                        : lvl.isUnlocked
                        ? 'w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-slate-700 to-slate-900 text-amber-200 border-2 border-amber-500/40 shadow-md hover:scale-105 active:scale-95'
                        : 'w-11 h-11 sm:w-12 sm:h-12 bg-stone-900/85 text-stone-400 border border-stone-600/60 cursor-not-allowed opacity-75'
                    }`}
                  >
                    {lvl.isUnlocked ? (
                      <div className="flex flex-col items-center justify-center leading-none">
                        <span className="text-xs sm:text-sm font-black">{lvl.levelNumber}</span>
                        {lvl.isBoss ? (
                          <span className="text-[7px] font-sans font-black tracking-tight uppercase text-yellow-200 mt-0.5 flex items-center gap-0.5">
                            <Skull className="w-2.5 h-2.5" />
                            <span>Boss</span>
                          </span>
                        ) : lvl.isCurrent ? (
                          <span className="text-[8px] font-sans font-bold tracking-tight uppercase text-stone-900 mt-0.5">
                            Play
                          </span>
                        ) : null}
                      </div>
                    ) : (
                      <Lock className="w-4 h-4 text-stone-400" />
                    )}

                    {/* Final Mastery Crown on last level */}
                    {lvl.isFinal && (
                      <span className="absolute -top-3 -right-2 text-base filter drop-shadow">
                        👑
                      </span>
                    )}
                  </button>

                  {/* Level Sub-label */}
                  <span
                    className={`text-[9px] font-mono mt-1 px-1.5 py-0.2 rounded bg-stone-950/75 ${
                      lvl.isBoss
                        ? 'text-rose-300 font-bold'
                        : lvl.isCurrent
                        ? 'text-amber-300 font-bold'
                        : 'text-amber-200/75'
                    }`}
                  >
                    {lvl.isBoss ? `Boss ${lvl.levelNumber} (15 Qs)` : `Level ${lvl.levelNumber}`}
                  </span>
                </div>

                {/* Hidden Treasure Chest Node beside every 4th level */}
                {lvl.hasTreasureAfter && (
                  <button
                    onClick={() => {
                      if (!lvl.isUnlocked) {
                        soundManager.playWrongAnswer();
                        return;
                      }
                      soundManager.playClick();
                      setActiveTreasureId(lvl.treasureId);
                    }}
                    title={
                      missionsAndRewardsService.isTreasureCollected(lvl.treasureId)
                        ? 'Hidden Treasure Collected!'
                        : lvl.isUnlocked
                        ? 'Open Hidden Treasure Challenge (+120 Gold)'
                        : `Reach Level ${lvl.levelNumber} to unlock this Treasure Chest`
                    }
                    className={`absolute z-10 px-2.5 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-1 transition shadow-lg ${
                      lvl.xPercent >= 50 ? 'left-[10%] sm:left-[18%]' : 'right-[10%] sm:right-[18%]'
                    } ${
                      missionsAndRewardsService.isTreasureCollected(lvl.treasureId)
                        ? 'bg-emerald-950/85 border-emerald-400/50 text-emerald-300'
                        : lvl.isUnlocked
                        ? 'bg-amber-950/90 border-yellow-400 text-yellow-200 hover:scale-105 animate-pulse'
                        : 'bg-stone-900/75 border-stone-700 text-stone-500 opacity-60'
                    }`}
                  >
                    <span className="text-sm">
                      {missionsAndRewardsService.isTreasureCollected(lvl.treasureId) ? '✅' : '🧰'}
                    </span>
                    <span className="hidden sm:inline">
                      {missionsAndRewardsService.isTreasureCollected(lvl.treasureId) ? 'Claimed' : 'Treasure'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Celebration Banner at End of Path */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-stone-950/85 border border-amber-500/30 max-w-md mx-auto shadow-2xl">
          <div className="text-4xl mb-2">🏆</div>
          <h3 className="font-serif text-lg font-bold text-gold-gradient">
            {theme.name} Master Quest
          </h3>
          <p className="text-xs text-amber-200/80 mt-1">
            Complete all {theme.totalLevels} levels (10 questions each, plus 15-question Boss Challenges every 10 levels) to master this realm!
          </p>
        </div>
      </main>

      {/* Level Story Introduction Modal (shown for every level with 90-140 word specific narrative) */}
      {storyPendingLevel !== null && (
        <StoryExplorationModal
          theme={theme}
          levelNumber={storyPendingLevel}
          onBeginQuest={() => launchLevelAfterStory(storyPendingLevel)}
          onSkip={() => launchLevelAfterStory(storyPendingLevel)}
          onClose={() => setStoryPendingLevel(null)}
        />
      )}

      {/* Hidden Treasure Challenge Modal */}
      {activeTreasureId && (
        <HiddenTreasureModal
          treasureId={activeTreasureId}
          themeId={theme.id}
          themeName={theme.name}
          playerId={playerId}
          onClose={() => setActiveTreasureId(null)}
          onTreasureClaimed={() => {
            setRefreshTick(t => t + 1);
            if (onGoldUpdated) onGoldUpdated();
          }}
        />
      )}

      {/* Bottom-Right Back Button */}
      <BottomRightBackButton onClick={handleBackClick} label="Return to Category Intro" />
    </div>
  );
};
