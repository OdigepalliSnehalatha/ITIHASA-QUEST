import React, { useState, useEffect } from 'react';
import { soundManager } from '../../audio/soundManager';
import { missionsAndRewardsService } from '../../services/missionsAndRewardsService';
import { economyAndStateService } from '../../services/economyAndStateService';
import { getAvatar3DById } from '../../data/avatars3dCatalog';
import { Play, Users, UserPlus, Compass, Trophy, Settings, Sparkles, Crown, Gem, Coins, ShoppingBag } from 'lucide-react';

interface MainGameMenuProps {
  playerName: string;
  totalScore: number;
  onPlayAdventure: () => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
  onBeginnerJourney: () => void;
  onMyProgress: () => void;
  onOpenProfileHub?: () => void;
  onOpenTreasureHunt?: () => void;
  onOpenAvatarCollection?: () => void;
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
  onOpenProfileHub,
  onOpenTreasureHunt,
  onOpenAvatarCollection,
  onOpenSettings
}) => {
  const rank = missionsAndRewardsService.getPlayerRank();
  const [acct, setAcct] = useState(() => economyAndStateService.getAccount());
  useEffect(() => economyAndStateService.subscribe(() => setAcct(economyAndStateService.getAccount())), []);

  const activeAvatar = getAvatar3DById(acct.avatars?.selectedAvatarId);
  const unclaimedChests = (acct.treasure?.chests || []).filter((c) => !c.claimed).length;

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center justify-center py-6 pb-24 px-4 select-none animate-fadeIn">
      {/* --- SMALL ELEGANT PLAYER PROFILE HEADER --- */}
      <div
        onClick={() => {
          if (onOpenProfileHub) {
            soundManager.playClick();
            onOpenProfileHub();
          }
        }}
        className="w-full flex items-center justify-between mb-8 px-4 py-2.5 rounded-2xl bg-stone-900/80 border border-amber-500/30 backdrop-blur-md shadow-lg cursor-pointer hover:border-amber-400 transition"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-yellow-500 flex items-center justify-center text-lg text-stone-950 shadow">
            {activeAvatar.icon}
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-bold text-amber-400/80">
              {rank.icon} {rank.rank} • {activeAvatar.name}
            </span>
            <span className="font-serif text-sm font-bold text-amber-100">{playerName}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-950/80 border border-yellow-500/35 text-yellow-300 font-mono text-xs font-bold">
            <Coins className="w-3 h-3 text-yellow-400" />
            <span>{acct.wallet.coins}</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-stone-950/80 border border-cyan-500/35 text-cyan-300 font-mono text-xs font-bold">
            <Gem className="w-3 h-3 text-cyan-400" />
            <span>{acct.wallet.diamonds}</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
            <Sparkles className="w-3 h-3 text-yellow-400" />
            <span>{totalScore}</span>
          </div>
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

        {/* TREASURE HUNT & WALLET */}
        {onOpenTreasureHunt && (
          <button
            onClick={() => { soundManager.playClick(); onOpenTreasureHunt(); }}
            className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-cyan-950/85 via-stone-900 to-amber-950/85 hover:from-cyan-900/90 hover:to-amber-900/90 border border-cyan-400/45 text-amber-100 flex items-center justify-between shadow-lg active:scale-98 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-lg">
                💎
              </div>
              <div className="text-left">
                <span className="font-serif text-sm font-bold text-cyan-200 group-hover:text-amber-300 transition block">
                  Treasure Hunt & Wallet
                </span>
                <span className="text-[11px] text-amber-200/70 block">
                  {unclaimedChests > 0
                    ? `${unclaimedChests} Treasure Chest${unclaimedChests === 1 ? '' : 's'} Ready to Open!`
                    : 'Chests, Relics, Missions & Coin/Diamond Ledger'}
                </span>
              </div>
            </div>
            <Gem className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition" />
          </button>
        )}

        {/* 3D AVATAR COLLECTION (15 UNIQUE HEROES) */}
        {onOpenAvatarCollection && (
          <button
            onClick={() => { soundManager.playClick(); onOpenAvatarCollection(); }}
            className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/85 via-stone-900 to-rose-950/80 hover:from-amber-900/90 hover:to-rose-900/80 border border-amber-400/45 text-amber-100 flex items-center justify-between shadow-lg active:scale-98 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-lg">
                {activeAvatar.icon}
              </div>
              <div className="text-left">
                <span className="font-serif text-sm font-bold text-amber-200 group-hover:text-yellow-300 transition block">
                  3D Avatar Collection (15 Heroes)
                </span>
                <span className="text-[11px] text-amber-200/70 block">
                  Active: {activeAvatar.name} • Unlock with Coins & Diamonds
                </span>
              </div>
            </div>
            <ShoppingBag className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
          </button>
        )}

        {/* PROFILE, DAILY MISSIONS & RANKS */}
        {onOpenProfileHub && (
          <button
            onClick={() => { soundManager.playClick(); onOpenProfileHub(); }}
            className="w-full p-3.5 rounded-2xl bg-slate-900/85 hover:bg-slate-800 border border-amber-500/35 text-amber-100 flex items-center justify-between shadow active:scale-98 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center text-lg">
                👑
              </div>
              <div className="text-left">
                <span className="font-serif text-sm font-bold text-amber-200 group-hover:text-amber-300 transition block">
                  Profile, Ranks & Leaderboard
                </span>
                <span className="text-[11px] text-amber-200/60 block">
                  Daily rewards, achievement badges & rankings
                </span>
              </div>
            </div>
            <Crown className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition" />
          </button>
        )}

        {/* 6. MY PROGRESS / ANALYTICS */}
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
