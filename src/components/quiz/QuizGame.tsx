import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import { Realistic3DJerry, Realistic3DTom, FightingTomAndJerry } from '../cartoon/CartoonCharacters';
import { CategoryThemeBackground } from './CategoryThemeBackground';
import { resolveCategoryTheme } from '../../data/categoryThemes';
import { soundManager } from '../../audio/soundManager';
import { HelpCircle, ChevronRight, Award, Sparkles, BookOpen } from 'lucide-react';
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

  // Animation Engine States
  // 'idle' | 'correct_cheese' | 'wrong_chase_and_cry' | 'middle_celebrate' | 'three_wrong_catch'
  const [animationMode, setAnimationMode] = useState<'idle' | 'correct_cheese' | 'wrong_chase_and_cry' | 'middle_celebrate' | 'three_wrong_catch'>('idle');

  // Slapstick Sub-phases for wrong answer chase
  // 'fighting_dash' -> 'tom_crying' -> 'reset'
  const [wrongPhase, setWrongPhase] = useState<'fighting_dash' | 'tom_crying' | 'reset'>('fighting_dash');

  // Horizontal translation coordinates for running across the screen (%)
  const [chaseX, setChaseX] = useState<number>(-20);

  const currentQ = questions[currentIndex];
  const animationTimerRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    animationTimerRef.current.forEach(id => clearTimeout(id));
    animationTimerRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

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

  // Resolve Category Theme and topic-specific illustrations for the current question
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

    if (correct) {
      // ===== CORRECT ANSWER SCENARIO =====
      const pts = currentQ.points || 100;
      setScore(prev => prev + pts);
      setCheeseCount(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      const newStreak = consecutiveCorrect + 1;
      setConsecutiveCorrect(newStreak);
      setConsecutiveWrong(0);

      // Rule: Two or three consecutive correct answers -> Both move to the centre BELOW the question
      if (newStreak >= 2) {
        setAnimationMode('middle_celebrate');
        soundManager.playStreakCelebration();
        setScore(prev => prev + 50);

        // Confetti shower
        confetti({
          particleCount: 90,
          spread: 100,
          origin: { y: 0.7 },
          colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
        });

        // Return to side flanks after celebration
        const t1 = window.setTimeout(() => {
          setAnimationMode('idle');
        }, 4000);
        animationTimerRef.current.push(t1);

      } else {
        // Single Correct Answer: Jerry celebrates and eats cheese, Tom reacts
        setAnimationMode('correct_cheese');
        soundManager.playCheeseEat();

        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.7, x: 0.18 },
          colors: ['#F59E0B', '#FBBF24', '#FDE68A', '#FEF08A']
        });

        const t1 = window.setTimeout(() => {
          setAnimationMode('idle');
        }, 3600);
        animationTimerRef.current.push(t1);
      }

    } else {
      // ===== WRONG ANSWER SCENARIOS =====
      setConsecutiveCorrect(0);
      const newWrongStreak = consecutiveWrong + 1;
      setConsecutiveWrong(newWrongStreak);
      setIncorrectList(prev => [...prev, currentQ]);

      if (newWrongStreak >= 3) {
        // Three Consecutive Wrong Answers: Slapstick catch and encouragement
        setAnimationMode('three_wrong_catch');
        setWrongPhase('tom_crying');
        soundManager.playSlipWhistle();

        const t1 = window.setTimeout(() => {
          soundManager.playMalletHit();
        }, 800);

        animationTimerRef.current.push(t1);

      } else {
        // Single Wrong Answer:
        // 1. Jerry runs and Tom chases with the fighting image across the screen!
        // 2. Then Tom sits down and cries while Jerry jumps happily!
        setAnimationMode('wrong_chase_and_cry');
        setWrongPhase('fighting_dash');
        setChaseX(-15);
        soundManager.playSlipWhistle();

        // Step 1: Dash across the screen
        const t1 = window.setTimeout(() => {
          setChaseX(75);
          soundManager.playMalletHit();
        }, 300);

        // Step 2: Tom sits down and cries while Jerry jumps happily
        const t2 = window.setTimeout(() => {
          setWrongPhase('tom_crying');
        }, 1600);

        // Step 3: Smooth reset to normal positions
        const t3 = window.setTimeout(() => {
          setAnimationMode('idle');
          setWrongPhase('fighting_dash');
          setChaseX(-15);
        }, 4500);

        animationTimerRef.current.push(t1, t2, t3);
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
      setWrongPhase('fighting_dash');
      setChaseX(-15);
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
    clearAllTimers();
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    setAnimationMode('idle');
    setConsecutiveWrong(0);
    setWrongPhase('fighting_dash');
    setChaseX(-15);
    soundManager.playClick();
  };

  // Determine Character Poses based on actual animation state
  let jerryPose: 'idle' | 'eating_cheese' | 'running' | 'squashed' | 'celebrate' = 'idle';
  let tomPose: 'idle' | 'crying' | 'surprised' | 'chasing' | 'celebrate' = 'idle';

  if (animationMode === 'correct_cheese') {
    jerryPose = 'eating_cheese';
    tomPose = 'surprised';
  } else if (animationMode === 'wrong_chase_and_cry') {
    if (wrongPhase === 'fighting_dash') {
      jerryPose = 'running';
      tomPose = 'chasing';
    } else {
      jerryPose = 'celebrate'; // Jerry jumps happily
      tomPose = 'crying';    // Tom sits down and cries
    }
  } else if (animationMode === 'three_wrong_catch') {
    jerryPose = 'squashed';
    tomPose = 'crying';
  } else if (animationMode === 'middle_celebrate') {
    jerryPose = 'celebrate';
    tomPose = 'celebrate';
  }

  const isMiddleCelebrate = animationMode === 'middle_celebrate';
  const isFightDashActive = animationMode === 'wrong_chase_and_cry' && wrongPhase === 'fighting_dash';

  return (
    <CategoryThemeBackground theme={theme} matchedIllustration={matchedIllustration}>
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-4 animate-fadeIn pb-6">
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

        {/* ========================================================================= */}
        {/* --- INTEGRATED QUIZ QUESTION SCREEN WITH TOM & JERRY SITTING DIRECTLY ON SCREEN --- */}
        {/* ========================================================================= */}
        <div className="relative w-full flex items-stretch gap-2 md:gap-4 lg:gap-6 mt-1">
          {/* LEFT FLANK: JERRY (Normal Resting Position on Left with Gentle Hover) */}
          <div
            className={`hidden md:flex flex-col items-center justify-end w-32 xl:w-44 shrink-0 pb-6 select-none transition-all duration-500 ${
              isMiddleCelebrate ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="flex flex-col items-center">
              {animationMode === 'correct_cheese' && (
                <span className="text-[11px] font-bold text-amber-300 bg-amber-950/90 px-2.5 py-0.5 rounded-full border border-amber-400 mb-2 animate-bounce">
                  "Delicious cheese! 🧀"
                </span>
              )}
              {animationMode === 'wrong_chase_and_cry' && wrongPhase === 'tom_crying' && (
                <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950/90 px-2.5 py-0.5 rounded-full border border-emerald-400 mb-2 animate-bounce">
                  "Haha, keep going! 🐭"
                </span>
              )}

              <Realistic3DJerry
                pose={jerryPose}
                size="lg"
                showCheese={animationMode === 'correct_cheese'}
              />

              <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
                Jerry
              </span>
            </div>
          </div>

          {/* CENTER COLUMN: THE MAIN QUESTION CARD WITH IN-SCREEN ANIMATIONS */}
          <div className="flex-1 gold-card p-5 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
            {/* Subtle Category & Subcategory Watermark */}
            <div className="absolute top-3 right-4 text-xs font-serif text-amber-400/50 uppercase tracking-widest pointer-events-none flex items-center gap-2">
              <span>{theme.name}</span>
              {currentQ.subCategory && <span>• {currentQ.subCategory}</span>}
            </div>

            {/* MOBILE HEADER: Characters on top corners */}
            <div className="flex md:hidden items-center justify-between px-2 pb-3 mb-2 border-b border-amber-500/20">
              <div className="flex items-center gap-2">
                <Realistic3DJerry pose={jerryPose} size="sm" showCheese={animationMode === 'correct_cheese'} />
                <span className="text-xs font-bold text-amber-300 font-serif">Jerry</span>
              </div>
              <div className="text-[11px] text-amber-200/80 font-serif italic text-center">
                {animationMode === 'correct_cheese' ? '✨ Jerry receives cheese!' :
                 isFightDashActive ? '💨 Tom chases Jerry!' :
                 isMiddleCelebrate ? '🎉 Middle Celebration!' :
                 animationMode === 'wrong_chase_and_cry' ? '😭 Tom is crying!' :
                 theme.name}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-300 font-serif">Tom</span>
                <Realistic3DTom pose={tomPose} size="sm" />
              </div>
            </div>

            {/* ----------------------------------------------------------------------- */}
            {/* --- WRONG ANSWER: TOM CHASES JERRY USING THE EXACT FIGHTING IMAGE --- */}
            {/* ----------------------------------------------------------------------- */}
            {isFightDashActive && (
              <div className="absolute inset-x-0 top-0 h-48 z-30 pointer-events-none overflow-hidden flex items-center">
                <div
                  className="transition-all duration-1000 ease-out"
                  style={{ transform: `translateX(${chaseX}%)` }}
                >
                  <FightingTomAndJerry size="lg" />
                </div>
              </div>
            )}

            {/* NOTIFICATION BANNERS */}
            {/* Wrong Answer Banner */}
            {animationMode === 'wrong_chase_and_cry' && (
              <div className="w-full mb-3 py-2 px-4 rounded-xl bg-gradient-to-r from-rose-950/90 via-red-900/80 to-amber-950/90 border border-rose-500/50 animate-fadeIn flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-2 text-rose-200 text-xs md:text-sm font-bold">
                  <span className="text-lg">😭</span>
                  <span>Oops! Try Again! Every Mistake Helps You Learn!</span>
                </div>
                <span className="text-[11px] text-amber-300 font-mono">Tom is crying!</span>
              </div>
            )}

            {/* Three Consecutive Wrong Banner */}
            {animationMode === 'three_wrong_catch' && (
              <div className="w-full mb-3 p-3 rounded-xl bg-gradient-to-r from-orange-950 via-amber-900 to-yellow-950 border-2 border-amber-400 text-amber-100 flex flex-col md:flex-row items-center justify-between gap-3 animate-fadeIn shadow-2xl">
                <div className="flex items-center gap-2 text-xs md:text-sm font-bold">
                  <span className="text-xl">🛡️</span>
                  <span>Keep Trying! You Can Do It!</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRetryCurrent}
                    className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition shadow-md"
                  >
                    🔄 Retry Question
                  </button>
                  <button
                    onClick={() => setAnimationMode('idle')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 text-xs transition"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Question Text Box with Maximum Contrast & Readability */}
            <div className="question-parchment p-4 md:p-5 mb-4">
              {currentQ.subCategory && (
                <span className="inline-block px-3 py-1 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold mb-2">
                  {currentQ.subCategory}
                </span>
              )}
              <h3 className="text-base md:text-xl font-bold text-amber-50 leading-relaxed drop-shadow">
                {currentQ.question}
              </h3>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {currentQ.options && currentQ.options.map((option, idx) => {
                const isThisSelected = selectedOption === option;
                const isThisCorrect = String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

                let btnStyle = "bg-slate-900/90 border-amber-500/30 text-amber-100 hover:border-amber-400 hover:bg-slate-800/95";

                if (hasAnswered) {
                  if (isThisCorrect) {
                    btnStyle = "bg-emerald-900/90 border-emerald-400 text-emerald-100 shadow-[0_0_18px_#10B981]";
                  } else if (isThisSelected && !isThisCorrect) {
                    btnStyle = "bg-rose-950/90 border-rose-500 text-rose-200 shadow-[0_0_18px_#EF4444]";
                  } else {
                    btnStyle = "opacity-45 border-transparent bg-slate-900/40 text-slate-400";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(option)}
                    className={`p-3.5 md:p-4 rounded-xl border text-left font-serif text-sm md:text-base font-semibold transition-all duration-200 flex items-center justify-between gap-3 shadow-md ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xs font-mono font-bold text-amber-300">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>
                    {hasAnswered && isThisCorrect && (
                      <span className="text-emerald-400 font-bold text-base">✓</span>
                    )}
                    {hasAnswered && isThisSelected && !isThisCorrect && (
                      <span className="text-rose-400 font-bold text-base">✗</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer Feedback & Explanation Box */}
            {hasAnswered && (
              <div className="mt-2 p-4 rounded-xl bg-black/60 border border-amber-500/30 animate-fadeIn">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        ✨ Correct Answer!
                      </span>
                    ) : (
                      <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                        💡 Learn & Discover
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleNextQuestion}
                    className="btn-royal-gold px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg"
                  >
                    <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'Complete Quiz'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed font-sans">
                  {currentQ.explanation}
                </p>

                {currentQ.sourceReference && (
                  <div className="mt-2 text-[11px] text-amber-400/70 font-serif italic">
                    Source: {currentQ.sourceReference}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Actions: Hint and World Info */}
            <div className="flex items-center justify-between pt-3 border-t border-amber-500/20 text-xs">
              <button
                onClick={() => setShowHint(prev => !prev)}
                className="flex items-center gap-1.5 text-amber-300/80 hover:text-amber-200 transition"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
              </button>

              <div className="text-amber-300/60 font-serif text-[11px]">
                ITIHASA Quest • Knowledge, Culture & Adventure
              </div>
            </div>

            {/* Clue Box */}
            {showHint && currentQ.hint && (
              <div className="mt-2 p-3 rounded-lg bg-amber-950/60 border border-amber-500/30 text-xs text-amber-200 animate-fadeIn flex items-center gap-2">
                <span>💡</span>
                <span>{currentQ.hint}</span>
              </div>
            )}
          </div>

          {/* RIGHT FLANK: TOM (Normal Resting Position on Right with Gentle Hover) */}
          <div
            className={`hidden md:flex flex-col items-center justify-end w-32 xl:w-44 shrink-0 pb-6 select-none transition-all duration-500 ${
              isMiddleCelebrate ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="flex flex-col items-center">
              {animationMode === 'wrong_chase_and_cry' && wrongPhase === 'tom_crying' && (
                <span className="text-[11px] font-bold text-rose-300 bg-rose-950/90 px-2.5 py-0.5 rounded-full border border-rose-400 mb-2 animate-bounce">
                  "Waaaah! 😭"
                </span>
              )}
              {animationMode === 'correct_cheese' && (
                <span className="text-[11px] font-bold text-amber-300 bg-amber-950/90 px-2.5 py-0.5 rounded-full border border-amber-400 mb-2 animate-bounce">
                  "Whoa, well done! 🐱"
                </span>
              )}

              <Realistic3DTom
                pose={tomPose}
                size="lg"
              />

              <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
                Tom
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* --- CONSECUTIVE CORRECT: BOTH CHARACTERS MOVE TO THE CENTRE BELOW QUESTION --- */}
        {/* ========================================================================= */}
        {isMiddleCelebrate && (
          <div className="w-full mt-4 p-5 rounded-2xl bg-gradient-to-r from-amber-950/90 via-yellow-950/95 to-amber-950/90 border-2 border-yellow-400 shadow-2xl flex flex-col items-center justify-center animate-fadeIn text-center">
            {/* Top Celebration Banner */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl animate-bounce">👑</span>
              <span className="text-base md:text-lg font-black text-yellow-300 font-serif tracking-wider">
                AMAZING! CONSECUTIVE CORRECT ANSWERS!
              </span>
              <span className="text-2xl animate-bounce">🎉</span>
            </div>

            {/* Both Characters Side-by-Side Celebrating Below Question */}
            <div className="flex items-end justify-center gap-8 md:gap-16 py-2">
              <div className="flex flex-col items-center">
                <Realistic3DJerry pose="celebrate" size="lg" showCheese={true} />
                <span className="text-xs font-bold text-amber-300 font-serif mt-1">Jerry Dancing!</span>
              </div>

              <div className="flex flex-col items-center justify-center pb-8">
                <span className="text-4xl animate-bounce">🏆</span>
                <span className="bg-stone-950 text-yellow-300 px-3 py-1 rounded-full text-xs font-mono font-bold mt-2 shadow-lg border border-yellow-400/40">
                  +50 BONUS COINS!
                </span>
              </div>

              <div className="flex flex-col items-center">
                <Realistic3DTom pose="celebrate" size="lg" />
                <span className="text-xs font-bold text-amber-300 font-serif mt-1">Tom Cheering!</span>
              </div>
            </div>

            <p className="text-xs text-amber-200/80 font-serif mt-1">
              "Great teamwork! Both Tom and Jerry celebrate your mastery of Itihasa!"
            </p>
          </div>
        )}
      </div>
    </CategoryThemeBackground>
  );
};
