import React, { useState, useEffect, useRef } from 'react';
import { MultiplayerRoom } from '../../server/multiplayerPlugin';
import { multiplayerClient } from '../../services/multiplayerClient';
import { ExactJerryBeside, ExactTomBeside, ExactFightingReaction } from '../cartoon/CartoonCharacters';
import { StandardTopRightBackButton } from '../common/StandardTopRightBackButton';
import { soundManager } from '../../audio/soundManager';
import { Sparkles, Award, ChevronRight, CheckCircle, XCircle, Users, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MultiplayerMatchScreenProps {
  initialRoom: MultiplayerRoom;
  currentPlayerId: string;
  currentPlayerName: string;
  onMatchComplete: (room: MultiplayerRoom) => void;
  onExitMatch: () => void;
}

export const MultiplayerMatchScreen: React.FC<MultiplayerMatchScreenProps> = ({
  initialRoom,
  currentPlayerId,
  currentPlayerName,
  onMatchComplete,
  onExitMatch
}) => {
  const [room, setRoom] = useState<MultiplayerRoom>(initialRoom);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);

  const pollingRef = useRef<number | null>(null);

  // Poll room updates every 700ms for live synchronization
  useEffect(() => {
    pollingRef.current = window.setInterval(async () => {
      const res = await multiplayerClient.getRoom(room.id);
      if (res.success && res.room) {
        setRoom(res.room);
        if (res.room.status === 'completed') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          onMatchComplete(res.room);
        }
      }
    }, 700);

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [room.id]);

  const currentQ = room.questions[room.currentQuestionIndex];
  const p1 = room.players[0];
  const p2 = room.players[1];

  const isMyTurn = room.currentTurnPlayerId === currentPlayerId;
  const myPlayer = room.players.find(p => p.id === currentPlayerId);
  const otherPlayer = room.players.find(p => p.id !== currentPlayerId);

  const isReviewPhase = room.status === 'review';

  // Handle Option Select
  const handleSelectOption = async (option: string) => {
    if (!isMyTurn || isSubmitting || myPlayer?.answeredCurrent || isReviewPhase) return;

    setSelectedOption(option);
    setIsSubmitting(true);
    soundManager.playClick();

    const res = await multiplayerClient.submitAnswer(room.id, currentPlayerId, option);
    setIsSubmitting(false);

    if (res.success && res.room) {
      setRoom(res.room);
      const isCorrect = String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

      if (isCorrect) {
        soundManager.playCheeseEat();
        setConsecutiveWrong(0);
        confetti({
          particleCount: 30,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#F59E0B', '#10B981', '#38BDF8']
        });
      } else {
        soundManager.playSlipWhistle();
        setConsecutiveWrong(prev => prev + 1);
      }
    }
  };

  // Handle Advance to Next Question
  const handleNextQuestion = async () => {
    soundManager.playClick();
    setSelectedOption(null);
    const res = await multiplayerClient.advanceNextQuestion(room.id);
    if (res.success && res.room) {
      setRoom(res.room);
      if (res.room.status === 'completed') {
        if (pollingRef.current) clearInterval(pollingRef.current);
        onMatchComplete(res.room);
      }
    }
  };

  const handleLeave = async () => {
    if (pollingRef.current) clearInterval(pollingRef.current);
    await multiplayerClient.leaveRoom(room.id, currentPlayerId);
    onExitMatch();
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center py-4 px-3 sm:px-6 select-none animate-fadeIn">
      {/* Standard Top-Right Back Button with match exit confirmation */}
      <StandardTopRightBackButton
        onBack={handleLeave}
        confirmMessage="Exit active multiplayer match? This will forfeit the match for both players."
      />

      {/* --- TOP SCOREBOARD & TURN INDICATOR BAR --- */}
      <div className="w-full gold-card p-3 sm:p-4 rounded-2xl mb-4 backdrop-blur-md bg-stone-950/90 border-amber-500/40 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Theme & Question Counter */}
          <div className="flex items-center gap-2">
            <span className="text-xl">⚔️</span>
            <div>
              <span className="font-serif text-xs sm:text-sm font-black text-gold-gradient block">
                {room.themeName} Multiplayer
              </span>
              <span className="text-[10px] text-amber-300/80 font-mono">
                Question {room.currentQuestionIndex + 1} / {room.questions.length}
              </span>
            </div>
          </div>

          {/* Player 1 vs Player 2 Live Scores */}
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            {/* Player 1 Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition ${
              room.currentTurnPlayerId === p1?.id && !isReviewPhase
                ? 'bg-amber-500/25 border-amber-400 ring-2 ring-amber-400/30'
                : 'bg-stone-900/80 border-amber-500/20'
            }`}>
              <span className="font-serif font-bold text-amber-100">{p1?.name}</span>
              <span className="font-mono font-black text-amber-400">{p1?.score || 0} pts</span>
            </div>

            <span className="text-amber-500/60 font-bold text-xs">VS</span>

            {/* Player 2 Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition ${
              room.currentTurnPlayerId === p2?.id && !isReviewPhase
                ? 'bg-blue-500/25 border-blue-400 ring-2 ring-blue-400/30'
                : 'bg-stone-900/80 border-amber-500/20'
            }`}>
              <span className="font-serif font-bold text-blue-100">{p2?.name}</span>
              <span className="font-mono font-black text-blue-400">{p2?.score || 0} pts</span>
            </div>
          </div>
        </div>

        {/* Turn Status Banner */}
        <div className="mt-3 pt-2.5 border-t border-amber-500/20 flex items-center justify-between text-xs">
          {!isReviewPhase ? (
            <div className="flex items-center gap-2 font-serif font-bold">
              {isMyTurn ? (
                <span className="text-emerald-400 flex items-center gap-1.5 animate-pulse">
                  <span>🎯</span>
                  <span>Your Turn to Answer!</span>
                </span>
              ) : (
                <span className="text-amber-300/80 flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  <span>Waiting for {otherPlayer?.name}'s answer...</span>
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 font-serif font-bold text-yellow-300">
              <span>✨</span>
              <span>Round Complete! Reviewing Answers</span>
            </div>
          )}

          <span className="text-[10px] text-amber-400/70 font-mono">
            Room: {room.id}
          </span>
        </div>
      </div>

      {/* --- QUESTION AREA WITH FLANKING CHARACTERS --- */}
      <div className="w-full flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Flank: Jerry */}
        <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-16">
          <ExactJerryBeside pose={isReviewPhase && myPlayer?.isCorrect ? 'celebrate' : 'idle'} />
        </div>

        {/* Center: Main Question Card */}
        <div className="flex-1 gold-card p-4 sm:p-6 rounded-2xl border-amber-500/40 shadow-2xl flex flex-col justify-between">
          {/* Question Text Parchment */}
          <div className="question-parchment p-4 rounded-xl border border-amber-500/30 shadow-inner mb-3">
            {currentQ.subCategory && (
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                {currentQ.subCategory}
              </span>
            )}
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-amber-50 leading-relaxed">
              {currentQ.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
            {currentQ.options && currentQ.options.map((option, idx) => {
              const isSelectedByMe = (selectedOption || myPlayer?.selectedOption) === option;
              const isCorrectAnswer = String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

              let btnStyle = 'bg-slate-900/90 border-amber-500/30 text-amber-100 hover:border-amber-400 hover:bg-slate-800/95';

              if (isReviewPhase) {
                if (isCorrectAnswer) {
                  btnStyle = 'bg-emerald-900/90 border-emerald-400 text-emerald-100 shadow-[0_0_15px_#10B981]';
                } else if (isSelectedByMe && !isCorrectAnswer) {
                  btnStyle = 'bg-rose-950/90 border-rose-500 text-rose-200 shadow-[0_0_15px_#EF4444]';
                } else {
                  btnStyle = 'opacity-40 border-transparent bg-slate-900/40 text-slate-400';
                }
              } else if (myPlayer?.answeredCurrent && isSelectedByMe) {
                btnStyle = 'bg-amber-600/40 border-amber-400 text-amber-200';
              }

              return (
                <button
                  key={idx}
                  disabled={!isMyTurn || isSubmitting || myPlayer?.answeredCurrent || isReviewPhase}
                  onClick={() => handleSelectOption(option)}
                  className={`p-3 rounded-xl border text-left font-serif text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-between gap-2.5 shadow-md ${btnStyle} ${
                    !isMyTurn && !isReviewPhase ? 'opacity-60 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-[11px] font-mono font-bold text-amber-300 shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>
                  {isReviewPhase && isCorrectAnswer && (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {isReviewPhase && isSelectedByMe && !isCorrectAnswer && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* --- REVIEW PHASE: SHOW BOTH PLAYERS' RESULTS & CHOOSER PRIORITY --- */}
          {isReviewPhase && (
            <div className="mt-3 p-4 rounded-xl bg-black/70 border border-amber-500/30 animate-fadeIn flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                {/* Player 1 Outcome */}
                <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
                  p1.isCorrect ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                }`}>
                  <span className="font-bold">{p1.name}: {p1.selectedOption || 'No answer'}</span>
                  <span>{p1.isCorrect ? '✓ +100' : '✗ 0'}</span>
                </div>

                {/* Player 2 Outcome */}
                <div className={`p-2.5 rounded-lg border flex items-center justify-between ${
                  p2.isCorrect ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                }`}>
                  <span className="font-bold">{p2.name}: {p2.selectedOption || 'No answer'}</span>
                  <span>{p2.isCorrect ? '✓ +100' : '✗ 0'}</span>
                </div>
              </div>

              {/* Explanation */}
              <p className="text-xs text-amber-100/85 leading-relaxed font-sans">
                {currentQ.explanation}
              </p>

              {/* Next Question Priority Info & Advance Button */}
              <div className="flex items-center justify-between pt-2 border-t border-amber-500/20">
                <span className="text-[11px] font-serif text-amber-300 font-bold">
                  {room.nextChooserPlayerId === p1.id ? `${p1.name} earned priority!` : `${p2.name} earned priority!`}
                </span>

                <button
                  onClick={handleNextQuestion}
                  className="btn-royal-gold px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow"
                >
                  <span>{room.currentQuestionIndex + 1 < room.questions.length ? 'Next Question' : 'View Final Match Results'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* 3 Consecutive Wrong Reaction */}
          {consecutiveWrong >= 3 && !isReviewPhase && (
            <ExactFightingReaction />
          )}
        </div>

        {/* Right Flank: Tom */}
        <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-16">
          <ExactTomBeside pose={isReviewPhase && otherPlayer?.isCorrect ? 'celebrate' : 'idle'} />
        </div>
      </div>
    </div>
  );
};
