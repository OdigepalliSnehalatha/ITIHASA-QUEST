import React, { useState, useEffect } from 'react';
import { Question } from '../../types/game';
import { loadCategoryQuestions } from '../../data/questions/bankLoader';
import { missionsAndRewardsService } from '../../services/missionsAndRewardsService';
import { getQuestionClue } from '../../utils/questionClue';
import { soundManager } from '../../audio/soundManager';
import { X, HelpCircle, Sparkles, Coins, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HiddenTreasureModalProps {
  treasureId: string;
  themeId: string;
  themeName: string;
  playerId: string;
  onClose: () => void;
  onTreasureClaimed: (goldAwarded: number) => void;
}

export const HiddenTreasureModal: React.FC<HiddenTreasureModalProps> = ({
  treasureId,
  themeId,
  themeName,
  playerId,
  onClose,
  onTreasureClaimed
}) => {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showClue, setShowClue] = useState(false);
  const [rewardStatus, setRewardStatus] = useState<string | null>(null);
  const alreadyCollected = missionsAndRewardsService.isTreasureCollected(treasureId);

  useEffect(() => {
    let mounted = true;
    loadCategoryQuestions(themeId).then(list => {
      if (!mounted || list.length === 0) return;
      // Pick a Hard or milestone question deterministically from treasureId hash
      const hash = treasureId.split('').reduce((a, c) => a + c.charCodeAt(0) * 13, 0);
      const hardPool = list.filter(q => String(q.difficulty).toLowerCase() === 'hard');
      const pool = hardPool.length > 0 ? hardPool : list;
      setQuestion(pool[hash % pool.length]);
    });
    return () => {
      mounted = false;
    };
  }, [themeId, treasureId]);

  const handleAnswer = async (opt: string) => {
    if (selected || !question || alreadyCollected) return;
    setSelected(opt);
    const correct = opt.trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);

    if (correct) {
      soundManager.playTreasureUnlock();
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#FACC15', '#F59E0B', '#10B981', '#FDE047']
      });
      const res = await missionsAndRewardsService.collectTreasure(treasureId, playerId, themeId, 120);
      if (res.success) {
        setRewardStatus(`+${res.goldAwarded} Gold Unlocked!`);
        onTreasureClaimed(res.goldAwarded);
      } else {
        setRewardStatus('Treasure chest already opened earlier.');
      }
    } else {
      soundManager.playWrongAnswer();
      setRewardStatus('Not quite! You can try this treasure challenge again anytime.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn select-none">
      <div className="relative w-full max-w-xl rounded-3xl bg-stone-950 border-2 border-yellow-400/50 p-6 shadow-[0_20px_60px_rgba(245,158,11,0.35)]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-200 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-4">
          <div className={`text-5xl mb-2 ${isCorrect ? 'animate-bounce' : ''}`}>
            {alreadyCollected || isCorrect ? '🏆' : '🧰'}
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-400/40 text-yellow-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hidden Treasure Challenge • {themeName}</span>
          </div>
        </div>

        {alreadyCollected && !isCorrect ? (
          <div className="text-center py-6">
            <p className="text-sm text-emerald-300 font-bold mb-2">You have already unlocked this Treasure Chest!</p>
            <p className="text-xs text-stone-400">Your bonus gold & Treasure Hunter progress are safely saved.</p>
          </div>
        ) : question ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-stone-900/90 border border-amber-500/30">
              <p className="text-sm sm:text-base font-bold text-amber-100 leading-relaxed">
                {question.question}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(question.options || []).map((opt, idx) => {
                const isSel = selected === opt;
                const isAns = opt.trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
                let cls = 'bg-stone-900 border-amber-500/30 text-amber-100 hover:border-amber-400';
                if (selected) {
                  if (isAns) cls = 'bg-emerald-900/80 border-emerald-400 text-emerald-100';
                  else if (isSel) cls = 'bg-rose-950/80 border-rose-500 text-rose-200';
                  else cls = 'opacity-40 border-stone-800 text-stone-500';
                }
                return (
                  <button
                    key={idx}
                    disabled={Boolean(selected)}
                    onClick={() => handleAnswer(opt)}
                    className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 ${cls}`}
                  >
                    <span>{opt}</span>
                    {selected && isAns && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    {selected && isSel && !isAns && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {!selected && (
              <div className="flex justify-between items-center">
                <button
                  onClick={() => {
                    setShowClue(p => !p);
                    if (!showClue) soundManager.playHintUsed();
                  }}
                  className="text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1.5 font-bold"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showClue ? 'Hide Clue' : 'Need a Clue?'}</span>
                </button>
                <span className="text-xs text-yellow-300 font-mono flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5" />
                  Reward: +120 Gold
                </span>
              </div>
            )}

            {showClue && !selected && (
              <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/40 text-xs text-amber-100">
                💡 {getQuestionClue(question)}
              </div>
            )}

            {rewardStatus && (
              <div className={`p-3 rounded-xl border text-xs font-bold text-center ${
                isCorrect ? 'bg-emerald-950/70 border-emerald-400 text-emerald-200' : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
              }`}>
                {rewardStatus}
                {question.explanation && (
                  <p className="font-normal text-amber-100/80 mt-1 text-[11px]">{question.explanation}</p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-amber-200">Opening treasure riddle...</div>
        )}
      </div>
    </div>
  );
};
