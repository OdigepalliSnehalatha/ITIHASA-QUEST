import React, { useState } from 'react';
import { PlayerStats } from '../../types/game';
import { ADVENTURE_THEMES } from '../../data/adventureThemes';
import { soundManager } from '../../audio/soundManager';
import {
  X,
  Volume2,
  VolumeX,
  Music,
  User,
  Check,
  Maximize2,
  Minimize2,
  Eye,
  Sparkles,
  Smile,
  BookOpen,
  Info,
  LogOut,
  Sliders,
  ShieldAlert
} from 'lucide-react';

interface SettingsModalProps {
  stats: PlayerStats;
  onUpdateStats: (newStats: Partial<PlayerStats>) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

type TabType = 'audio' | 'gameplay' | 'display' | 'account' | 'about';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  stats,
  onUpdateStats,
  onResetProgress,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('audio');
  const [editingName, setEditingName] = useState(stats.playerName || 'Seeker of Wisdom');
  const [nameSaved, setNameSaved] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

  const handleSoundToggle = () => {
    const val = !stats.enableSound;
    soundManager.setSoundEnabled(val);
    onUpdateStats({ enableSound: val });
    if (val) {
      soundManager.playEarnGold();
    }
  };

  const handleMusicToggle = () => {
    const val = !stats.enableMusic;
    soundManager.setMusicEnabled(val);
    onUpdateStats({ enableMusic: val });
    if (stats.enableSound) {
      soundManager.playClick();
    }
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

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = editingName.trim();
    if (!trimmed) return;
    localStorage.setItem('itihasa_player_name_v3', trimmed);
    onUpdateStats({ playerName: trimmed });
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2000);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.warn('Fullscreen toggle failed:', err);
    }
  };

  const handleSignOut = () => {
    if (window.confirm('Sign out of your player session?')) {
      localStorage.removeItem('itihasa_player_name_v3');
      localStorage.removeItem('itihasa_google_user');
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-xl rounded-3xl bg-stone-900 border border-amber-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-amber-500/20 flex items-center justify-between bg-stone-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-amber-100">
                Game Settings
              </h2>
              <p className="text-[11px] text-amber-200/60 font-sans">
                Customize audio, visuals, controls, and player account
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-amber-200 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-amber-500/20 bg-stone-950/30 px-3 pt-2 gap-1 overflow-x-auto">
          {[
            { id: 'audio', label: 'Audio', icon: <Volume2 className="w-3.5 h-3.5" /> },
            { id: 'gameplay', label: 'Gameplay', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'display', label: 'Display', icon: <Eye className="w-3.5 h-3.5" /> },
            { id: 'account', label: 'Account', icon: <User className="w-3.5 h-3.5" /> },
            { id: 'about', label: 'About', icon: <Info className="w-3.5 h-3.5" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-t-xl transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-stone-900 text-amber-300 border-t-2 border-amber-400'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-4">

          {/* TAB 1: AUDIO */}
          {activeTab === 'audio' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Music / BGM */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <Music className="w-4 h-4 text-amber-400" />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-stone-100 block">Indian Ambient BGM</span>
                      <span className="text-[10px] text-stone-400">Classical Veena & Flute Soundtrack</span>
                    </div>
                  </div>
                  <button
                    onClick={handleMusicToggle}
                    className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                      stats.enableMusic ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    {stats.enableMusic ? 'ON' : 'OFF'}
                  </button>
                </div>
                {stats.enableMusic && (
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] text-stone-500 font-mono">0%</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={stats.musicVolume}
                      onChange={handleMusicVolume}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <span className="text-[10px] text-stone-300 font-mono">{Math.round(stats.musicVolume * 100)}%</span>
                  </div>
                )}
              </div>

              {/* Sound Effects */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    {stats.enableSound ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-stone-100 block">Game Sound Effects</span>
                      <span className="text-[10px] text-stone-400">Praise, chime, correct/wrong feedback</span>
                    </div>
                  </div>
                  <button
                    onClick={handleSoundToggle}
                    className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                      stats.enableSound ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    {stats.enableSound ? 'ON' : 'OFF'}
                  </button>
                </div>
                {stats.enableSound && (
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] text-stone-500 font-mono">0%</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={stats.soundVolume}
                      onChange={handleSoundVolume}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <span className="text-[10px] text-stone-300 font-mono">{Math.round(stats.soundVolume * 100)}%</span>
                  </div>
                )}
              </div>

              {/* Music Category Theme Selector / Tester */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-xs sm:text-sm font-bold text-stone-100 block mb-1">Preview Category Music Theme</span>
                <span className="text-[10px] text-stone-400 block mb-2">Audition unique instrumental soundtracks per realm</span>
                <div className="flex gap-2">
                  <select
                    defaultValue={soundManager.getPreferences().activeCategory || 'ramayana'}
                    onChange={e => {
                      if (stats.enableMusic) soundManager.startCategoryMusic(e.target.value);
                    }}
                    className="flex-1 px-3 py-2 rounded-xl bg-stone-900 border border-amber-500/30 text-amber-100 text-xs focus:outline-none"
                  >
                    {ADVENTURE_THEMES.map(th => (
                      <option key={th.id} value={th.id}>
                        {th.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => soundManager.stopCategoryMusic(true)}
                    className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold"
                  >
                    Stop
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GAMEPLAY */}
          {activeTab === 'gameplay' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Cartoon Characters Toggle */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Smile className="w-4 h-4 text-amber-400" />
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-stone-100 block">Character Companions</span>
                    <span className="text-[10px] text-stone-400">Show cute Tom and Jerry beside question</span>
                  </div>
                </div>
                <button
                  onClick={() => onUpdateStats({ enableReactions: stats.enableReactions === false ? true : false })}
                  className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                    stats.enableReactions !== false ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                  }`}
                >
                  {stats.enableReactions !== false ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Show Explanations */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-stone-100 block">Historical Explanations</span>
                    <span className="text-[10px] text-stone-400">Show educational context after each answer</span>
                  </div>
                </div>
                <button
                  onClick={() => onUpdateStats({ showExplanations: stats.showExplanations === false ? true : false })}
                  className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                    stats.showExplanations !== false ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                  }`}
                >
                  {stats.showExplanations !== false ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Question Timer Option */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-xs sm:text-sm font-bold text-stone-100 block mb-1">Question Countdown Timer</span>
                <span className="text-[10px] text-stone-400 block mb-2">Time allowed per quiz question (default 25s)</span>
                <div className="grid grid-cols-4 gap-2">
                  {([0, 20, 25, 30] as const).map(sec => {
                    const current = stats.questionTimerSeconds ?? 25;
                    return (
                      <button
                        key={sec}
                        onClick={() => {
                          soundManager.playClick();
                          onUpdateStats({ questionTimerSeconds: sec });
                        }}
                        className={`py-2 rounded-xl text-xs font-bold border transition ${
                          current === sec
                            ? 'bg-amber-500 text-stone-950 border-amber-300'
                            : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-stone-200'
                        }`}
                      >
                        {sec === 0 ? 'Off' : `${sec}s`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D Graphics Quality */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-xs sm:text-sm font-bold text-stone-100 block mb-2">Graphics & Animation Mode</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['high', 'medium', 'low'] as const).map(q => (
                    <button
                      key={q}
                      onClick={() => onUpdateStats({ quality3D: q })}
                      className={`py-2 rounded-xl text-xs capitalize font-bold border transition ${
                        stats.quality3D === q
                          ? 'bg-amber-500 text-stone-950 border-amber-300'
                          : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-stone-200'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DISPLAY */}
          {activeTab === 'display' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Fullscreen Toggle */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {isFullscreen ? <Minimize2 className="w-4 h-4 text-amber-400" /> : <Maximize2 className="w-4 h-4 text-amber-400" />}
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-stone-100 block">Fullscreen Mode</span>
                    <span className="text-[10px] text-stone-400">Immersive edge-to-edge game experience</span>
                  </div>
                </div>
                <button
                  onClick={toggleFullscreen}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition"
                >
                  {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                </button>
              </div>

              {/* High Contrast */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Eye className="w-4 h-4 text-amber-400" />
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-stone-100 block">High Contrast Text</span>
                    <span className="text-[10px] text-stone-400">Enhance font readability against dark themes</span>
                  </div>
                </div>
                <button
                  onClick={() => onUpdateStats({ highContrast: !stats.highContrast })}
                  className={`text-xs px-3 py-1 rounded-full font-bold transition ${
                    stats.highContrast ? 'bg-amber-500 text-stone-950' : 'bg-stone-800 text-stone-400'
                  }`}
                >
                  {stats.highContrast ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: ACCOUNT */}
          {activeTab === 'account' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Player Name Change */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-xs sm:text-sm font-bold text-stone-100 block mb-2">Display Name</span>
                <form onSubmit={handleSaveName} className="flex gap-2">
                  <input
                    type="text"
                    value={editingName}
                    onChange={e => setEditingName(e.target.value)}
                    maxLength={30}
                    className="flex-1 px-3 py-2 rounded-xl bg-stone-900 border border-amber-500/30 text-amber-100 text-xs font-serif focus:outline-none focus:border-amber-400"
                    placeholder="Enter player name"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    {nameSaved ? <Check className="w-3.5 h-3.5" /> : null}
                    <span>{nameSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </form>
              </div>

              {/* Google Account Status */}
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {stats.avatar ? (
                    <img src={stats.avatar} alt="" className="w-9 h-9 rounded-full border border-amber-400" />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <span className="text-xs font-bold text-stone-100 block">{stats.playerName}</span>
                    <span className="text-[10px] text-stone-400">
                      {stats.email || 'Local Player Session'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleSignOut}
                  className="px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Switch / Sign Out</span>
                </button>
              </div>

              {/* Reset Game Progress Option */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    if (window.confirm('Reset your current game progress, scores, and world levels?')) {
                      onResetProgress();
                      onClose();
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-rose-950/40 text-stone-400 hover:text-rose-300 border border-stone-800 hover:border-rose-500/30 text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Reset Adventure Progress</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: ABOUT */}
          {activeTab === 'about' && (
            <div className="flex flex-col gap-3 animate-fadeIn text-xs text-stone-300 p-2">
              <div className="p-4 rounded-2xl bg-stone-950/70 border border-amber-500/20">
                <h3 className="font-serif font-black text-amber-200 text-base mb-1">ITIHASA QUEST</h3>
                <span className="text-[11px] font-mono text-amber-400 block mb-2">Version 2.5 — Epic Heritage Edition</span>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  A high-fidelity Indian Heritage, Wisdom, and History adventure game with 11 authentic epic themes,
                  multiplayer battles, Beginner Journey, persistent no-repeat question system, and cute companions.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-stone-950/40 border border-stone-800 text-[11px] flex justify-between">
                <span className="text-stone-500">Total Themes</span>
                <span className="font-bold text-amber-300">11 Complete Universes</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/40 border border-stone-800 text-[11px] flex justify-between">
                <span className="text-stone-500">Question Engine</span>
                <span className="font-bold text-emerald-400">Strict Persistent No-Repeat</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/40 border border-stone-800 text-[11px] flex justify-between">
                <span className="text-stone-500">Companions</span>
                <span className="font-bold text-amber-300">Cute Tom & Jerry Beside Question</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
