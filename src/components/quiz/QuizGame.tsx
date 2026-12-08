import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import { ExactJerryBeside, ExactTomBeside, EncouragingLearningReaction } from '../cartoon/CartoonCharacters';
import { CategoryThemeBackground } from './CategoryThemeBackground';
import { resolveCategoryTheme } from '../../data/categoryThemes';
import { soundManager } from '../../audio/soundManager';
import { questionHistoryService } from '../../services/questionHistoryService';
import { playerProgressService } from '../../services/playerProgressService';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import { HelpCircle, ChevronRight, Award, Sparkles, Star, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

const PRAISE_CORRECT = ['Excellent! ✨', 'Great Job! 🌟', 'Brilliant! 🎯', 'Wonderful! 👑', 'Superb! 💫'];
const PRAISE_WRONG = ['Good Try! 🌱', 'Keep Learning! 📖', 'Almost There! 💫', 'Valuable Effort! 🌿'];

interface QuizGameProps {
  questions: Question[];
  themeName?: string;
  themeId?: string;
  levelNumber?: number;
  onFinishQuiz: (results: {
    totalQuestions: number;
    correctCount: number;
    score: number;
    cheeseCollected: number;
    goldEarned: number;
    incorrectQuestions: Question[];
    stars: number;
  }) => void;
  onExit: () => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  questions,
  themeName = 'Grand Indian Quest',
  themeId,
  levelNumber = 1,
  onFinishQuiz,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Score & Streaks
  const [score, setScore] = useState<number>(0);
  const [cheeseCount, setCheeseCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState<number>(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState<number>(0);
  const [incorrectList, setIncorrectList] = useState<Question[]>([]);

  // Animation state: 'idle' | 'correct' | 'wrong_single' | 'three_wrong_react'
  const [animationState, setAnimationState] = useState<'idle' | 'correct' | 'wrong_single' | 'three_wrong_react'>('idle');

  const currentQ = questions[currentIndex];
  const timerRef = useRef<number[]>([]);

  const clearTimers = () => {
    timerRef.current.forEach(id => clearTimeout(id));
    timerRef.current = [];
  };

  useEffect(() => {
    if (themeId) {
      soundManager.startCategoryMusic(themeId);
    }
    return () => clearTimers();
  }, [themeId]);

  // Mark question as shown in permanent history
  useEffect(() => {
    if (currentQ) {
      questionHistoryService.markQuestionShown(currentQ);
    }
  }, [currentQ]);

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

  // --- OPTION SELECTION HANDLER ---
  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    clearTimers();
    setSelectedOption(option);
    setHasAnswered(true);
    soundManager.playAnswerSelect();

    const correct = option.trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);
    questionHistoryService.recordAnswerAttempt(currentQ.id, correct, option);

    if (correct) {
      // ===== CORRECT ANSWER =====
      const pts = currentQ.points || 100;
      setScore(prev => prev + pts);
      setCheeseCount(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      setConsecutiveCorrect(prev => prev + 1);
      setConsecutiveWrong(0);

      setAnimationState('correct');
      const soundTimer = window.setTimeout(() => {
        soundManager.playCorrectAnswer();
      }, 60);
      timerRef.current.push(soundTimer);

      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8, x: 0.25 },
        colors: ['#F59E0B', '#FBBF24', '#10B981', '#38BDF8']
      });

      const t1 = window.setTimeout(() => {
        setAnimationState('idle');
      }, 2400);
      timerRef.current.push(t1);

    } else {
      // ===== WRONG ANSWER =====
      setConsecutiveCorrect(0);
      const newWrongStreak = consecutiveWrong + 1;
      setConsecutiveWrong(newWrongStreak);
      setIncorrectList(prev => [...prev, currentQ]);

      const wrongTimer = window.setTimeout(() => {
        soundManager.playWrongAnswer();
      }, 60);
      timerRef.current.push(wrongTimer);

      if (newWrongStreak >= 3) {
        // Three Consecutive Wrong Answers -> Characters disappear completely, encouraging message appears
        setAnimationState('three_wrong_react');

        const t1 = window.setTimeout(() => {
          setAnimationState('idle');
          setConsecutiveWrong(0);
        }, 3500);
        timerRef.current.push(t1);

      } else {
        // Single wrong answer (subtle comic reaction without the fighting image)
        setAnimationState('wrong_single');

        const t1 = window.setTimeout(() => {
          setAnimationState('idle');
        }, 1800);
        timerRef.current.push(t1);
      }
    }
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
      // Level Finished (all questions completed)
      const totalQ = questions.length;
      const ratio = correctCount / totalQ;
      let stars = 1;
      if (ratio >= 0.8) stars = 3;
      else if (ratio >= 0.5) stars = 2;

      soundManager.playLevelComplete();

      // Record to master player progress service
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

      onFinishQuiz({
        totalQuestions: totalQ,
        correctCount,
        score,
        cheeseCollected: cheeseCount,
        goldEarned: progressResult.goldAwarded,
        incorrectQuestions: incorrectList,
        stars
      });
    }
  };

  return (
    <CategoryThemeBackground theme={theme} matchedIllustration={matchedIllustration} levelNumber={levelNumber}>
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-3 animate-fadeIn pb-6 pt-10 sm:pt-2 select-none">
        {/* --- TOP ADVENTURE STATUS BAR --- */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 pr-32 sm:pr-36 rounded-2xl gold-card shadow-xl backdrop-blur-md">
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
              <div className="flex items-center gap-2">
                <span className="font-serif text-xs sm:text-sm font-black text-gold-gradient">
                  {themeName}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[10px] font-mono font-bold text-amber-300">
                  Level {levelNumber}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-amber-200/70 font-mono">
                <span>Question {currentIndex + 1} / {questions.length}</span>
                <span>•</span>
                <span className="text-amber-400 capitalize">{currentQ.difficulty || 'Normal'}</span>
              </div>
            </div>
          </div>

          {/* Counters: Cheese & Score */}
          <div className="flex items-center gap-2 text-xs font-bold">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-950/70 border border-amber-500/30 text-amber-300 shadow">
              <span>🧀</span>
              <span>{cheeseCount}</span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-yellow-300 font-mono shadow">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>{score} pts</span>
            </div>
          </div>
        </div>

        {/* --- 10 QUESTIONS LEVEL PROGRESS BAR --- */}
        <div className="w-full bg-slate-950/80 rounded-full h-2 border border-amber-500/20 overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* ========================================================================= */}
        {/* --- MAIN QUESTION STAGE WITH CHARACTERS FLANKING BESIDE THE QUESTION --- */}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
              {currentQ.options && currentQ.options.map((option, idx) => {
                const isThisSelected = selectedOption === option;
                const isThisCorrect =
                  String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

                let btnStyle =
                  'bg-slate-900/90 border-amber-500/30 text-amber-100 hover:border-amber-400 hover:bg-slate-800/95';

                if (hasAnswered) {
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
                    disabled={hasAnswered}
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

            {/* Answer Explanation Box on Answer Selected */}
            {hasAnswered && (
              <div className="mt-2 p-3.5 rounded-xl bg-black/75 border border-amber-500/35 animate-fadeIn">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {isCorrect ? (
                      <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow">
                        {PRAISE_CORRECT[currentIndex % PRAISE_CORRECT.length]}
                      </span>
                    ) : (
                      <>
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/50">
                          {PRAISE_WRONG[currentIndex % PRAISE_WRONG.length]}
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

            {/* Clue Option */}
            <div className="flex items-center justify-between pt-2 border-t border-amber-500/20 text-xs mt-1">
              <button
                onClick={() => setShowHint(prev => !prev)}
                className="flex items-center gap-1 text-amber-300/80 hover:text-amber-200 text-[11px] transition"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
              </button>
              <span className="text-amber-300/50 font-serif text-[10px]">
                {themeName} • Level {levelNumber}
              </span>
            </div>

            {showHint && currentQ.hint && (
              <div className="mt-1.5 p-2 rounded-lg bg-amber-950/60 border border-amber-500/30 text-xs text-amber-200 animate-fadeIn flex items-center gap-1.5">
                <span>💡</span>
                <span>{currentQ.hint}</span>
              </div>
            )}

            {/* THREE CONSECUTIVE WRONG ANSWERS: Both characters disappear, encouraging message shown */}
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
