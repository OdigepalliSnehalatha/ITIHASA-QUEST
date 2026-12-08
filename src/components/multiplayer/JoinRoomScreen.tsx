import React, { useState, useEffect, useRef } from 'react';
import { multiplayerClient } from '../../services/multiplayerClient';
import { MultiplayerRoom } from '../../server/multiplayerPlugin';
import { soundManager } from '../../audio/soundManager';
import { StandardTopRightBackButton } from '../common/StandardTopRightBackButton';
import { UserPlus, ArrowRight, Loader2, Users } from 'lucide-react';

interface JoinRoomScreenProps {
  initialRoomId?: string;
  playerName: string;
  playerId: string;
  onJoinedMatch: (room: MultiplayerRoom) => void;
  onBack: () => void;
}

export const JoinRoomScreen: React.FC<JoinRoomScreenProps> = ({
  initialRoomId = '',
  playerName,
  playerId,
  onJoinedMatch,
  onBack
}) => {
  const [roomIdInput, setRoomIdInput] = useState(initialRoomId.toUpperCase());
  const [nameInput, setNameInput] = useState(playerName);
  const [room, setRoom] = useState<MultiplayerRoom | null>(null);
  const [isJoining, setIsJoining] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const pollingRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  // Poll room status when in lobby waiting for creator to hit Start
  const startPolling = (roomId: string) => {
    if (pollingRef.current) clearInterval(pollingRef.current);

    pollingRef.current = window.setInterval(async () => {
      const res = await multiplayerClient.getRoom(roomId);
      if (res.success && res.room) {
        setRoom(res.room);
        if (res.room.status === 'playing') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          onJoinedMatch(res.room);
        }
      }
    }, 800);
  };

  const handleJoin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanRoomId = roomIdInput.trim().toUpperCase();
    const finalName = nameInput.trim() || 'Player 2';

    if (!cleanRoomId) {
      setErrorMsg('Please enter a room code.');
      return;
    }

    setIsJoining(true);
    setErrorMsg('');
    soundManager.playClick();

    const res = await multiplayerClient.joinRoom(cleanRoomId, finalName, playerId);
    setIsJoining(false);

    if (res.success && res.room) {
      setRoom(res.room);
      soundManager.playLevelUnlocked();
      startPolling(res.room.id);
    } else {
      setErrorMsg(res.message || 'Could not join room. Please check the code.');
    }
  };

  // If initialRoomId provided, try auto-joining
  useEffect(() => {
    if (initialRoomId && playerName) {
      handleJoin();
    }
  }, [initialRoomId]);

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center py-6 px-4 select-none animate-fadeIn">
      {/* Standard Top-Right Back Button */}
      <StandardTopRightBackButton onBack={onBack} />

      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/40 text-blue-300 text-xs font-serif font-bold uppercase tracking-wider mb-2">
          <UserPlus className="w-3.5 h-3.5" />
          <span>Join Existing Room</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-black text-gold-gradient tracking-wide">
          JOIN ROOM
        </h1>
        <p className="text-xs text-amber-200/70 mt-1">
          Enter invite code to join your friend's quiz battle
        </p>
      </div>

      {!room ? (
        /* Form: Enter Room Code & Display Name */
        <form onSubmit={handleJoin} className="w-full gold-card p-6 rounded-2xl flex flex-col gap-4 border-amber-500/40 shadow-xl">
          <div>
            <label className="text-xs font-serif font-bold text-amber-300 uppercase tracking-wider block mb-1.5">
              Room Code
            </label>
            <input
              type="text"
              maxLength={15}
              value={roomIdInput}
              onChange={(e) => {
                setRoomIdInput(e.target.value.toUpperCase());
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="e.g. QUEST-7842"
              className="w-full px-4 py-3 rounded-xl bg-stone-900 border border-amber-500/40 text-amber-100 font-mono text-center text-lg font-bold tracking-widest placeholder:text-stone-600 focus:outline-none focus:border-amber-400"
              autoFocus
            />
          </div>

          <div>
            <label className="text-xs font-serif font-bold text-amber-300 uppercase tracking-wider block mb-1.5">
              Your Display Name
            </label>
            <input
              type="text"
              maxLength={25}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-amber-500/40 text-amber-100 text-center font-serif text-sm font-bold placeholder:text-stone-600 focus:outline-none focus:border-amber-400"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-400 font-semibold text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={isJoining}
            className="w-full btn-royal-gold py-3.5 rounded-xl text-sm font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
          >
            {isJoining ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Joining Room...</span>
              </>
            ) : (
              <>
                <span>Join Quiz Match</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Joined Lobby: Waiting for Host to hit Start */
        <div className="w-full gold-card p-6 rounded-2xl flex flex-col gap-5 border-amber-500/40 shadow-xl text-center">
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold text-amber-400/80">Room Connected</span>
            <span className="font-mono text-2xl font-black text-amber-300 tracking-wider mt-1">{room.id}</span>
            <span className="text-xs text-amber-200/70 font-serif mt-0.5">Theme: <strong>{room.themeName}</strong></span>
          </div>

          {/* Players in Room */}
          <div className="grid grid-cols-2 gap-3 my-2">
            <div className="p-3 rounded-xl bg-stone-900/90 border border-amber-500/30">
              <span className="text-[10px] text-amber-400 font-bold block uppercase">Player 1 (Host)</span>
              <span className="font-serif text-xs font-bold text-amber-100 block mt-1">{room.players[0]?.name}</span>
            </div>

            <div className="p-3 rounded-xl bg-stone-900/90 border border-emerald-500/40">
              <span className="text-[10px] text-emerald-400 font-bold block uppercase">You (Player 2)</span>
              <span className="font-serif text-xs font-bold text-amber-100 block mt-1">{nameInput}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 flex flex-col items-center gap-2">
            <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
            <p className="text-xs text-purple-200 font-serif font-bold">
              Ready! Waiting for host ({room.players[0]?.name}) to start the match...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
