import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import { DedicatedBottomStage } from '../cartoon/CartoonCharacters';
import { CategoryThemeBackground } from './CategoryThemeBackground';
import { resolveCategoryTheme } from '../../data/categoryThemes';
import { soundManager } from '../../audio/soundManager';
import { questionHistoryService } from '../../services/questionHistoryService';
import { HelpCircle, ChevronRight, Award, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizGameProps {
  questions: Question[];
  worldName?: string;
  levelNumber?: number;
  onFinishQuiz: (results: {
    totalQuestions: number;
    correctCount: number;
    score: number;
    cheeseCollected: number;
    incorrectQuestions: Question[];
    stars: number;
  }) => void;
  onExit: () => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  questions,
  worldName = 'Grand Indian Quest',
  levelNumber,
  onFinishQuiz,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Stats & Streaks
  const [score, setScore] = useState<number>(0);
  const [cheeseCount, setCheeseCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState<number>(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState<number>(0);
  const [incorrectList, setIncorrectList] = useState<Question[]>([]);

  // Animation Engine States (Strictly inside the bottom dedicated area)
  // 'idle' | 'correct_cheese' | 'wrong_chase' | 'middle_celebrate' | 'three_wrong_sad'
  const [animationMode, setAnimationMode] = useState<
    'idle' | 'correct_cheese' | 'wrong_chase' | 'middle_celebrate' | 'three_wrong_sad'
  >('idle');

  // Slapstick Sub-phase for wrong answer: 'chasing' -> 'crying' -> 'recovering'
  const [wrongSubPhase, setWrongSubPhase] = useState<'chasing' | 'crying' | 'recovering'>('chasing');

  const currentQ = questions[currentIndex];
  const animationTimerRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    animationTimerRef.current.forEach(id => clearTimeout(id));
    animationTimerRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  useEffect(() => {
    if (currentQ) {
      questionHistoryService.markQuestionShown(currentQ);
    }
  }, [currentQ]);

  if (!currentQ) {
    return (
      <div className="text-center py-12 gold-card p-8 max-w-lg mx-auto mt-20">
        <h3 className="font-serif text-xl font-bold text-amber-300">No questions available for this selection.</h3>
        <button onClick={onExit} className="btn-royal-gold px-6 py-2 rounded-xl mt-4">
          Return to Menu
        </button>
      </div>
    );
  }

  // Automatic Theme & Illustration Resolver based on category & question text
  const { theme, matchedIllustration } = resolveCategoryTheme(
    currentQ.category,
    currentQ.subCategory,
    currentQ.question
  );

  // --- ANSWER SELECTION HANDLER ---
  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    clearAllTimers();
    setSelectedOption(option);
    setHasAnswered(true);
    soundManager.playClick();

    const correct = option.trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);
    questionHistoryService.recordAnswerAttempt(currentQ.id, correct, option);

    if (correct) {
      // ===== CORRECT ANSWER SCENARIO =====
      const pts = currentQ.points || 100;
      setScore(prev => prev + pts);
      setCheeseCount(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      const newStreak = consecutiveCorrect + 1;
      setConsecutiveCorrect(newStreak);
      setConsecutiveWrong(0);

      if (newStreak >= 2) {
        // Two or Three Consecutive Correct Answers: Both Celebrate in Center of Bottom Stage!
        setAnimationMode('middle_celebrate');
        soundManager.playStreakCelebration();
        setScore(prev => prev + 50);

        confetti({
          particleCount: 80,
          spread: 90,
          origin: { y: 0.8 },
          colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
        });

        const t1 = window.setTimeout(() => {
          setAnimationMode('idle');
        }, 3600);
        animationTimerRef.current.push(t1);

      } else {
        // Single Correct Answer: Jerry raises hands and celebrates with golden cheese in bottom area
        setAnimationMode('correct_cheese');
        soundManager.playCheeseEat();

        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.8, x: 0.2 },
          colors: ['#F59E0B', '#FBBF24', '#FDE68A']
        });

        const t1 = window.setTimeout(() => {
          setAnimationMode('idle');
        }, 3200);
        animationTimerRef.current.push(t1);
      }

    } else {
      // ===== WRONG ANSWER SCENARIOS =====
      setConsecutiveCorrect(0);
      const newWrongStreak = consecutiveWrong + 1;
      setConsecutiveWrong(newWrongStreak);
      setIncorrectList(prev => [...prev, currentQ]);

      if (newWrongStreak >= 3) {
        // Three Consecutive Wrong: Sad reaction & encouragement
        setAnimationMode('three_wrong_sad');
        setWrongSubPhase('crying');
        soundManager.playSlipWhistle();
      } else {
        // Single Wrong:
        // Phase 1: Tom chases Jerry horizontally inside bottom stage
        setAnimationMode('wrong_chase');
        setWrongSubPhase('chasing');
        soundManager.playSlipWhistle();

        // Phase 2: Tom sits down and cries with head lowered, Jerry reacts/laughs
        const t1 = window.setTimeout(() => {
          setWrongSubPhase('crying');
          soundManager.playMalletHit();
        }, 1500);

        // Phase 3: Return to idle
        const t2 = window.setTimeout(() => {
          setAnimationMode('idle');
          setWrongSubPhase('chasing');
        }, 4200);

        animationTimerRef.current.push(t1, t2);
      }
    }
  };

  const handleNextQuestion = () => {
    clearAllTimers();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
      setAnimationMode('idle');
      setWrongSubPhase('chasing');
      soundManager.playClick();
    } else {
      // Quiz Finished
      const totalQ = questions.length;
      const ratio = correctCount / totalQ;
      let stars = 1;
      if (ratio >= 0.8) stars = 3;
      else if (ratio >= 0.5) stars = 2;

      soundManager.playLevelComplete();
      onFinishQuiz({
        totalQuestions: totalQ,
        correctCount,
        score,
        cheeseCollected: cheeseCount,
        incorrectQuestions: incorrectList,
        stars
      });
    }
  };

  const handleRetryCurrent = () => {
    clearAllTimers();
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    setAnimationMode('idle');
    setConsecutiveWrong(0);
    setWrongSubPhase('chasing');
    soundManager.playClick();
  };

  return (
    <CategoryThemeBackground theme={theme} matchedIllustration={matchedIllustration}>
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-3 animate-fadeIn pb-4">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl gold-card">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-xs sm:text-sm font-bold text-amber-200">
                {worldName} {levelNumber ? `• Level ${levelNumber}` : ''}
              </h2>
              <div className="flex items-center gap-1.5 text-[11px] text-amber-100/60">
                <span>Q {currentIndex + 1} of {questions.length}</span>
                <span>•</span>
                <span className="text-amber-400 capitalize">{currentQ.difficulty}</span>
              </div>
            </div>
          </div>

          {/* Counters */}
          <div className="flex items-center gap-2 text-xs font-bold">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300">
              <span>🧀</span>
              <span>{cheeseCount}</span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-950/60 border border-orange-500/30 text-orange-300">
              <span>🔥</span>
              <span>{consecutiveCorrect}</span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>{score} pts</span>
            </div>

            <button
              onClick={onExit}
              className="text-xs text-amber-300/80 hover:text-amber-200 underline ml-1"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 rounded-full h-1.5 border border-amber-500/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* ========================================================================= */}
        {/* --- MAIN QUESTION CARD (Completely Stable, Clear & Readable) --- */}
        {/* ========================================================================= */}
        <div className="w-full gold-card p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl">
          {/* Question Text Box with Maximum Contrast & Readability */}
          <div className="question-parchment p-3.5 sm:p-4 mb-3">
            {currentQ.subCategory && (
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-semibold mb-1.5">
                {currentQ.subCategory}
              </span>
            )}
            <h3 className="text-sm sm:text-lg font-bold text-amber-50 leading-relaxed drop-shadow">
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
            <div className="mt-2 p-3 rounded-xl bg-black/60 border border-amber-500/30 animate-fadeIn">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✨ Correct Answer!
                    </span>
                  ) : (
                    <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                      💡 Knowledge Context
                    </span>
                  )}
                </div>
                <button
                  onClick={handleNextQuestion}
                  className="btn-royal-gold px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'Complete Quiz'}</span>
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

          {/* Three Consecutive Wrong Retry Option */}
          {animationMode === 'three_wrong_sad' && (
            <div className="mt-2 p-2.5 rounded-xl bg-orange-950/80 border border-amber-400 text-amber-100 flex items-center justify-between gap-2 animate-fadeIn">
              <span className="text-xs font-bold">🛡️ Don't give up! Every mistake helps you learn!</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRetryCurrent}
                  className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold"
                >
                  🔄 Retry
                </button>
                <button
                  onClick={() => setAnimationMode('idle')}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-200 text-xs"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Clue Toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-amber-500/20 text-xs mt-1">
            <button
              onClick={() => setShowHint(prev => !prev)}
              className="flex items-center gap-1 text-amber-300/80 hover:text-amber-200 text-[11px] transition"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
            </button>
            <span className="text-amber-300/50 font-serif text-[10px]">
              ITIHASA QUEST
            </span>
          </div>

          {showHint && currentQ.hint && (
            <div className="mt-1.5 p-2 rounded-lg bg-amber-950/60 border border-amber-500/30 text-xs text-amber-200 animate-fadeIn flex items-center gap-1.5">
              <span>💡</span>
              <span>{currentQ.hint}</span>
            </div>
          )}

          {/* ========================================================================= */}
          {/* --- EXACT CHARACTER POSITION: DEDICATED AREA STRICTLY BELOW OPTIONS --- */}
          {/* ========================================================================= */}
          <DedicatedBottomStage
            animationMode={animationMode}
            wrongSubPhase={wrongSubPhase}
            consecutiveStreak={consecutiveCorrect}
          />
        </div>
      </div>
    </CategoryThemeBackground>
  );
};
