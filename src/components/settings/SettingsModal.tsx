import React from 'react';
import { PlayerStats } from '../../types/game';
import { soundManager } from '../../audio/soundManager';
import { X, Volume2, VolumeX, Music, ShieldAlert, Monitor } from 'lucide-react';

interface SettingsModalProps {
  stats: PlayerStats;
  onUpdateStats: (newStats: Partial<PlayerStats>) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  stats,
  onUpdateStats,
  onResetProgress,
  onClose
}) => {
  const handleSoundToggle = () => {
    const val = !stats.enableSound;
    soundManager.setSoundEnabled(val);
    onUpdateStats({ enableSound: val });
  };

  const handleMusicToggle = () => {
    const val = !stats.enableMusic;
    soundManager.setMusicEnabled(val);
    onUpdateStats({ enableMusic: val });
  };

  const handleSoundVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    soundManager.setVolume(vol, stats.musicVolume);
    onUpdateStats({ soundVolume: vol });
  };

  const handleMusicVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    soundManager.setVolume(stats.soundVolume, vol);
    onUpdateStats({ musicVolume: vol });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="gold-card p-6 md:p-8 max-w-md w-full relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-amber-400 hover:text-amber-200 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-serif text-xl font-bold text-gold-gradient mb-6">
          Game Settings & Controls
        </h2>

        <div className="flex flex-col gap-5">
          {/* Sound Effects Controls */}
          <div className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
                {stats.enableSound ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                <span>Cartoon Sound Effects</span>
              </div>
              <button
                onClick={handleSoundToggle}
                className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                  stats.enableSound
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {stats.enableSound ? 'ON' : 'OFF'}
              </button>
            </div>
            {stats.enableSound && (
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={stats.soundVolume}
                onChange={handleSoundVolume}
                className="w-full accent-amber-500 cursor-pointer"
              />
            )}
          </div>

          {/* Music Controls */}
          <div className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
                <Music className="w-4 h-4 text-amber-400" />
                <span>Indian Ambient Raga & Sitar Music</span>
              </div>
              <button
                onClick={handleMusicToggle}
                className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                  stats.enableMusic
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {stats.enableMusic ? 'ON' : 'OFF'}
              </button>
            </div>
            {stats.enableMusic && (
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={stats.musicVolume}
                onChange={handleMusicVolume}
                className="w-full accent-amber-500 cursor-pointer"
              />
            )}
          </div>

          {/* 3D Graphics Mode */}
          <div className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-200 mb-2">
              <Monitor className="w-4 h-4 text-amber-400" />
              <span>3D Worlds Graphics Quality</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['high', 'medium', 'low'] as const).map(q => (
                <button
                  key={q}
                  onClick={() => onUpdateStats({ quality3D: q })}
                  className={`py-1.5 rounded-lg text-xs capitalize font-bold border transition ${
                    stats.quality3D === q
                      ? 'bg-amber-500 text-stone-950 border-amber-300'
                      : 'bg-slate-900 text-amber-200/70 border-slate-700'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Progress */}
          <div className="pt-2 border-t border-amber-500/20">
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to reset your score, cheese, and world progress?')) {
                  onResetProgress();
                  onClose();
                }
              }}
              className="w-full py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-200 border border-rose-500/40 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Reset Game Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
