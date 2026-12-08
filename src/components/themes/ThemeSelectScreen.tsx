import React from 'react';
import { ADVENTURE_THEMES, AdventureThemeConfig } from '../../data/adventureThemes';
import { adventureProgressService } from '../../services/adventureProgressService';
import { soundManager } from '../../audio/soundManager';
import { Sparkles, MapPin, ChevronRight, Star, Trophy, BookOpen, ShieldCheck } from 'lucide-react';
import { BottomRightBackButton } from '../common/BottomRightBackButton';

interface ThemeSelectScreenProps {
  onSelectTheme: (theme: AdventureThemeConfig) => void;
  onOpenStory?: (theme: AdventureThemeConfig) => void;
  onBack?: () => void;
}

export const ThemeSelectScreen: React.FC<ThemeSelectScreenProps> = ({
  onSelectTheme,
  onOpenStory,
  onBack
}) => {
  const totalGameQuestions = ADVENTURE_THEMES.reduce((acc, t) => acc + t.totalQuestions, 0);
  const totalGameLevels = ADVENTURE_THEMES.reduce((acc, t) => acc + t.totalLevels, 0);

  const handleCardClick = (theme: AdventureThemeConfig) => {
    soundManager.playCategoryClick();
    onSelectTheme(theme);
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-28 sm:pb-24 select-none">
      {/* --- HERO BANNER --- */}
      <div className="gold-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-serif font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>11 Separate Adventure Realms</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-black text-gold-gradient tracking-wide mb-2">
            Select Your Adventure Theme
          </h2>
          <p className="text-xs sm:text-sm text-amber-200/80 leading-relaxed max-w-2xl">
            Choose any of the 11 grand historical themes to enter its dedicated <strong>Adventure Level Map</strong>. Every level contains <strong>exactly 10 questions</strong> with permanent no-repeat tracking.
          </p>
        </div>

        {/* Global Adventure Stats Pill */}
        <div className="flex items-center gap-3 bg-stone-950/80 p-3 rounded-2xl border border-amber-500/30 text-center shadow-xl">
          <div className="flex flex-col px-3 border-r border-amber-500/20">
            <span className="text-[10px] uppercase font-bold text-amber-400/70">Themes</span>
            <span className="font-mono text-xl font-bold text-amber-300">11</span>
          </div>
          <div className="flex flex-col px-3 border-r border-amber-500/20">
            <span className="text-[10px] uppercase font-bold text-amber-400/70">Total Levels</span>
            <span className="font-mono text-xl font-bold text-amber-300">{totalGameLevels}</span>
          </div>
          <div className="flex flex-col px-3">
            <span className="text-[10px] uppercase font-bold text-amber-400/70">Questions</span>
            <span className="font-mono text-xl font-bold text-amber-300">{totalGameQuestions.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* --- 11 SEPARATE THEME CARDS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ADVENTURE_THEMES.map((theme) => {
          const highestUnlocked = adventureProgressService.getHighestUnlockedLevel(theme.id);
          const completedCount = adventureProgressService.getCompletedLevelsCount(theme.id);
          const starsEarned = adventureProgressService.getTotalStarsForTheme(theme.id);
          const progressPercent = Math.min(100, Math.round((completedCount / theme.totalLevels) * 100));

          return (
            <div
              key={theme.id}
              onClick={() => handleCardClick(theme)}
              className={`gold-card p-6 cursor-pointer hover:border-amber-400 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden bg-gradient-to-br ${theme.accentGradient} ${theme.borderColor} shadow-xl`}
            >
              <div>
                {/* Header: Icon, Hero Emoji & Questions Pill */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-black/50 border border-amber-400/40 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition duration-300">
                    {theme.icon}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/60 border border-amber-500/40 text-amber-300 shadow">
                      {theme.totalLevels} Levels
                    </span>
                    <span className="text-[9px] text-amber-200/80 font-mono">
                      {theme.totalQuestions} Questions (10 / lvl)
                    </span>
                  </div>
                </div>

                {/* Theme Title & Subtitle */}
                <h3 className="font-serif text-lg font-bold text-amber-100 group-hover:text-amber-300 transition mb-1">
                  {theme.name}
                </h3>
                <p className="text-[11px] font-serif text-amber-300/80 mb-2 font-semibold">
                  {theme.subtitle}
                </p>
                <p className="text-xs text-amber-100/70 leading-relaxed mb-4 line-clamp-2">
                  {theme.description}
                </p>
              </div>

              {/* Progress Bar & Level Status */}
              <div>
                <div className="mb-3 pt-3 border-t border-amber-500/20">
                  <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/80 mb-1">
                    <span>Current Level: {highestUnlocked}</span>
                    <span className="flex items-center gap-1 font-bold text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      {starsEarned}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden border border-amber-500/20">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500 rounded-full"
                      style={{ width: `${Math.max(5, progressPercent)}%` }}
                    />
                  </div>
                </div>

                {/* Enter Category Story & Adventure CTA */}
                <div className="flex items-center justify-between gap-2 pt-2 text-xs text-amber-300 font-bold group-hover:text-amber-100 transition">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Explore Realm</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {onOpenStory && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playClick();
                          onOpenStory(theme);
                        }}
                        className="px-2.5 py-1 rounded-full bg-indigo-950/90 hover:bg-indigo-800 border border-indigo-400/50 text-amber-100 text-[10px] font-bold flex items-center gap-1 transition"
                      >
                        <BookOpen className="w-3 h-3 text-amber-300" />
                        <span>Story</span>
                      </button>
                    )}
                    <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-stone-950 transition">
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Return to Main Menu Button */}
      {onBack && (
        <>
          <div className="flex justify-center mt-4">
            <button
              onClick={() => {
                soundManager.playBackReturn();
                onBack();
              }}
              className="px-6 py-2.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-200 text-xs font-serif font-bold hover:bg-slate-800 transition active:scale-95 shadow-md"
            >
              ← Return to Main Menu
            </button>
          </div>
          <BottomRightBackButton
            onClick={() => {
              soundManager.playBackReturn();
              onBack();
            }}
            label="Return to Main Menu"
          />
        </>
      )}
    </div>
  );
};
