import React, { useEffect } from 'react';
import { MultiplayerRoom } from '../../server/multiplayerPlugin';
import { multiplayerClient } from '../../services/multiplayerClient';
import { StandardTopRightBackButton } from '../common/StandardTopRightBackButton';
import { soundManager } from '../../audio/soundManager';
import { Trophy, RotateCcw, Home, Sparkles, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MultiplayerResultsScreenProps {
  room: MultiplayerRoom;
  currentPlayerId: string;
  onRematchStarted: (room: MultiplayerRoom) => void;
  onReturnToMenu: () => void;
}

export const MultiplayerResultsScreen: React.FC<MultiplayerResultsScreenProps> = ({
  room,
  currentPlayerId,
  onRematchStarted,
  onReturnToMenu
}) => {
  const p1 = room.players[0];
  const p2 = room.players[1];

  const isDraw = room.isDraw || (p1 && p2 && p1.score === p2.score);
  const winner = !isDraw ? (p1.score > p2.score ? p1 : p2) : null;
  const isMeWinner = winner?.id === currentPlayerId;

  useEffect(() => {
    soundManager.playLevelComplete();
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#FFD700', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6']
    });
  }, []);

  const handleReplay = async () => {
    soundManager.playClick();
    const res = await multiplayerClient.replayMatch(room.id);
    if (res.success && res.room) {
      onRematchStarted(res.room);
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center py-6 px-4 select-none animate-fadeIn">
      {/* Standard Top-Right Back Button */}
      <StandardTopRightBackButton onBack={onReturnToMenu} />

      {/* Main Results Card */}
      <div className="w-full gold-card p-6 sm:p-8 rounded-2xl border-amber-500/50 shadow-2xl flex flex-col items-center text-center">
        {/* Crown / Trophy Icon */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-300 flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(245,158,11,0.6)] mb-3 animate-bounce">
          🏆
        </div>

        <span className="text-xs uppercase font-serif font-bold text-amber-400 tracking-widest mb-1">
          {room.themeName} Multiplayer Match Complete
        </span>

        {/* Winner Announcement */}
        <h1 className="font-serif text-3xl sm:text-4xl font-black text-gold-gradient tracking-wide mb-2">
          {isDraw ? 'It’s a Honorable Draw!' : `${winner?.name} Wins the Quest!`}
        </h1>

        <p className="text-xs text-amber-200/80 mb-6 font-serif italic">
          {isDraw
            ? 'Both scholars displayed equal mastery of ancient lore!'
            : isMeWinner
            ? 'Splendid victory! Your historical knowledge prevailed!'
            : 'A valiant effort! Every match deepens your wisdom!'}
        </p>

        {/* Comparative Scores Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          {/* Player 1 Card */}
          <div className={`p-4 rounded-xl border flex flex-col items-center ${
            winner?.id === p1?.id
              ? 'bg-amber-950/80 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
              : 'bg-stone-900/80 border-amber-500/20'
          }`}>
            <span className="text-xs text-amber-300 font-serif font-bold mb-1">{p1?.name}</span>
            <span className="text-3xl font-black font-mono text-amber-100">{p1?.score || 0}</span>
            <span className="text-[10px] text-amber-400/80 font-mono mt-1">{p1?.cheeseCount || 0} Cheeses 🧀</span>
            {winner?.id === p1?.id && (
              <span className="mt-2 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase border border-amber-400/40">
                Champion
              </span>
            )}
          </div>

          {/* Player 2 Card */}
          <div className={`p-4 rounded-xl border flex flex-col items-center ${
            winner?.id === p2?.id
              ? 'bg-amber-950/80 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
              : 'bg-stone-900/80 border-amber-500/20'
          }`}>
            <span className="text-xs text-blue-300 font-serif font-bold mb-1">{p2?.name}</span>
            <span className="text-3xl font-black font-mono text-amber-100">{p2?.score || 0}</span>
            <span className="text-[10px] text-blue-400/80 font-mono mt-1">{p2?.cheeseCount || 0} Cheeses 🧀</span>
            {winner?.id === p2?.id && (
              <span className="mt-2 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase border border-amber-400/40">
                Champion
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={handleReplay}
            className="flex-1 btn-royal-gold py-3.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Rematch (Fresh Questions)</span>
          </button>

          <button
            onClick={onReturnToMenu}
            className="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-200 text-xs font-serif font-bold flex items-center justify-center gap-2 shadow active:scale-95 transition"
          >
            <Home className="w-4 h-4" />
            <span>Main Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
