import React, { useState, useEffect } from 'react';
import { AdventureThemeConfig } from '../../data/adventureThemes';
import { themeBackgroundService, OpeningScene } from '../../services/themeBackgroundService';
import { adventureProgressService } from '../../services/adventureProgressService';
import { soundManager } from '../../audio/soundManager';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import { Play, Sparkles, MapPin, Star, BookOpen, CheckCircle2 } from 'lucide-react';

interface CategoryIntroScreenProps {
  theme: AdventureThemeConfig;
  onPlay: () => void;
  onReadStory?: () => void;
  onBack: () => void;
}

const SLIDE_INTERVAL_MS = 6000; // 6 seconds per static scene

export const CategoryIntroScreen: React.FC<CategoryIntroScreenProps> = ({
  theme,
  onPlay,
  onReadStory,
  onBack
}) => {
  const scenes: OpeningScene[] = themeBackgroundService.getOpeningScenes(theme.id);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const highestUnlocked = adventureProgressService.getHighestUnlockedLevel(theme.id);
  const completedCount = adventureProgressService.getCompletedLevelsCount(theme.id);
  const totalStars = adventureProgressService.getTotalStarsForTheme(theme.id);

  // Start category-exclusive music & open sound when entering category intro
  useEffect(() => {
    setActiveIndex(0);
    soundManager.playCategoryOpen();
    soundManager.startCategoryMusic(theme.id);
  }, [theme.id]);

  // Preload next slideshow image before transitioning to avoid blank screens/flicker
  useEffect(() => {
    if (scenes.length <= 1) return;
    const nextIdx = (activeIndex + 1) % scenes.length;
    const preloader = new window.Image();
    preloader.src = scenes[nextIdx].image;
  }, [activeIndex, scenes]);

  // Preload initial first 2 scenes immediately on mount
  useEffect(() => {
    scenes.slice(0, 2).forEach(scene => {
      const img = new window.Image();
      img.src = scene.image;
    });
  }, [scenes]);

  // Auto-advance static background every 6 seconds
  useEffect(() => {
    if (scenes.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % scenes.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [scenes.length, theme.id]);

  const activeScene = scenes[activeIndex];

  const handlePlayClick = () => {
    soundManager.playLevelStart();
    onPlay();
  };

  const handleBackClick = () => {
    soundManager.playBackReturn();
    soundManager.stopCategoryMusic(true);
    onBack();
  };

  return (
    <div
      className="relative w-screen min-h-screen flex flex-col justify-end text-amber-50 select-none overflow-hidden bg-stone-950"
      style={{ width: '100vw', minHeight: '100dvh' }}
    >
      {/* --- FULL-SCREEN STATIC SLIDESHOW LAYERS (ONE STATIC IMAGE AT A TIME, SMOOTH CROSSFADE) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-stone-950">
        {scenes.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={scene.image}
              src={scene.image}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
              draggable={false}
            />
          );
        })}

        {/* Atmospheric Readability Gradients (Keep scene artwork luminous while text remains crisp) */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/45 to-stone-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-stone-950/40" />
      </div>

      {/* --- TOP SCENE CHAPTER INDICATOR BAR --- */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-16 sm:pt-6 pb-2 pr-4 sm:pr-36 flex flex-wrap items-center justify-between gap-3">
        {/* Scene Indicator Badge */}
        {activeScene && (
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-stone-950/75 border border-amber-400/35 backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-serif font-bold text-amber-200">
              {activeScene.title}
            </span>
            <span className="text-[11px] font-mono text-amber-400/80">
              {activeIndex + 1}/{scenes.length}
            </span>
          </div>
        )}

        {/* Scene Indicator Dots (Static indicator showing progression) */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-950/65 border border-amber-500/20 backdrop-blur-md">
          {scenes.map((scene, idx) => (
            <button
              key={scene.image}
              onClick={() => {
                soundManager.playClick();
                setActiveIndex(idx);
              }}
              aria-label={`View scene ${idx + 1}: ${scene.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-6 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]'
                  : 'w-2 bg-amber-200/35 hover:bg-amber-200/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Spacer to showcase the central 3D scenic artwork */}
      <div className="flex-1 min-h-[22vh] sm:min-h-[30vh] pointer-events-none" />

      {/* --- BOTTOM HERO INTRODUCTION CARD --- */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pb-28 sm:pb-24">
        <div className="max-w-3xl rounded-3xl bg-stone-950/80 border border-amber-500/35 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-serif font-bold uppercase tracking-wider mb-3">
            <span className="text-base">{theme.icon}</span>
            <span>Itihasa Adventure Realm</span>
          </div>

          {/* Category Title */}
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-gold-gradient tracking-wide leading-tight mb-2">
            {theme.name}
          </h1>

          {/* Subtitle */}
          <p className="font-serif text-sm sm:text-base font-semibold text-amber-200 mb-3">
            {theme.subtitle}
          </p>

          {/* Description + Active Scene Context */}
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-5">
            {theme.description}
            {activeScene?.subtitle ? (
              <span className="block mt-1.5 text-amber-300/85 italic font-serif">
                Scene Highlight: {activeScene.subtitle}
              </span>
            ) : null}
          </p>

          {/* Progress Stats Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900/90 border border-amber-500/25 text-amber-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Level {highestUnlocked} / {theme.totalLevels}</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900/90 border border-amber-500/25 text-yellow-300">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span>{totalStars} Stars</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900/90 border border-amber-500/25 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{completedCount} Cleared</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900/90 border border-amber-500/25 text-sky-300">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{theme.totalQuestions} Questions</span>
            </div>
          </div>

          {/* Primary Action Controls */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handlePlayClick}
              className="btn-royal-gold px-7 py-3.5 rounded-2xl text-sm sm:text-base font-black uppercase tracking-wider flex items-center gap-3 shadow-[0_0_28px_rgba(245,158,11,0.5)] hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Play {theme.name}</span>
            </button>

            {onReadStory && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onReadStory();
                }}
                className="px-6 py-3.5 rounded-2xl bg-indigo-950/90 hover:bg-indigo-900 border border-indigo-400/50 text-amber-100 text-sm font-bold flex items-center gap-2.5 shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                <BookOpen className="w-5 h-5 text-amber-300" />
                <span>Read Story Mode (10 Chapters)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Right Back Button (returns to 11 Categories) */}
      <BottomRightBackButton onClick={handleBackClick} label="Back to 11 Categories" />
    </div>
  );
};
