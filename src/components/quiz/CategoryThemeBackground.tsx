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
        boxShadow: `inset 0 0 140px ${theme.ambientGlow}`
      }}
    >
      {/* 1. AMBIENT BACKGROUND GLOW & WATERMARK MOTIFS (No text labels, pure visuals) */}
      <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden z-0">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
          style={{ background: theme.ambientGlow }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl transition-all duration-1000"
          style={{ background: theme.ambientGlow }}
        />

        {/* Ambient Floating Watermark Emblems */}
        <div className="absolute inset-0 flex items-center justify-between px-12 text-amber-400/10 select-none">
          <div className="text-9xl transform -rotate-12 animate-pulse">
            {theme.illustrations[0]?.emoji || '🏛️'}
          </div>
          <div className="text-9xl transform rotate-12 animate-pulse" style={{ animationDelay: '1.5s' }}>
            {theme.illustrations[1]?.emoji || '📜'}
          </div>
        </div>
      </div>

      {/* 2. TOPIC BACKGROUND PICTURES IN EMPTY SPACES (Zero text labels, seamless integration) */}
      {/* Top Left Floating Illustration */}
      {theme.illustrations[0] && (
        <div
          className="hidden lg:flex fixed top-20 left-6 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          title={theme.illustrations[0].name}
        >
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[0].id
                ? 'scale-125 shadow-[0_0_25px_rgba(245,158,11,0.6)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-lg border border-amber-400/20 bg-black/30'
            }`}
          >
            {theme.illustrations[0].emoji}
          </div>
        </div>
      )}

      {/* Top Right Floating Illustration */}
      {theme.illustrations[1] && (
        <div
          className="hidden lg:flex fixed top-20 right-6 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          style={{ animationDelay: '1.2s' }}
          title={theme.illustrations[1].name}
        >
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[1].id
                ? 'scale-125 shadow-[0_0_25px_rgba(245,158,11,0.6)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-lg border border-amber-400/20 bg-black/30'
            }`}
          >
            {theme.illustrations[1].emoji}
          </div>
        </div>
      )}

      {/* Mid Left Background Illustration */}
      {theme.illustrations[2] && (
        <div
          className="hidden xl:flex fixed top-1/2 -translate-y-12 left-4 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          style={{ animationDelay: '0.8s' }}
          title={theme.illustrations[2].name}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[2].id
                ? 'scale-125 shadow-[0_0_20px_rgba(245,158,11,0.5)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-md border border-amber-400/20 bg-black/25'
            }`}
          >
            {theme.illustrations[2].emoji}
          </div>
        </div>
      )}

      {/* Mid Right Background Illustration */}
      {theme.illustrations[3] && (
        <div
          className="hidden xl:flex fixed top-1/2 -translate-y-12 right-4 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          style={{ animationDelay: '1.6s' }}
          title={theme.illustrations[3].name}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[3].id
                ? 'scale-125 shadow-[0_0_20px_rgba(245,158,11,0.5)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-md border border-amber-400/20 bg-black/25'
            }`}
          >
            {theme.illustrations[3].emoji}
          </div>
        </div>
      )}

      {/* Bottom Left Background Illustration */}
      {theme.illustrations[4] && (
        <div
          className="hidden lg:flex fixed bottom-10 left-8 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          style={{ animationDelay: '2.1s' }}
          title={theme.illustrations[4].name}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[4].id
                ? 'scale-125 shadow-[0_0_20px_rgba(245,158,11,0.5)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-md border border-amber-400/20 bg-black/25'
            }`}
          >
            {theme.illustrations[4].emoji}
          </div>
        </div>
      )}

      {/* Bottom Right Background Illustration */}
      {theme.illustrations[5] && (
        <div
          className="hidden lg:flex fixed bottom-10 right-8 z-0 pointer-events-none flex-col items-center animate-cartoonHover"
          style={{ animationDelay: '0.5s' }}
          title={theme.illustrations[5].name}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-500 ${
              matchedIllustration?.id === theme.illustrations[5].id
                ? 'scale-125 shadow-[0_0_20px_rgba(245,158,11,0.5)] border-2 border-yellow-300 bg-amber-950/60'
                : 'shadow-md border border-amber-400/20 bg-black/25'
            }`}
          >
            {theme.illustrations[5].emoji}
          </div>
        </div>
      )}

      {/* 3. MAIN QUIZ CONTAINER (Completely clear, unblocked, maximum readability) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-3 sm:px-4 md:px-6 py-4 flex flex-col min-h-screen justify-between">
        <div className="relative z-10 w-full flex-1 flex flex-col justify-center">
          {children}
        </div>
      </div>
    </div>
  );
};
