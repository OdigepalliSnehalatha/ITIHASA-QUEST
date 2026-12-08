import React, { useState, useEffect } from 'react';
import { soundManager } from '../../audio/soundManager';
import { MoreVertical, ArrowLeft, Home, Settings, Play, X, LogOut } from 'lucide-react';

interface GlobalThreeDotMenuProps {
  isGamePausedOrActive: boolean;
  canGoBack: boolean;
  previousScreenLabel: string;
  onExitBack: () => void;
  onMainMenu: () => void;
  onOpenSettings: () => void;
  onResumeGame: () => void;
  onPauseToggled?: (open: boolean) => void;
  onSwitchAccount?: () => void;
}

/**
 * Permanent Fixed Top-Right Three-Dot Navigation & Exit Menu.
 * Visible on every logged-in screen above backgrounds, modals, and scroll containers.
 */
export const GlobalThreeDotMenu: React.FC<GlobalThreeDotMenuProps> = ({
  isGamePausedOrActive,
  canGoBack,
  previousScreenLabel,
  onExitBack,
  onMainMenu,
  onOpenSettings,
  onResumeGame,
  onPauseToggled,
  onSwitchAccount
}) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    const next = !open;
    soundManager.playClick();
    setOpen(next);
    if (onPauseToggled) onPauseToggled(next);
  };

  const closeMenu = () => {
    setOpen(false);
    if (onPauseToggled) onPauseToggled(false);
  };

  // Close gracefully with Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div
      style={{
        top: 'calc(0.65rem + env(safe-area-inset-top, 0px))',
        right: 'calc(0.65rem + env(safe-area-inset-right, 0px))'
      }}
      className="fixed z-[95] select-none"
    >
      {/* Always-accessible Fixed Three-Dot Trigger */}
      <button
        onClick={toggleMenu}
        aria-label="Open Game Menu"
        title="Menu & Exit Options"
        aria-expanded={open}
        className="w-11 h-11 rounded-full bg-stone-950/90 hover:bg-stone-900 border-2 border-amber-400/70 text-amber-300 hover:text-amber-100 flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.8)] backdrop-blur-md transition transform active:scale-95"
      >
        {open ? <X className="w-5 h-5" /> : <MoreVertical className="w-5 h-5" />}
      </button>

      {/* Dropdown Overlay */}
      {open && (
        <>
          <div
            onClick={closeMenu}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] -z-10"
            aria-hidden="true"
          />

          <div className="mt-2 w-60 rounded-2xl bg-stone-950/95 border border-amber-500/45 shadow-[0_16px_50px_rgba(0,0,0,0.9)] p-2 flex flex-col gap-1 animate-fadeIn backdrop-blur-xl">
            <div className="px-3 py-1.5 border-b border-amber-500/20 flex items-center justify-between">
              <span className="text-[10px] font-serif uppercase tracking-widest text-amber-400 font-bold">
                ITIHASA Navigation
              </span>
              <button
                onClick={closeMenu}
                aria-label="Close Navigation Menu"
                className="text-stone-400 hover:text-amber-200 p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {isGamePausedOrActive && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  closeMenu();
                  onResumeGame();
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-emerald-950/75 hover:bg-emerald-900/90 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-2.5 transition text-left"
              >
                <Play className="w-4 h-4 fill-current text-emerald-400" />
                <span>Resume Game</span>
              </button>
            )}

            <button
              onClick={() => {
                soundManager.playBackReturn();
                closeMenu();
                onExitBack();
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-100 text-xs font-bold flex items-center gap-2.5 transition text-left"
            >
              <ArrowLeft className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <span className="block leading-tight">Exit / Back</span>
                <span className="text-[10px] text-amber-300/75 block truncate">
                  {canGoBack ? `Return to ${previousScreenLabel}` : 'Main Menu'}
                </span>
              </div>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                closeMenu();
                onMainMenu();
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 text-amber-100 text-xs font-bold flex items-center gap-2.5 transition text-left"
            >
              <Home className="w-4 h-4 text-amber-400" />
              <span>Main Menu</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                closeMenu();
                onOpenSettings();
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 text-amber-100 text-xs font-bold flex items-center gap-2.5 transition text-left"
            >
              <Settings className="w-4 h-4 text-sky-400" />
              <span>Settings</span>
            </button>

            {onSwitchAccount && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  closeMenu();
                  onSwitchAccount();
                }}
                className="w-full px-3 py-2 rounded-xl bg-stone-900/60 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-semibold flex items-center gap-2.5 transition text-left mt-0.5"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
                <span>Switch Account / Login</span>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
