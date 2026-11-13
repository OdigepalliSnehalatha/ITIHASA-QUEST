import React from 'react';
import { CategoryTheme, TopicIllustration } from '../../data/categoryThemes';

interface CategoryThemeBackgroundProps {
  theme: CategoryTheme;
  matchedIllustration?: TopicIllustration;
  children: React.ReactNode;
}

export const CategoryThemeBackground: React.FC<CategoryThemeBackgroundProps> = ({
  theme,
  matchedIllustration,
  children
}) => {
  return (
    <div
      className={`relative w-full min-h-screen transition-colors duration-1000 bg-gradient-to-b ${theme.gradientClass} overflow-x-hidden`}
      style={{
        boxShadow: `inset 0 0 120px ${theme.ambientGlow}`
      }}
    >
      {/* 1. SUBTLE AMBIENT PATTERNS & GLOW IN BACKGROUND (Pure decorative, non-blocking) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden z-0">
        {/* Soft Radial Ambient Aura */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
          style={{ background: theme.ambientGlow }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
          style={{ background: theme.ambientGlow }}
        />

        {/* Thematic Subtle Background Motifs */}
        <div className="absolute inset-0 flex items-center justify-between px-8 text-amber-500/10 select-none">
          {/* Left Watermark */}
          <div className="text-8xl transform -rotate-12 animate-pulse">
            {theme.illustrations[0]?.emoji || '🏛️'}
          </div>
          {/* Right Watermark */}
          <div className="text-8xl transform rotate-12 animate-pulse" style={{ animationDelay: '1.5s' }}>
            {theme.illustrations[1]?.emoji || '📜'}
          </div>
        </div>
      </div>

      {/* 2. SMALL CHILD-FRIENDLY TOPIC ILLUSTRATIONS PLACED NEATLY IN EMPTY BACKGROUND SPACES */}
      {/* (Never covering question card, Tom, or Jerry) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 flex flex-col min-h-screen justify-between">
        {/* TOP STATUS BAR: Active Category Theme Banner with Small Topic Illustration */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-amber-500/30 shadow-lg mb-3 animate-fadeIn">
          {/* Left: Category Badge */}
          <div className="flex items-center gap-2.5">
            <span className="text-2xl filter drop-shadow animate-bounce">
              {matchedIllustration?.emoji || theme.illustrations[0]?.emoji || '👑'}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-serif font-black uppercase tracking-wider text-amber-300">
                  {theme.name}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30">
                  Active Theme
                </span>
              </div>
              <p className="text-[11px] text-amber-100/70 hidden sm:block">
                {theme.subtitle}
              </p>
            </div>
          </div>

          {/* Right: Specific Question Topic Illustration Badge */}
          {matchedIllustration && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-950/70 border border-amber-400/40 shadow-inner">
              <span className="text-lg animate-pulse">{matchedIllustration.emoji}</span>
              <div className="text-right">
                <span className="text-[11px] font-bold text-amber-200 block leading-tight">
                  {matchedIllustration.name}
                </span>
                <span className="text-[9px] text-amber-300/80 hidden md:inline">
                  {matchedIllustration.description}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* 3. CORNER AMBIENT FLOATING ILLUSTRATIONS (Placed safely outside quiz bounds) */}
        {/* Top-Left Ambient Illustration */}
        {theme.illustrations[2] && (
          <div className="hidden xl:flex fixed top-24 left-4 z-0 pointer-events-none flex-col items-center gap-1 opacity-75 hover:opacity-100 transition animate-cartoonHover">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-xl border border-amber-400/30 backdrop-blur-md"
              style={{ background: 'rgba(0,0,0,0.45)' }}
            >
              {theme.illustrations[2].emoji}
            </div>
            <span className="text-[10px] font-bold text-amber-200/80 bg-black/50 px-2 py-0.5 rounded-full border border-amber-500/20 max-w-[100px] truncate text-center">
              {theme.illustrations[2].name}
            </span>
          </div>
        )}

        {/* Top-Right Ambient Illustration */}
        {theme.illustrations[3] && (
          <div className="hidden xl:flex fixed top-24 right-4 z-0 pointer-events-none flex-col items-center gap-1 opacity-75 hover:opacity-100 transition animate-cartoonHover" style={{ animationDelay: '1.2s' }}>
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-xl border border-amber-400/30 backdrop-blur-md"
              style={{ background: 'rgba(0,0,0,0.45)' }}
            >
              {theme.illustrations[3].emoji}
            </div>
            <span className="text-[10px] font-bold text-amber-200/80 bg-black/50 px-2 py-0.5 rounded-full border border-amber-500/20 max-w-[100px] truncate text-center">
              {theme.illustrations[3].name}
            </span>
          </div>
        )}

        {/* 4. MAIN QUIZ CONTENT WRAPPER */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-center">
          {children}
        </div>

        {/* 5. BOTTOM SUBTLE TOPIC STRIP: Displays all topic illustrations for the category */}
        <div className="w-full mt-4 py-2 px-4 rounded-xl bg-black/40 backdrop-blur-sm border border-amber-500/20 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200/70">
          <div className="flex items-center gap-1 text-[11px] font-serif text-amber-400/90 font-bold">
            <span>✨ Topic Elements:</span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto py-1">
            {theme.illustrations.map(ill => (
              <span
                key={ill.id}
                title={ill.description}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[10px] transition cursor-default ${
                  matchedIllustration?.id === ill.id
                    ? 'bg-amber-500/30 text-amber-200 border border-amber-400 font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                    : 'bg-black/30 text-amber-100/60 hover:text-amber-200'
                }`}
              >
                <span>{ill.emoji}</span>
                <span>{ill.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
