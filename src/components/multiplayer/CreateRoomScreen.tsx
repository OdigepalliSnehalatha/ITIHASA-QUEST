import React, { useState, useEffect, useRef } from 'react';
import { ADVENTURE_THEMES, AdventureThemeConfig } from '../../data/adventureThemes';
import { multiplayerClient } from '../../services/multiplayerClient';
import { MultiplayerRoom } from '../../server/multiplayerPlugin';
import { soundManager } from '../../audio/soundManager';
import { StandardTopRightBackButton } from '../common/StandardTopRightBackButton';
import { Copy, Check, Users, Play, Sparkles, Loader2, ArrowRight } from 'lucide-react';

interface CreateRoomScreenProps {
  playerName: string;
  playerId: string;
  onStartMatch: (room: MultiplayerRoom) => void;
  onBack: () => void;
}

export const CreateRoomScreen: React.FC<CreateRoomScreenProps> = ({
  playerName,
  playerId,
  onStartMatch,
  onBack
}) => {
  const [selectedTheme, setSelectedTheme] = useState<AdventureThemeConfig>(ADVENTURE_THEMES[0]);
  const [room, setRoom] = useState<MultiplayerRoom | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const pollingRef = useRef<number | null>(null);

  // Clean up polling on unmount
  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  // Poll room status while in waiting lobby
  const startPolling = (roomId: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);

    pollingRef.current = window.setInterval(async () => {
      const res = await multiplayerClient.getRoom(roomId);
      if (res.success && res.room) {
        setRoom(res.room);
        // If room is starting/playing, trigger match start
        if (res.room.status === 'playing') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          onStartMatch(res.room);
        }
      }
    }, 800);
  };

  const handleCreate = async () => {
    setIsCreating(true);
    setErrorMsg('');
    soundManager.playClick();

    const res = await multiplayerClient.createRoom(
      selectedTheme.id,
      selectedTheme.name,
      playerName,
      playerId
    );

    setIsCreating(false);
    if (res.success && res.room) {
      setRoom(res.room);
      startPolling(res.room.id);
    } else {
      setErrorMsg(res.message || 'Could not create room. Please try again.');
    }
  };

  const getInviteLink = () => {
    if (!room) return '';
    return `${window.location.origin}/?room=${room.id}`;
  };

  const handleCopyLink = () => {
    const link = getInviteLink();
    navigator.clipboard.writeText(link);
    setCopied(true);
    soundManager.playClick();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    if (!room) return;
    const link = getInviteLink();
    const message = `Join my ITIHASA QUEST multiplayer game! Let's play together.\n\nRoom ID: ${room.id}\n\nJoin here: ${link}`;
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
    soundManager.playClick();
  };

  const handleStartGame = async () => {
    if (!room) return;
    soundManager.playLevelUnlocked();
    const res = await multiplayerClient.startGame(room.id, playerId);
    if (res.success && res.room) {
      if (pollingRef.current) clearInterval(pollingRef.current);
      onStartMatch(res.room);
    }
  };

  const handleLeave = async () => {
    if (room) {
      await multiplayerClient.leaveRoom(room.id, playerId);
    }
    if (pollingRef.current) clearInterval(pollingRef.current);
    onBack();
  };

  const hasFriendJoined = room && room.players.length >= 2;

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center py-6 px-4 select-none animate-fadeIn">
      {/* Standard Top-Right Back Button */}
      <StandardTopRightBackButton
        onBack={handleLeave}
        confirmMessage={room ? 'Cancel this multiplayer room and return to menu?' : undefined}
      />

      {/* Screen Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 text-xs font-serif font-bold uppercase tracking-wider mb-2">
          <Users className="w-3.5 h-3.5" />
          <span>2-Player Multiplayer</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-black text-gold-gradient tracking-wide">
          CREATE ROOM
        </h1>
        <p className="text-xs text-amber-200/70 mt-1">
          Challenge a friend to a live turn-based quiz battle
        </p>
      </div>

      {!room ? (
        /* --- PHASE 1: SELECT THEME & CREATE --- */
        <div className="w-full gold-card p-6 rounded-2xl flex flex-col gap-5 border-amber-500/40 shadow-xl">
          <div>
            <label className="text-xs font-serif font-bold text-amber-300 uppercase tracking-wider block mb-2">
              Select Quiz Theme
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
              {ADVENTURE_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setSelectedTheme(theme)}
                  className={`p-3 rounded-xl border text-left font-serif text-xs transition flex items-center gap-2.5 ${
                    selectedTheme.id === theme.id
                      ? 'bg-amber-500/25 border-amber-400 text-amber-100 shadow-md ring-2 ring-amber-400/30'
                      : 'bg-stone-900/80 border-amber-500/20 text-amber-200/70 hover:bg-stone-800'
                  }`}
                >
                  <span className="text-xl">{theme.icon}</span>
                  <div className="flex flex-col">
                    <span className="font-bold text-amber-100">{theme.name}</span>
                    <span className="text-[10px] text-amber-300/60 font-mono">10 Questions Match</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-400 font-semibold text-center">{errorMsg}</p>
          )}

          <button
            onClick={handleCreate}
            disabled={isCreating}
            className="w-full btn-royal-gold py-3.5 rounded-xl text-sm font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
          >
            {isCreating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Room...</span>
              </>
            ) : (
              <>
                <span>Generate Room & Invite Link</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      ) : (
        /* --- PHASE 2: WAITING LOBBY WITH SHAREABLE LINK --- */
        <div className="w-full gold-card p-6 rounded-2xl flex flex-col gap-6 border-amber-500/40 shadow-xl">
          {/* Room ID Badge */}
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-stone-900/90 border border-amber-500/30">
            <span className="text-[10px] uppercase font-bold text-amber-400/80 tracking-wider">
              Room Code
            </span>
            <span className="font-mono text-3xl font-black text-amber-300 tracking-widest mt-1">
              {room.id}
            </span>
            <span className="text-xs text-amber-200/70 font-serif mt-1">
              Theme: <strong>{room.themeName}</strong>
            </span>
          </div>

          {/* Shareable Link Box */}
          <div>
            <label className="text-xs font-serif font-bold text-amber-300 uppercase tracking-wider block mb-1.5">
              Share Invite Link With Friend
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                readOnly
                value={getInviteLink()}
                className="flex-1 px-3 py-2.5 rounded-xl bg-stone-950 border border-amber-500/30 text-amber-200 text-xs font-mono select-all focus:outline-none truncate"
              />
              <button
                onClick={handleCopyLink}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold font-serif flex items-center justify-center gap-1.5 shadow transition active:scale-95 shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-950" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>

            {/* DIRECT WHATSAPP INVITE SHARE BUTTON */}
            <button
              onClick={handleShareWhatsApp}
              className="w-full mt-2 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-sans font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition"
            >
              {/* Official WhatsApp SVG Logo */}
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.159.57 4.184 1.564 5.938l-1.662 6.074 6.239-1.637c1.701.929 3.652 1.465 5.731 1.465 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12zm0 21.84c-1.895 0-3.665-.544-5.163-1.481l-.37-.232-3.834 1.006 1.024-3.738-.255-.407c-1.042-1.661-1.602-3.602-1.602-5.988 0-5.421 4.409-9.83 9.83-9.83 5.422 0 9.83 4.409 9.83 9.83-.001 5.421-4.41 9.83-9.83 9.83z" />
              </svg>
              <span>Share via WhatsApp</span>
            </button>
            <p className="text-[11px] text-amber-200/60 mt-1.5">
              Your friend can open this link on another device or tab to join instantly.
            </p>
          </div>

          {/* Players Status List */}
          <div>
            <label className="text-xs font-serif font-bold text-amber-300 uppercase tracking-wider block mb-2">
              Room Participants (2 Players)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Player 1 (Creator) */}
              <div className="p-3.5 rounded-xl bg-stone-900/90 border border-emerald-500/40 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-lg mb-1">
                  👑
                </div>
                <span className="font-serif text-xs font-bold text-amber-100">{playerName}</span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase mt-0.5">Creator (Ready)</span>
              </div>

              {/* Player 2 (Friend) */}
              <div className={`p-3.5 rounded-xl border flex flex-col items-center text-center transition ${
                hasFriendJoined
                  ? 'bg-stone-900/90 border-emerald-500/40'
                  : 'bg-stone-950/60 border-stone-800 border-dashed'
              }`}>
                {hasFriendJoined ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-lg mb-1">
                      ⚔️
                    </div>
                    <span className="font-serif text-xs font-bold text-amber-100">{room.players[1].name}</span>
                    <span className="text-[10px] text-blue-400 font-bold uppercase mt-0.5">Joined & Ready</span>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full py-2">
                    <Loader2 className="w-5 h-5 text-amber-400/50 animate-spin mb-1.5" />
                    <span className="text-[11px] text-amber-300/60 font-serif italic">
                      Waiting for friend...
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Start Game Action */}
          <button
            onClick={handleStartGame}
            disabled={!hasFriendJoined}
            className={`w-full py-4 rounded-xl text-sm font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition ${
              hasFriendJoined
                ? 'btn-royal-gold active:scale-95 cursor-pointer animate-pulse'
                : 'bg-stone-800 text-stone-500 cursor-not-allowed opacity-60'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{hasFriendJoined ? 'Start Multiplayer Match' : 'Waiting for 2nd Player to Join'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
