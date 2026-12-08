import React, { useState, useEffect } from 'react';
import { economyAndStateService } from '../../services/economyAndStateService';
import { getAvatar3DById } from '../../data/avatars3dCatalog';
import { Avatar3DCanvas } from './Avatar3DCanvas';
import { soundManager } from '../../audio/soundManager';

interface BottomLeftAvatarWidgetProps {
  quality?: 'low' | 'medium' | 'high';
  onOpenAvatarShop: () => void;
}

/**
 * Permanent Bottom-Left Corner 3D Avatar Preview Widget.
 * Renders the currently selected unlocked avatar with gentle idle animation,
 * stays visible in the bottom-left corner respecting mobile safe-area insets
 * without overlapping questions, answer grids, or quiz buttons.
 */
export const BottomLeftAvatarWidget: React.FC<BottomLeftAvatarWidgetProps> = ({
  quality = 'medium',
  onOpenAvatarShop
}) => {
  const [selectedId, setSelectedId] = useState<string>(() => economyAndStateService.getSelectedAvatarId());

  useEffect(() => {
    return economyAndStateService.subscribe(() => {
      setSelectedId(economyAndStateService.getSelectedAvatarId());
    });
  }, []);

  const def = getAvatar3DById(selectedId);

  return (
    <button
      onClick={() => {
        soundManager.playClick();
        onOpenAvatarShop();
      }}
      title={`Selected 3D Avatar: ${def.name} (Tap to open Avatar Collection)`}
      aria-label={`Selected 3D Avatar: ${def.name}`}
      style={{
        bottom: 'calc(0.65rem + env(safe-area-inset-bottom, 0px))',
        left: 'calc(0.65rem + env(safe-area-inset-left, 0px))'
      }}
      className="fixed z-[65] group flex flex-col items-center rounded-2xl bg-stone-950/85 hover:bg-stone-900/95 border border-amber-500/45 hover:border-amber-300 shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md p-1 transition-all duration-200 hover:scale-105 active:scale-95"
    >
      <div className="w-14 h-16 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-gradient-to-b from-stone-900 via-stone-950 to-amber-950/40 pointer-events-none">
        <Avatar3DCanvas
          avatarId={def.id}
          animation="idle"
          viewAngle="front"
          quality={quality}
          interactive={false}
          compact={true}
          className="w-full h-full"
        />
      </div>
      <span className="mt-0.5 max-w-[68px] sm:max-w-[84px] truncate text-[9px] sm:text-[10px] font-serif font-bold text-amber-200 group-hover:text-amber-100 px-1">
        {def.name}
      </span>
    </button>
  );
};
