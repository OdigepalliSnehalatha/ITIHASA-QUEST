import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import { ExactJerryBeside, ExactTomBeside, EncouragingLearningReaction } from '../cartoon/CartoonCharacters';
import { CategoryThemeBackground } from './CategoryThemeBackground';
import { resolveCategoryTheme } from '../../data/categoryThemes';
import { soundManager } from '../../audio/soundManager';
import { questionHistoryService } from '../../services/questionHistoryService';
import { playerProgressService } from '../../services/playerProgressService';
import { missionsAndRewardsService } from '../../services/missionsAndRewardsService';
import { getQuestionClue } from '../../utils/questionClue';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import {
  HelpCircle,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Clock,
  Flame,
  Scissors,
  SkipForward,
  Coins,
  Skull
} from 'lucide-react';
import confetti from 'canvas-confetti';

const PRAISE_CORRECT = ['Excellent! ✨', 'Great Job! 🌟', 'Brilliant! 🎯', 'Wonderful! 👑', 'Superb! 💫'];
const PRAISE_WRONG = ['Good Try! 🌱', 'Keep Learning! 📖', 'Almost There! 💫', 'Valuable Effort! 🌿'];

interface QuizGameProps {
  questions: Question[];
  themeName?: string;
  themeId?: string;
  levelNumber?: number;
  playerId?: string;
  questionTimerSeconds?: 0 | 20 | 25 | 30;
  isBossChallenge?: boolean;
  paused?: boolean;
  onFinishQuiz: (results: {
    totalQuestions: number;
    correctCount: number;
    score: number;
    cheeseCollected: number;
    goldEarned: number;
    incorrectQuestions: Question[];
    stars: number;
    maxCombo: number;
    isBossCleared: boolean;
  }) => void;
  onExit: () => void;
}

