import React, { useState, useEffect } from 'react';
import { Question, CartoonReactionType } from '../../types/game';
import { NaturalJerry, NaturalTom } from '../cartoon/CartoonCharacters';
import { soundManager } from '../../audio/soundManager';
import { HelpCircle, ChevronRight, RotateCcw, Award, Sparkles, BookOpen } from 'lucide-react';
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

  // Stats & Progress
  const [score, setScore] = useState<number>(0);
  const [cheeseCount, setCheeseCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState<number>(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState<number>(0);
  const [incorrectList, setIncorrectList] = useState<Question[]>([]);

  // Cartoon reaction state directly inside the question screen
  const [cartoonReaction, setCartoonReaction] = useState<CartoonReactionType>('idle');

  const currentQ = questions[currentIndex];

  useEffect(() => {
    // Reset reaction to idle after 4.5 seconds unless in persistent streak state
    if (cartoonReaction !== 'idle' && cartoonReaction !== 'streak_three_wrong') {
      const timer = setTimeout(() => {
        setCartoonReaction('idle');
      }, 4200);
      return () => clearTimeout(timer);
    }
  }, [cartoonReaction]);

  // Particle effects on celebrations
  useEffect(() => {
    if (cartoonReaction === 'correct_single') {
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.7, x: 0.2 }, // Originating near Jerry on the left!
        colors: ['#F59E0B', '#FBBF24', '#FDE68A', '#FEF08A']
      });
    } else if (cartoonReaction === 'streak_three_correct') {
      confetti({
        particleCount: 75,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
      });
    }
  }, [cartoonReaction]);

  if (!currentQ) {
    return (
      <div className="text-center py-12 gold-card p-8">
        <h3 className="font-serif text-xl font-bold text-amber-300">No questions available for this selection.</h3>
        <button onClick={onExit} className="btn-royal-gold px-6 py-2 rounded-xl mt-4">
          Return to Menu
        </button>
      </div>
    );
  }

  const handleSelectOption = (option: string) => {
    if (hasAnswered) return;
    setSelectedOption(option);
    setHasAnswered(true);
    soundManager.playClick();

    const correct = option.trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);

    if (correct) {
      // Correct Answer logic
      const pts = currentQ.points || 100;
      setScore(prev => prev + pts);
      setCheeseCount(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      const newStreak = consecutiveCorrect + 1;
      setConsecutiveCorrect(newStreak);
      setConsecutiveWrong(0);

      if (newStreak === 3) {
        // Rule C: Three consecutive correct answers
        setCartoonReaction('streak_three_correct');
        soundManager.playStreakCelebration();
        setScore(prev => prev + 50);
      } else {
        // Rule A: Single correct answer
        setCartoonReaction('correct_single');
        soundManager.playCorrectAnswer();
      }
    } else {
      // Wrong Answer logic
      setConsecutiveCorrect(0);
      const newWrongStreak = consecutiveWrong + 1;
      setConsecutiveWrong(newWrongStreak);
      setIncorrectList(prev => [...prev, currentQ]);

      if (newWrongStreak === 3) {
        // Rule D: Three consecutive wrong answers
        setCartoonReaction('streak_three_wrong');
        soundManager.playStreakEncouragement();
      } else {
        // Rule B: Single wrong answer
        setCartoonReaction('wrong_single');
        soundManager.playWrongAnswer();
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
      setCartoonReaction('idle');
      soundManager.playClick();
    } else {
      // Quiz Finished!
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
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    setCartoonReaction('idle');
    setConsecutiveWrong(0);
    soundManager.playClick();
  };

  // Derive pose for Jerry (Left) and Tom (Right) based on actual reaction
  let jerryPose: 'idle' | 'happy_dance' | 'chased_run' | 'duo_celebrate' | 'trapped' = 'idle';
  let tomPose: 'idle' | 'surprised' | 'chase_run' | 'duo_celebrate' | 'catch_trap' = 'idle';
  let showJerryCheese = false;

  if (cartoonReaction === 'correct_single') {
    jerryPose = 'happy_dance';
    tomPose = 'surprised';
    showJerryCheese = true;
  } else if (cartoonReaction === 'wrong_single') {
    jerryPose = 'chased_run';
    tomPose = 'chase_run';
  } else if (cartoonReaction === 'streak_three_correct') {
    jerryPose = 'duo_celebrate';
    tomPose = 'duo_celebrate';
    showJerryCheese = true;
  } else if (cartoonReaction === 'streak_three_wrong') {
    jerryPose = 'trapped';
    tomPose = 'catch_trap';
  }

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-4 animate-fadeIn pb-8">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 rounded-2xl gold-card">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-sm md:text-base font-bold text-amber-200">
              {worldName} {levelNumber ? `• Level ${levelNumber}` : ''}
            </h2>
            <div className="flex items-center gap-2 text-xs text-amber-100/60">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span>•</span>
              <span className="text-amber-400 capitalize">{currentQ.difficulty}</span>
            </div>
          </div>
        </div>

        {/* Live Counters */}
        <div className="flex items-center gap-3 text-xs md:text-sm font-bold">
          {/* Cheese Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300">
            <span>🧀</span>
            <span>{cheeseCount}</span>
          </div>

          {/* Streak Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-950/60 border border-orange-500/30 text-orange-300">
            <span>🔥</span>
            <span>{consecutiveCorrect}</span>
          </div>

          {/* Points Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300 font-mono">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>{score} pts</span>
          </div>

          {/* Exit Button */}
          <button
            onClick={onExit}
            className="text-xs text-amber-300/80 hover:text-amber-200 underline ml-2"
          >
            Exit
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-900 rounded-full h-2 border border-amber-500/20 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* --- INTEGRATED QUIZ QUESTION SCREEN WITH FLANKING CHARACTERS --- */}
      {/* NO separate animation box! Jerry is on the Left, Tom is on the Right, seamlessly integrated! */}
      <div className="relative w-full flex items-stretch gap-2 md:gap-4 lg:gap-6 mt-2">
        {/* LEFT FLANK: NATURAL JERRY (The Mouse) */}
        <div className="hidden md:flex flex-col items-center justify-end w-32 xl:w-44 shrink-0 pb-6 select-none">
          <div className="flex flex-col items-center">
            {cartoonReaction === 'correct_single' && (
              <span className="text-[11px] font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-500/40 mb-2 animate-bounce">
                "Hooray! +1 Cheese!"
              </span>
            )}
            {cartoonReaction === 'wrong_single' && (
              <span className="text-[11px] font-bold text-rose-300 bg-rose-950/80 px-2 py-0.5 rounded-full border border-rose-500/40 mb-2 animate-pulse">
                "Run, Jerry, Run!"
              </span>
            )}
            {cartoonReaction === 'streak_three_correct' && (
              <span className="text-[11px] font-bold text-yellow-300 bg-yellow-950/80 px-2 py-0.5 rounded-full border border-yellow-400 mb-2 animate-bounce">
                "Super Duo Dance!"
              </span>
            )}

            <NaturalJerry
              pose={jerryPose}
              size="lg"
              showCheese={showJerryCheese}
            />

            <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
              Jerry
            </span>
          </div>
        </div>

        {/* CENTER COLUMN: THE MAIN QUESTION CARD */}
        <div className="flex-1 gold-card p-5 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[460px]">
          {/* Subtle Category Watermark */}
          <div className="absolute top-3 right-4 text-xs font-serif text-amber-500/40 uppercase tracking-widest pointer-events-none">
            {currentQ.category.replace('_', ' ')}
          </div>

          {/* MOBILE ONLY: Inline Characters Header Banner */}
          <div className="flex md:hidden items-center justify-between px-2 pb-3 mb-2 border-b border-amber-500/20">
            <div className="flex items-center gap-2">
              <NaturalJerry pose={jerryPose} size="sm" showCheese={showJerryCheese} />
              <span className="text-xs font-bold text-amber-300 font-serif">Jerry</span>
            </div>
            <div className="text-[11px] text-amber-200/70 font-serif italic text-center">
              {cartoonReaction === 'correct_single' ? '✨ Splendid! Correct!' :
               cartoonReaction === 'wrong_single' ? '💨 Oops! Try Again!' :
               cartoonReaction === 'streak_three_correct' ? '🎉 Super Streak!' : 'Indian Knowledge Quest'}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-300 font-serif">Tom</span>
              <NaturalTom pose={tomPose} size="sm" />
            </div>
          </div>

          {/* SLAPSTICK CHASE OVERLAY ON WRONG ANSWER (Rule B) */}
          {cartoonReaction === 'wrong_single' && (
            <div className="w-full mb-4 py-2 px-4 rounded-xl bg-gradient-to-r from-rose-950/80 via-red-900/60 to-amber-950/80 border border-rose-500/40 animate-fadeIn flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-200 text-xs md:text-sm font-bold">
                <span className="text-lg">💨</span>
                <span>Oops! Try Again! Every Mistake Helps You Learn!</span>
              </div>
              <span className="text-xs text-amber-300/80 font-mono">Slapstick Cartoon Reaction</span>
            </div>
          )}

          {/* THREE CONSECUTIVE CORRECT STREAK BANNER (Rule C) */}
          {cartoonReaction === 'streak_three_correct' && (
            <div className="w-full mb-4 py-2.5 px-4 rounded-xl bg-gradient-to-r from-yellow-500/90 via-amber-400/90 to-yellow-600/90 text-stone-950 font-black text-xs md:text-sm shadow-xl flex items-center justify-between animate-bounce">
              <div className="flex items-center gap-2">
                <span className="text-lg">👑</span>
                <span>SUPER STREAK! 3 CONSECUTIVE CORRECT!</span>
              </div>
              <span className="bg-stone-950 text-yellow-300 px-2 py-0.5 rounded text-xs">
                +50 BONUS COINS!
              </span>
            </div>
          )}

          {/* THREE CONSECUTIVE WRONG ENCOURAGEMENT BANNER (Rule D) */}
          {cartoonReaction === 'streak_three_wrong' && (
            <div className="w-full mb-4 p-3 rounded-xl bg-gradient-to-r from-orange-950 via-amber-900 to-yellow-950 border border-amber-400 text-amber-100 flex flex-col md:flex-row items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-2 text-xs md:text-sm font-bold">
                <span className="text-xl">🛡️</span>
                <span>Don't Give Up! Every Mistake Helps You Learn!</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRetryCurrent}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition"
                >
                  🔄 Retry Question
                </button>
                <button
                  onClick={() => setCartoonReaction('idle')}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 text-xs transition"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Question Text */}
          <div className="mb-5">
            {currentQ.subCategory && (
              <span className="inline-block px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
                {currentQ.subCategory}
              </span>
            )}
            <h3 className="text-base md:text-xl font-bold text-amber-50 leading-relaxed">
              {currentQ.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
            {currentQ.options && currentQ.options.map((option, idx) => {
              const isThisSelected = selectedOption === option;
              const isThisCorrect = String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

              let btnStyle = "bg-slate-900/80 border-amber-500/20 text-amber-100 hover:border-amber-400 hover:bg-slate-800/90";

              if (hasAnswered) {
                if (isThisCorrect) {
                  btnStyle = "bg-emerald-900/85 border-emerald-400 text-emerald-100 shadow-[0_0_15px_#10B981]";
                } else if (isThisSelected && !isThisCorrect) {
                  btnStyle = "bg-rose-950/85 border-rose-500 text-rose-200 shadow-[0_0_15px_#EF4444]";
                } else {
                  btnStyle = "opacity-45 border-transparent bg-slate-900/40 text-slate-400";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(option)}
                  className={`flex items-center gap-3 p-3.5 md:p-4 rounded-xl border text-left font-medium transition-all duration-200 ${btnStyle}`}
                >
                  <span className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-bold text-xs text-amber-300 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-xs md:text-sm font-medium leading-snug">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Hint Section */}
          {currentQ.hint && !hasAnswered && (
            <div className="flex items-center justify-between text-xs text-amber-300/80 pt-2 border-t border-amber-500/10">
              <button
                onClick={() => setShowHint(!showHint)}
                className="inline-flex items-center gap-1.5 hover:text-amber-200"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue from Jerry?'}</span>
              </button>
              {showHint && (
                <span className="italic bg-amber-950/40 px-3 py-1 rounded border border-amber-500/20 text-amber-200">
                  💡 {currentQ.hint}
                </span>
              )}
            </div>
          )}

          {/* Explanation & Next Question Button */}
          {hasAnswered && (
            <div className="mt-4 pt-4 border-t border-amber-500/20 bg-slate-950/60 p-4 rounded-xl animate-fadeIn">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs md:text-sm mb-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Historical Explanation:</span>
              </div>
              <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed mb-3">
                {currentQ.explanation}
              </p>
              {currentQ.sourceReference && (
                <div className="text-[11px] text-amber-300/60 italic">
                  <span>Reference: </span>
                  <span>{currentQ.sourceReference}</span>
                </div>
              )}

              {/* Next Question Button */}
              <div className="flex justify-end mt-3">
                <button
                  onClick={handleNextQuestion}
                  className="btn-royal-gold px-6 py-2 rounded-xl flex items-center gap-2 text-xs md:text-sm shadow-lg font-bold"
                >
                  <span>{currentIndex + 1 === questions.length ? 'View Grand Results' : 'Next Question'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT FLANK: NATURAL TOM (The Cat) */}
        <div className="hidden md:flex flex-col items-center justify-end w-36 xl:w-48 shrink-0 pb-6 select-none">
          <div className="flex flex-col items-center">
            {cartoonReaction === 'correct_single' && (
              <span className="text-[11px] font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-500/40 mb-2 animate-bounce">
                "Wow! Spot on!"
              </span>
            )}
            {cartoonReaction === 'wrong_single' && (
              <span className="text-[11px] font-bold text-rose-300 bg-rose-950/80 px-2 py-0.5 rounded-full border border-rose-500/40 mb-2 animate-pulse">
                "Gotcha, Jerry!"
              </span>
            )}
            {cartoonReaction === 'streak_three_correct' && (
              <span className="text-[11px] font-bold text-yellow-300 bg-yellow-950/80 px-2 py-0.5 rounded-full border border-yellow-400 mb-2 animate-bounce">
                "High five, buddy!"
              </span>
            )}

            <NaturalTom
              pose={tomPose}
              size="lg"
            />

            <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
              Tom
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
