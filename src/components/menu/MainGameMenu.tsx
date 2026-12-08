import React from 'react';
import { soundManager } from '../../audio/soundManager';
import { Play, Users, UserPlus, Compass, Trophy, Settings, Sparkles, User } from 'lucide-react';

interface MainGameMenuProps {
  playerName: string;
  totalScore: number;
  onPlayAdventure: () => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
  onBeginnerJourney: () => void;
  onMyProgress: () => void;
  onOpenSettings: () => void;
}

export const MainGameMenu: React.FC<MainGameMenuProps> = ({
  playerName,
  totalScore,
  onPlayAdventure,
  onCreateRoom,
  onJoinRoom,
  onBeginnerJourney,
  onMyProgress,
  onOpenSettings
}) => {
  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center justify-center py-6 px-4 select-none animate-fadeIn">
      {/* --- SMALL ELEGANT PLAYER PROFILE HEADER --- */}
      <div className="w-full flex items-center justify-between mb-8 px-4 py-2.5 rounded-2xl bg-stone-900/80 border border-amber-500/30 backdrop-blur-md shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-yellow-500 flex items-center justify-center text-lg text-stone-950 shadow">
            👑
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold text-amber-400/80">Explorer</span>
            <span className="font-serif text-sm font-bold text-amber-100">{playerName}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>{totalScore} pts</span>
        </div>
      </div>

      {/* --- PROMINENT BRAND HEADER --- */}
      <div className="text-center mb-6">
        <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-widest text-gold-gradient drop-shadow-xl mb-1">
          ITIHASA
        </h1>
        <p className="text-xs text-amber-300/80 font-serif tracking-widest uppercase">
          Main Adventure Menu
        </p>
      </div>

      {/* --- 6 ADVENTURE-STYLE MAIN MENU BUTTONS --- */}
      <div className="w-full flex flex-col gap-3.5">
        {/* 1. PLAY ADVENTURE (Primary Hero Action) */}
        <button
          onClick={() => { soundManager.playClick(); onPlayAdventure(); }}
          className="w-full btn-royal-gold py-4 px-6 rounded-2xl text-base sm:text-lg font-black tracking-wider uppercase flex items-center justify-between shadow-[0_0_25px_rgba(245,158,11,0.5)] active:scale-98 transition group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-stone-950/20 flex items-center justify-center text-xl">
              🏹
            </div>
            <span>Play Adventure (11 Themes)</span>
          </div>
          <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition" />
        </button>

        {/* 2. CREATE ROOM (Multiplayer) */}
        <button
          onClick={() => { soundManager.playClick(); onCreateRoom(); }}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-950/90 via-stone-900 to-indigo-950/90 hover:from-purple-900/90 hover:to-indigo-900/90 border border-purple-500/40 text-amber-100 flex items-center justify-between shadow-lg active:scale-98 transition group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-xl">
              ⚔️
            </div>
            <div className="text-left">
              <span className="font-serif text-sm sm:text-base font-bold block text-purple-200 group-hover:text-amber-300 transition">
                Create Room (Multiplayer)
              </span>
              <span className="text-[11px] text-amber-200/60 block">
                Challenge a friend with shareable invite link
              </span>
            </div>
          </div>
          <Users className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition" />
        </button>

        {/* 3. JOIN ROOM (Multiplayer) */}
        <button
          onClick={() => { soundManager.playClick(); onJoinRoom(); }}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-blue-950/90 via-stone-900 to-cyan-950/90 hover:from-blue-900/90 hover:to-cyan-900/90 border border-blue-500/40 text-amber-100 flex items-center justify-between shadow-lg active:scale-98 transition group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-xl">
              🤝
            </div>
            <div className="text-left">
              <span className="font-serif text-sm sm:text-base font-bold block text-blue-200 group-hover:text-amber-300 transition">
                Join Room
              </span>
              <span className="text-[11px] text-amber-200/60 block">
                Enter room code to play with a friend
              </span>
            </div>
          </div>
          <UserPlus className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition" />
        </button>

        {/* 4. BEGINNER JOURNEY */}
        <button
          onClick={() => { soundManager.playClick(); onBeginnerJourney(); }}
          className="w-full p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-amber-500/30 text-amber-200 flex items-center justify-between shadow active:scale-98 transition group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg">
              🧭
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-sm font-bold text-amber-100 group-hover:text-amber-300 transition">
                Beginner Journey
              </span>
              <span className="text-[11px] text-amber-200/60 block">
                10 Questions Per Theme • 11 Themes Available
              </span>
            </div>
          </div>
          <Compass className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
        </button>

        {/* 5. MY PROGRESS / PROFILE */}
        <button
          onClick={() => { soundManager.playClick(); onMyProgress(); }}
          className="w-full p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-amber-500/30 text-amber-200 flex items-center justify-between shadow active:scale-98 transition group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg">
              🏆
            </div>
            <span className="font-serif text-sm font-bold text-amber-100 group-hover:text-amber-300 transition">
              My Progress & Trophy Room
            </span>
          </div>
          <Trophy className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
        </button>

        {/* 6. SETTINGS */}
        <button
          onClick={() => { soundManager.playClick(); onOpenSettings(); }}
          className="w-full p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-amber-500/30 text-amber-200 flex items-center justify-between shadow active:scale-98 transition group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg">
              ⚙️
            </div>
            <span className="font-serif text-sm font-bold text-amber-100 group-hover:text-amber-300 transition">
              Settings & Change Player
            </span>
          </div>
          <Settings className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
        </button>
      </div>
    </div>
  );
};