export function getComboMultiplier(streak: number): number {
  if (streak >= 7) return 3.0;
  if (streak >= 5) return 2.5;
  if (streak >= 3) return 2.0;
  if (streak >= 2) return 1.5;
  return 1.0;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  questions,
  themeName = 'Grand Indian Quest',
  themeId,
  levelNumber = 1,
  playerId = 'player_local',
  questionTimerSeconds = 25,
  isBossChallenge = false,
  paused = false,
  onFinishQuiz,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [wasSkipped, setWasSkipped] = useState<boolean>(false);

  // Lifelines State
  const [showHint, setShowHint] = useState<boolean>(false);
  const [clueChargesLeft, setClueChargesLeft] = useState<number>(3);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);
  const [fiftyFiftyLeft, setFiftyFiftyLeft] = useState<number>(2);
  const [skipsLeft, setSkipsLeft] = useState<number>(2);
  const [goldBalance, setGoldBalance] = useState<number>(() => playerProgressService.getGoldBalance());
  const [lifelineFeedback, setLifelineFeedback] = useState<string | null>(null);

  // Timer State
  const [secondsLeft, setSecondsLeft] = useState<number>(questionTimerSeconds);

  // Score & Streaks
  const [score, setScore] = useState<number>(0);
  const [cheeseCount, setCheeseCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState<number>(0);
  const [incorrectList, setIncorrectList] = useState<Question[]>([]);
  const [lastPointsAwarded, setLastPointsAwarded] = useState<number>(0);

  // Animation state: 'idle' | 'correct' | 'wrong_single' | 'three_wrong_react'
  const [animationState, setAnimationState] = useState<'idle' | 'correct' | 'wrong_single' | 'three_wrong_react'>('idle');

  const currentQ = questions[currentIndex];
  const timerRef = useRef<number[]>([]);
  const submittedQuestionIdsRef = useRef<Set<string>>(new Set());

  const clearTimers = () => {
    timerRef.current.forEach(id => clearTimeout(id));
    timerRef.current = [];
  };

  useEffect(() => {
    if (themeId) {
      soundManager.startCategoryMusic(themeId);
    }
    if (isBossChallenge) {
      soundManager.playBossStart();
    }
    return () => clearTimers();
  }, [themeId, isBossChallenge]);

  // Mark question as shown in permanent history & reset per-question timer/lifeline view
  useEffect(() => {
    if (currentQ) {
      questionHistoryService.markQuestionShown(currentQ);
      setSecondsLeft(questionTimerSeconds);
      setEliminatedOptions([]);
      setShowHint(false);
      setTimedOut(false);
      setWasSkipped(false);
      setLifelineFeedback(null);
      setLastPointsAwarded(0);
    }
  }, [currentQ, questionTimerSeconds]);

  // Active Countdown Timer (pauses cleanly when Navigation/Settings overlay is open)
  useEffect(() => {
    if (!currentQ || questionTimerSeconds === 0 || hasAnswered || paused) return;

    const interval = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQ, questionTimerSeconds, hasAnswered, paused]);

  // Handle Time Expiration Safely (Prevents late or repeated submissions)
  useEffect(() => {
    if (!currentQ || questionTimerSeconds === 0 || hasAnswered || secondsLeft > 0) return;
    const qKey = `${currentIndex}_${currentQ.id}`;
    if (submittedQuestionIdsRef.current.has(qKey)) return;
    submittedQuestionIdsRef.current.add(qKey);

    setTimedOut(true);
    setHasAnswered(true);
    setIsCorrect(false);
    setConsecutiveCorrect(0);
    const newWrong = consecutiveWrong + 1;
    setConsecutiveWrong(newWrong);
    setIncorrectList(prev => [...prev, currentQ]);

    questionHistoryService.recordAnswerAttempt(currentQ.id, false, '__TIMEOUT__');
    missionsAndRewardsService.recordGameplayEvent({
      themeId: themeId || currentQ.category,
      questionsAnsweredDelta: 1,
      correctDelta: 0
    });
    soundManager.playWrongAnswer();

    if (newWrong >= 3) {
      setAnimationState('three_wrong_react');
    } else {
      setAnimationState('wrong_single');
    }
  }, [secondsLeft, currentQ, questionTimerSeconds, hasAnswered, currentIndex, consecutiveWrong, themeId]);

  if (!currentQ) {
    return (
      <div className="text-center py-12 gold-card p-8 max-w-lg mx-auto mt-20 select-none">
        <h3 className="font-serif text-xl font-bold text-amber-300">Level questions loaded successfully!</h3>
        <button onClick={onExit} className="btn-royal-gold px-6 py-2.5 rounded-xl mt-4 font-bold text-sm">
          Return to Level Map
        </button>
      </div>
    );
  }

  // Automatic Theme & Illustration Resolver based on category
  const { theme, matchedIllustration } = resolveCategoryTheme(
    themeId || currentQ.category,
    currentQ.subCategory,
    currentQ.question
  );

  // Active tailored clue for the current question
  const currentClueText = getQuestionClue(currentQ);
  const currentMultiplier = getComboMultiplier(consecutiveCorrect);

  // --- OPTION SELECTION HANDLER ---
  const handleSelectOption = (option: string) => {
    if (hasAnswered || eliminatedOptions.includes(option)) return;
    const qKey = `${currentIndex}_${currentQ.id}`;
    if (submittedQuestionIdsRef.current.has(qKey)) return;
    submittedQuestionIdsRef.current.add(qKey);

    clearTimers();
    setSelectedOption(option);
    setHasAnswered(true);
    soundManager.playAnswerSelect();

    const correct = option.trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);
    questionHistoryService.recordAnswerAttempt(currentQ.id, correct, option);

    if (correct) {
      const nextCombo = consecutiveCorrect + 1;
      const mult = getComboMultiplier(nextCombo);
      const basePts = currentQ.points || 100;
      const awarded = Math.round(basePts * mult);

      setScore(prev => prev + awarded);
      setLastPointsAwarded(awarded);
      setCheeseCount(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      setConsecutiveCorrect(nextCombo);
      setMaxCombo(prev => Math.max(prev, nextCombo));
      setConsecutiveWrong(0);

      missionsAndRewardsService.recordGameplayEvent({
        themeId: themeId || currentQ.category,
        questionsAnsweredDelta: 1,
        correctDelta: 1,
        comboStreak: nextCombo
      });

      setAnimationState('correct');
      const soundTimer = window.setTimeout(() => {
        if (nextCombo >= 3 && nextCombo % 3 === 0) {
          soundManager.playComboStreak(nextCombo);
        } else {
          soundManager.playCorrectAnswer();
        }
      }, 60);
      timerRef.current.push(soundTimer);

      confetti({
        particleCount: nextCombo >= 3 ? 55 : 30,
        spread: 65,
        origin: { y: 0.8, x: 0.25 },
        colors: ['#F59E0B', '#FBBF24', '#10B981', '#38BDF8']
      });

      const t1 = window.setTimeout(() => {
        setAnimationState('idle');
      }, 2200);
      timerRef.current.push(t1);
    } else {
      setConsecutiveCorrect(0);
      const newWrongStreak = consecutiveWrong + 1;
      setConsecutiveWrong(newWrongStreak);
      setIncorrectList(prev => [...prev, currentQ]);

      missionsAndRewardsService.recordGameplayEvent({
        themeId: themeId || currentQ.category,
        questionsAnsweredDelta: 1,
        correctDelta: 0
      });

      const wrongTimer = window.setTimeout(() => {
        soundManager.playWrongAnswer();
      }, 60);
      timerRef.current.push(wrongTimer);

      if (newWrongStreak >= 3) {
        setAnimationState('three_wrong_react');
        const t1 = window.setTimeout(() => {
          setAnimationState('idle');
          setConsecutiveWrong(0);
        }, 3200);
        timerRef.current.push(t1);
      } else {
        setAnimationState('wrong_single');
        const t1 = window.setTimeout(() => {
          setAnimationState('idle');
        }, 1600);
        timerRef.current.push(t1);
      }
    }
  };

  // --- LIFELINE 1: NEED CLUE ---
  const handleToggleClue = () => {
    if (showHint) {
      setShowHint(false);
      return;
    }
    if (clueChargesLeft <= 0 && !hasAnswered) {
      setLifelineFeedback('No free clues left in this level.');
      return;
    }
    if (!hasAnswered) {
      setClueChargesLeft(prev => Math.max(0, prev - 1));
    }
    setShowHint(true);
    setLifelineFeedback(null);
    soundManager.playHintUsed();
  };

  // --- LIFELINE 2: 50:50 ---
  const handleFiftyFifty = () => {
    if (hasAnswered || eliminatedOptions.length > 0 || !currentQ.options || currentQ.options.length < 3) return;
    if (fiftyFiftyLeft <= 0) {
      setLifelineFeedback('All 50:50 lifelines used for this level.');
      return;
    }
    const wrongOpts = currentQ.options.filter(
      o => o.trim().toLowerCase() !== String(currentQ.correctAnswer).trim().toLowerCase()
    );
    const toRemove = wrongOpts.slice(0, 2);
    if (toRemove.length > 0) {
      setEliminatedOptions(toRemove);
      setFiftyFiftyLeft(prev => prev - 1);
      setLifelineFeedback(null);
      soundManager.playHintUsed();
    }
  };

  // --- LIFELINE 3: SKIP QUESTION (25 Gold) ---
  const SKIP_COST_GOLD = 25;
  const handleSkipQuestion = () => {
    if (hasAnswered) return;
    if (skipsLeft <= 0) {
      setLifelineFeedback('Skip limit reached for this level.');
      return;
    }
    if (goldBalance < SKIP_COST_GOLD) {
      setLifelineFeedback(`Need ${SKIP_COST_GOLD} Gold to skip a question.`);
      return;
    }
    const qKey = `${currentIndex}_${currentQ.id}`;
    if (submittedQuestionIdsRef.current.has(qKey)) return;
    submittedQuestionIdsRef.current.add(qKey);

    const newBal = playerProgressService.addGold(-SKIP_COST_GOLD, `Skipped Question in ${themeName}`);
    setGoldBalance(newBal);
    setSkipsLeft(prev => prev - 1);
    setWasSkipped(true);
    setHasAnswered(true);
    setIsCorrect(false);
    setConsecutiveCorrect(0);
    setLifelineFeedback(null);
    soundManager.playClick();
  };

  const handleNextQuestion = () => {
    clearTimers();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
      setAnimationState('idle');
      soundManager.playClick();
    } else {
      const totalQ = questions.length;
      const ratio = correctCount / totalQ;
      let stars = 1;
      if (ratio >= 0.8) stars = 3;
      else if (ratio >= 0.5) stars = 2;

      const bossCleared = isBossChallenge && ratio >= 0.6;
      soundManager.playLevelComplete();

      const progressResult = playerProgressService.recordQuizCompletion({
        themeId: themeId || currentQ.category,
        themeName,
        levelNumber,
        score,
        correctCount,
        wrongCount: totalQ - correctCount,
        totalQuestions: totalQ,
        mode: 'adventure'
      });

      missionsAndRewardsService.recordGameplayEvent({
        themeId: themeId || currentQ.category,
        levelCompleted: true,
        accuracy: Math.round(ratio * 100),
        goldEarnedDelta: progressResult.goldAwarded,
        isBossCleared: bossCleared,
        levelNumber
      });
      missionsAndRewardsService.syncLeaderboard(playerId, playerProgressService.getOverallStats().levelTitle);

      onFinishQuiz({
        totalQuestions: totalQ,
        correctCount,
        score,
        cheeseCollected: cheeseCount,
        goldEarned: progressResult.goldAwarded,
        incorrectQuestions: incorrectList,
        stars,
        maxCombo,
        isBossCleared: bossCleared
      });
    }
  };

  const timerPct =
    questionTimerSeconds > 0 ? Math.max(0, Math.round((secondsLeft / questionTimerSeconds) * 100)) : 100;

  return (
    <CategoryThemeBackground theme={theme} matchedIllustration={matchedIllustration} levelNumber={levelNumber}>
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-3 animate-fadeIn pb-28 sm:pb-24 pt-14 sm:pt-3 select-none">
        {/* --- TOP ADVENTURE STATUS BAR --- */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 pr-40 sm:pr-44 rounded-2xl gold-card shadow-xl backdrop-blur-md">
          {/* Back & Level Indicator */}
          <div className="flex items-center gap-3">
            <button
              onClick={onExit}
              className="p-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition shadow"
              title="Return to Level Map"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-serif text-xs sm:text-sm font-black text-gold-gradient">
                  {themeName}
                </span>
                {isBossChallenge ? (
                  <span className="px-2 py-0.5 rounded-md bg-rose-500/25 border border-rose-400/60 text-[10px] font-mono font-bold text-rose-200 flex items-center gap-1">
                    <Skull className="w-3 h-3" />
                    <span>BOSS LEVEL {levelNumber}</span>
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[10px] font-mono font-bold text-amber-300">
                    Level {levelNumber}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-amber-200/70 font-mono">
                <span>Question {currentIndex + 1} / {questions.length}</span>
                <span>•</span>
                <span className="text-amber-400 capitalize">{currentQ.difficulty || 'Normal'}</span>
              </div>
            </div>
          </div>

          {/* Live Combo, Timer, Cheese & Score */}
          <div className="flex items-center gap-2 text-xs font-bold flex-wrap">
            {consecutiveCorrect >= 2 && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-950/80 border border-orange-400/50 text-orange-300 shadow animate-pulse">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>{currentMultiplier.toFixed(1)}x Combo</span>
              </div>
            )}

            {questionTimerSeconds > 0 && (
              <div
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border font-mono shadow ${
                  secondsLeft <= 6 && !hasAnswered
                    ? 'bg-rose-950/90 border-rose-400 text-rose-200 animate-pulse'
                    : 'bg-slate-900/90 border-sky-500/40 text-sky-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{secondsLeft}s</span>
              </div>
            )}

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-950/70 border border-amber-500/30 text-yellow-300 shadow">
              <Coins className="w-3.5 h-3.5 text-yellow-400" />
              <span>{goldBalance}</span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-yellow-300 font-mono shadow">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>{score} pts</span>
            </div>
          </div>
        </div>

        {/* --- PROGRESS & TIMER BARS --- */}
        <div className="flex flex-col gap-1">
          <div className="w-full bg-slate-950/80 rounded-full h-2 border border-amber-500/20 overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-300 rounded-full"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          {questionTimerSeconds > 0 && (
            <div className="w-full bg-slate-950/70 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 linear ${
                  secondsLeft <= 6 ? 'bg-rose-500' : 'bg-sky-400'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* --- MAIN QUESTION STAGE WITH CAT (LEFT) & MOUSE (RIGHT) --- */}
        {/* ========================================================================= */}
        <div className="w-full flex items-center justify-between gap-2 sm:gap-4">
          {/* LEFT FLANK: CUTE CAT BESIDE QUESTION (NO labels, vanishes on 3 wrong) */}
          <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-20">
            <ExactTomBeside
              pose={animationState === 'correct' ? 'celebrate' : animationState === 'wrong_single' ? 'wrong_react' : 'idle'}
              hidden={animationState === 'three_wrong_react'}
            />
          </div>

          {/* CENTER: CLEAN, READABLE QUESTION CARD */}
          <div className="flex-1 gold-card p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* Mobile characters in header if small screen (Cat Left, Mouse Right) */}
            <div className="flex sm:hidden items-center justify-between pb-2 mb-2 border-b border-amber-500/20">
              <ExactTomBeside
                pose={animationState === 'correct' ? 'celebrate' : animationState === 'wrong_single' ? 'wrong_react' : 'idle'}
                hidden={animationState === 'three_wrong_react'}
              />
              <span className="text-[10px] text-amber-300/70 font-mono">Level {levelNumber}</span>
              <ExactJerryBeside
                pose={animationState === 'correct' ? 'celebrate' : animationState === 'wrong_single' ? 'wrong_react' : 'idle'}
                hidden={animationState === 'three_wrong_react'}
              />
            </div>

            {/* Three Consecutive Correct Team Celebration Banner */}
            {animationState === 'correct' && consecutiveCorrect >= 3 && (
              <div className="mb-2 py-1.5 px-3 rounded-full bg-gradient-to-r from-amber-500/25 via-yellow-400/25 to-amber-500/25 border border-yellow-400/50 text-center text-xs font-bold text-yellow-200 animate-fadeIn">
                🎉 {consecutiveCorrect}x Streak! Team Celebration ({currentMultiplier.toFixed(1)}x Score Bonus)
              </div>
            )}

            {/* Question Text Box */}
            <div className="question-parchment p-4 mb-3 rounded-xl border border-amber-500/30 shadow-inner">
              {currentQ.subCategory && (
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  {currentQ.subCategory}
                </span>
              )}
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-amber-50 leading-relaxed drop-shadow">
                {currentQ.question}
              </h3>
            </div>

            {/* Answer Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
              {currentQ.options && currentQ.options.map((option, idx) => {
                const isEliminated = eliminatedOptions.includes(option);
                const isThisSelected = selectedOption === option;
                const isThisCorrect =
                  String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

                let btnStyle =
                  'bg-slate-900/90 border-amber-500/30 text-amber-100 hover:border-amber-400 hover:bg-slate-800/95';

                if (isEliminated && !hasAnswered) {
                  btnStyle = 'opacity-25 line-through border-stone-800 bg-stone-950/50 text-stone-500 cursor-not-allowed';
                } else if (hasAnswered) {
                  if (isThisCorrect) {
                    btnStyle = 'bg-emerald-900/90 border-emerald-400 text-emerald-100 shadow-[0_0_15px_#10B981]';
                  } else if (isThisSelected && !isThisCorrect) {
                    btnStyle = 'bg-rose-950/90 border-rose-500 text-rose-200 shadow-[0_0_15px_#EF4444]';
                  } else {
                    btnStyle = 'opacity-40 border-transparent bg-slate-900/40 text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasAnswered || isEliminated}
                    onClick={() => handleSelectOption(option)}
                    className={`p-3 rounded-xl border text-left font-serif text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center justify-between gap-2.5 shadow-md ${btnStyle}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-[11px] font-mono font-bold text-amber-300 shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>
                    {hasAnswered && isThisCorrect && (
                      <span className="text-emerald-400 font-bold text-sm">✓</span>
                    )}
                    {hasAnswered && isThisSelected && !isThisCorrect && (
                      <span className="text-rose-400 font-bold text-sm">✗</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Explanation Box on Answer Selected / Timeout / Skipped */}
            {hasAnswered && (
              <div className="mt-1 mb-2 p-3.5 rounded-xl bg-black/75 border border-amber-500/35 animate-fadeIn">
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex flex-wrap items-center gap-2">
                    {isCorrect ? (
                      <>
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow">
                          {PRAISE_CORRECT[currentIndex % PRAISE_CORRECT.length]}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-amber-300">
                          +{lastPointsAwarded} pts
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/50">
                          {timedOut ? "⏰ Time's Up!" : wasSkipped ? '⏭ Question Skipped' : PRAISE_WRONG[currentIndex % PRAISE_WRONG.length]}
                        </span>
                        <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                          Answer: {String(currentQ.correctAnswer)}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={handleNextQuestion}
                    className="btn-royal-gold px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md active:scale-95"
                  >
                    <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'Complete Level'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
                  {currentQ.explanation}
                </p>

                {currentQ.sourceReference && (
                  <div className="mt-1 text-[10px] text-amber-400/70 font-serif italic">
                    Source: {currentQ.sourceReference}
                  </div>
                )}
              </div>
            )}

            {/* Lifelines Toolbar: Need a Clue + 50:50 + Skip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-amber-500/20 text-xs mt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleToggleClue}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition ${
                    showHint
                      ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                      : 'bg-slate-900/80 border-amber-500/30 text-amber-300 hover:bg-slate-800'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Clue' : `Need a Clue? (${clueChargesLeft})`}</span>
                </button>

                <button
                  onClick={handleFiftyFifty}
                  disabled={hasAnswered || fiftyFiftyLeft <= 0 || eliminatedOptions.length > 0}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 disabled:opacity-40 border border-sky-500/30 text-sky-300 text-[11px] font-bold transition"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  <span>50:50 ({fiftyFiftyLeft})</span>
                </button>

                <button
                  onClick={handleSkipQuestion}
                  disabled={hasAnswered || skipsLeft <= 0}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 disabled:opacity-40 border border-purple-500/30 text-purple-300 text-[11px] font-bold transition"
                  title={`Skip question for ${SKIP_COST_GOLD} Gold`}
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Skip ({SKIP_COST_GOLD}🪙 • {skipsLeft})</span>
                </button>
              </div>

              <span className="text-amber-300/50 font-serif text-[10px]">
                {themeName} • Level {levelNumber}
              </span>
            </div>

            {lifelineFeedback && (
              <div className="mt-1.5 text-[11px] text-rose-300 font-medium animate-fadeIn">
                {lifelineFeedback}
              </div>
            )}

            {/* Workable Tailored Clue Display */}
            {showHint && (
              <div className="mt-2 p-3 rounded-xl bg-amber-950/75 border border-amber-400/50 text-xs text-amber-100 animate-fadeIn flex items-start gap-2 shadow-inner">
                <span className="text-base leading-none">💡</span>
                <span className="leading-relaxed">{currentClueText}</span>
              </div>
            )}

            {/* THREE CONSECUTIVE WRONG ANSWERS: Both characters vanish, encouraging message shown */}
            {animationState === 'three_wrong_react' && (
              <EncouragingLearningReaction />
            )}
          </div>

          {/* RIGHT FLANK: CUTE MOUSE BESIDE QUESTION (NO labels, vanishes on 3 wrong) */}
          <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-20">
            <ExactJerryBeside
              pose={animationState === 'correct' ? 'celebrate' : animationState === 'wrong_single' ? 'wrong_react' : 'idle'}
              hidden={animationState === 'three_wrong_react'}
            />
          </div>
        </div>
      </div>
      <BottomRightBackButton
        onClick={() => {
          soundManager.playBackReturn();
          onExit();
        }}
        label="Exit Quiz"
      />
    </CategoryThemeBackground>
  );
};
