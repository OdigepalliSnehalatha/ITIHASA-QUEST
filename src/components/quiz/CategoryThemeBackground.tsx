import React from 'react';
import { CategoryTheme, TopicIllustration } from '../../data/categoryThemes';
import { themeBackgroundService } from '../../services/themeBackgroundService';

interface CategoryThemeBackgroundProps {
  theme: CategoryTheme;
  matchedIllustration?: TopicIllustration;
  levelNumber?: number;
  children: React.ReactNode;
}

export const CategoryThemeBackground: React.FC<CategoryThemeBackgroundProps> = ({
  theme,
  children
}) => {
  // Always uses the category's permanent static panoramic backdrop for readability
  const panoramaImage = themeBackgroundService.getLevelMapPanorama(theme.id);

  return (
    <div
      className={`relative w-screen min-h-screen bg-gradient-to-b ${theme.gradientClass} overflow-x-hidden`}
      style={{ width: '100vw', minHeight: '100dvh' }}
    >
      {/* Static Full-Screen Category Background (Non-animated, non-blocking) */}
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
        <div className="absolute inset-0 bg-stone-950/82 backdrop-blur-[2px]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between p-3 md:p-6 text-amber-50">
        {children}
      </div>
    </div>
  );
};
