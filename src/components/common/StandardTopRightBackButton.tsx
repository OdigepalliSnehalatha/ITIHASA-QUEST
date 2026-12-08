import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

export interface StandardBottomRightBackButtonProps {
  onBack?: () => void;
  onClick?: () => void;
  confirmMessage?: string;
  className?: string;
  label?: string;
}

export const StandardBottomRightBackButton: React.FC<StandardBottomRightBackButtonProps> = ({
  onBack,
  onClick,
  confirmMessage,
  className = '',
  label = 'Go back'
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const triggerReturn = () => {
    soundManager.playBackReturn();
    if (onClick) onClick();
    else if (onBack) onBack();
  };

  const handleClick = () => {
    if (confirmMessage) {
      soundManager.playClick();
      setShowConfirm(true);
    } else {
      triggerReturn();
    }
  };

  const handleConfirmLeave = () => {
    setShowConfirm(false);
    triggerReturn();
  };

  return (
    <>
      {/* Standardized Circular Far Bottom-Right Back Button */}
      <button
        onClick={handleClick}
        title={label}
        aria-label={label}
        className={`fixed bottom-5 right-5 z-50 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-stone-950 font-black shadow-[0_8px_25px_rgba(0,0,0,0.65)] border-2 border-amber-300 hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-amber-400/50 ${className}`}
      >
        <ArrowLeft className="w-6 h-6 stroke-[3] group-hover:-translate-x-1 transition-transform duration-200" />
      </button>

      {/* Confirmation Modal to Prevent Accidental Navigation in Active Matches */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="gold-card p-6 max-w-sm w-full text-center border-amber-500/50 shadow-2xl">
            <div className="text-3xl mb-2">⚠️</div>
            <h3 className="font-serif text-lg font-bold text-amber-100 mb-2">
              Leave Current Activity?
            </h3>
            <p className="text-xs text-amber-200/80 mb-5 leading-relaxed">
              {confirmMessage}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 text-xs font-bold transition"
              >
                Stay Here
              </button>
              <button
                onClick={handleConfirmLeave}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition"
              >
                Yes, Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Aliases for seamless drop-in backwards compatibility
export const StandardTopRightBackButton = StandardBottomRightBackButton;
export const BottomRightBackButton = StandardBottomRightBackButton;
