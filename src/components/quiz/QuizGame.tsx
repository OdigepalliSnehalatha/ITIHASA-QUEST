import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import { Realistic3DJerry, Realistic3DTom } from '../cartoon/CartoonCharacters';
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
  // 'idle' | 'correct_cheese' | 'chase_hit_sequence' | 'middle_celebrate' | 'three_wrong_catch'
  const [animationMode, setAnimationMode] = useState<'idle' | 'correct_cheese' | 'chase_hit_sequence' | 'middle_celebrate' | 'three_wrong_catch'>('idle');

  // Slapstick Sub-phases for wrong answer chase
  // 'running' -> 'hitting' -> 'dizzy_continue' -> 'reset'
  const [chasePhase, setChasePhase] = useState<'running' | 'hitting' | 'dizzy_continue' | 'reset'>('running');

  // Horizontal translation coordinates for running across the screen (%)
  const [jerryX, setJerryX] = useState<number>(0);
  const [tomX, setTomX] = useState<number>(0);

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
      <div className="text-center py-12 gold-card p-8">
        <h3 className="font-serif text-xl font-bold text-amber-300">No questions available for this selection.</h3>
        <button onClick={onExit} className="btn-royal-gold px-6 py-2 rounded-xl mt-4">
          Return to Menu
        </button>
      </div>
    );
  }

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

      if (newStreak === 3) {
        // --- SCENARIO 3: THREE CONSECUTIVE CORRECT (Both Meet in the Middle!) ---
        setAnimationMode('middle_celebrate');
        soundManager.playStreakCelebration();
        setScore(prev => prev + 50);

        // Confetti shower
        confetti({
          particleCount: 85,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#FFD700', '#F59E0B', '#EF4444', '#10B981', '#3B82F6']
        });

        // Return to sides after celebration
        const t1 = window.setTimeout(() => {
          setAnimationMode('idle');
        }, 3800);
        animationTimerRef.current.push(t1);

      } else {
        // --- SCENARIO 1: SINGLE CORRECT ANSWER (Jerry Receives Cheese in place) ---
        setAnimationMode('correct_cheese');
        soundManager.playCheeseEat();

        confetti({
          particleCount: 30,
          spread: 55,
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

      if (newWrongStreak === 3) {
        // --- SCENARIO 4: THREE CONSECUTIVE WRONG ANSWERS ---
        setAnimationMode('three_wrong_catch');
        setChasePhase('running');
        setJerryX(0);
        setTomX(-30);
        soundManager.playSlipWhistle();

        // Step 1: Chase across to center
        const t1 = window.setTimeout(() => {
          setJerryX(40);
          setTomX(28);
          setChasePhase('hitting');
          soundManager.playMalletHit();
        }, 600);

        // Step 2: Dizzy reaction
        const t2 = window.setTimeout(() => {
          setChasePhase('dizzy_continue');
          setJerryX(65);
          setTomX(50);
        }, 1600);

        // Step 3: Finish and show encouragement
        const t3 = window.setTimeout(() => {
          setJerryX(0);
          setTomX(0);
        }, 3500);

        animationTimerRef.current.push(t1, t2, t3);

      } else {
        // --- SCENARIO 2: SINGLE WRONG ANSWER (Tom Chases & Hits Jerry with Mallet across screen) ---
        setAnimationMode('chase_hit_sequence');
        setChasePhase('running');
        setJerryX(0);
        setTomX(-25);
        soundManager.playSlipWhistle();

        // 1. Jerry sprints across, Tom follows wielding the mallet
        const t1 = window.setTimeout(() => {
          setJerryX(45);
          setTomX(30);
          setChasePhase('hitting');
          soundManager.playMalletHit(); // Harmless squeak + wooden mallet bonk!
        }, 700);

        // 2. Jerry gets squashed with dizzy stars, then recovers and continues running
        const t2 = window.setTimeout(() => {
          setChasePhase('dizzy_continue');
          setJerryX(85);
          setTomX(68);
        }, 1700);

        // 3. Complete chase and smoothly reset to original positions
        const t3 = window.setTimeout(() => {
          setJerryX(0);
          setTomX(0);
          setAnimationMode('idle');
          setChasePhase('running');
        }, 3800);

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
      setChasePhase('running');
      setJerryX(0);
      setTomX(0);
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
    setJerryX(0);
    setTomX(0);
    soundManager.playClick();
  };

  // Determine Character Poses based on actual animation mode and phase
  let jerryPose: 'idle' | 'eating_cheese' | 'running' | 'squashed' | 'celebrate' = 'idle';
  let tomPose: 'idle' | 'surprised' | 'chasing_with_mallet' | 'swinging_mallet' | 'celebrate' = 'idle';

  if (animationMode === 'correct_cheese') {
    jerryPose = 'eating_cheese';
    tomPose = 'surprised';
  } else if (animationMode === 'chase_hit_sequence' || animationMode === 'three_wrong_catch') {
    if (chasePhase === 'running') {
      jerryPose = 'running';
      tomPose = 'chasing_with_mallet';
    } else if (chasePhase === 'hitting') {
      jerryPose = 'squashed';
      tomPose = 'swinging_mallet';
    } else {
      jerryPose = 'running';
      tomPose = 'chasing_with_mallet';
    }
  } else if (animationMode === 'middle_celebrate') {
    jerryPose = 'celebrate';
    tomPose = 'celebrate';
  }

  const isChaseActive = animationMode === 'chase_hit_sequence' || animationMode === 'three_wrong_catch';
  const isMiddleCelebrate = animationMode === 'middle_celebrate';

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

      {/* ========================================================================= */}
      {/* --- INTEGRATED QUIZ QUESTION SCREEN WITH REALISTIC 3D CHARACTERS --- */}
      {/* ========================================================================= */}
      <div className="relative w-full flex items-stretch gap-2 md:gap-4 lg:gap-6 mt-1">
        {/* LEFT FLANK: 3D JERRY (Normal Resting Position on Left) */}
        <div
          className={`hidden md:flex flex-col items-center justify-end w-32 xl:w-44 shrink-0 pb-6 select-none transition-all duration-500 ${
            isChaseActive || isMiddleCelebrate ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center">
            {animationMode === 'correct_cheese' && (
              <span className="text-[11px] font-bold text-amber-300 bg-amber-950/90 px-2.5 py-0.5 rounded-full border border-amber-400 mb-2 animate-bounce">
                "Delicious cheese! 🧀"
              </span>
            )}

            <Realistic3DJerry
              pose={jerryPose}
              size="lg"
              showCheese={animationMode === 'correct_cheese'}
            />

            <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
              3D Jerry
            </span>
          </div>
        </div>

        {/* CENTER COLUMN: THE MAIN QUESTION CARD WITH 3D SLAPSTICK OVERLAY */}
        <div className="flex-1 gold-card p-5 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          {/* Subtle Category Watermark */}
          <div className="absolute top-3 right-4 text-xs font-serif text-amber-500/40 uppercase tracking-widest pointer-events-none">
            {currentQ.category.replace('_', ' ')}
          </div>

          {/* MOBILE HEADER: 3D Characters on top corners */}
          <div className="flex md:hidden items-center justify-between px-2 pb-3 mb-2 border-b border-amber-500/20">
            <div className="flex items-center gap-2">
              <Realistic3DJerry pose={jerryPose} size="sm" showCheese={animationMode === 'correct_cheese'} />
              <span className="text-xs font-bold text-amber-300 font-serif">Jerry</span>
            </div>
            <div className="text-[11px] text-amber-200/80 font-serif italic text-center">
              {animationMode === 'correct_cheese' ? '✨ Jerry receives cheese!' :
               isChaseActive ? '💨 Tom chases Jerry!' :
               isMiddleCelebrate ? '🎉 Middle Celebration!' : 'ITIHASA Quest'}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-300 font-serif">Tom</span>
              <Realistic3DTom pose={tomPose} size="sm" />
            </div>
          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* --- SCENARIO 2 & 5: 3D TOM CHASES AND HITS JERRY ACROSS QUESTION SCREEN --- */}
          {/* ----------------------------------------------------------------------- */}
          {isChaseActive && (
            <div className="absolute inset-x-0 top-0 h-48 z-30 pointer-events-none overflow-hidden flex items-end">
              {/* Slapstick Action Lane */}
              <div
                className="relative w-full h-full flex items-end transition-all duration-700 ease-out"
                style={{ transform: `translateX(${jerryX}%)` }}
              >
                {/* 3D Jerry Running Ahead or Getting Squashed */}
                <div className="absolute bottom-2 flex flex-col items-center">
                  <Realistic3DJerry
                    pose={chasePhase === 'hitting' ? 'squashed' : 'running'}
                    size="md"
                  />
                </div>

                {/* 3D Tom Following Behind with Mallet Raised */}
                <div
                  className="absolute bottom-2 transition-all duration-500 ease-out"
                  style={{ transform: `translateX(${tomX - jerryX - 80}px)` }}
                >
                  <Realistic3DTom
                    pose={chasePhase === 'hitting' ? 'swinging_mallet' : 'chasing_with_mallet'}
                    size="md"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------------------------------------------- */}
          {/* --- SCENARIO 4: THREE CONSECUTIVE CORRECT (BOTH CELEBRATE IN MIDDLE) --- */}
          {/* ----------------------------------------------------------------------- */}
          {isMiddleCelebrate && (
            <div className="absolute inset-x-0 top-6 z-30 pointer-events-none flex flex-col items-center justify-center animate-fadeIn">
              <div className="flex items-end justify-center gap-6">
                <Realistic3DJerry pose="celebrate" size="lg" showCheese={true} />
                <div className="flex flex-col items-center justify-center mb-6">
                  <span className="text-4xl animate-bounce">👑</span>
                  <span className="text-xs font-black text-amber-300 font-mono tracking-wider">
                    PERFECT DUO!
                  </span>
                </div>
                <Realistic3DTom pose="celebrate" size="lg" />
              </div>
            </div>
          )}

          {/* NOTIFICATION BANNERS */}
          {/* Wrong Answer Banner */}
          {animationMode === 'chase_hit_sequence' && (
            <div className="w-full mb-3 py-2 px-4 rounded-xl bg-gradient-to-r from-rose-950/90 via-red-900/80 to-amber-950/90 border border-rose-500/50 animate-fadeIn flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-2 text-rose-200 text-xs md:text-sm font-bold">
                <span className="text-lg">🔨</span>
                <span>Oops! Try Again! Every Mistake Helps You Learn!</span>
              </div>
              <span className="text-[11px] text-amber-300 font-mono">3D Mallet Hit</span>
            </div>
          )}

          {/* Three Consecutive Correct Banner */}
          {isMiddleCelebrate && (
            <div className="w-full mb-3 py-2.5 px-4 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-stone-950 font-black text-xs md:text-sm shadow-2xl flex items-center justify-between animate-bounce">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌟</span>
                <span>AMAZING! THREE CORRECT ANSWERS!</span>
              </div>
              <span className="bg-stone-950 text-yellow-300 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold">
                +50 BONUS COINS!
              </span>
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
                  className={`flex items-center gap-3 p-3.5 md:p-4 rounded-xl border text-left font-medium transition-all duration-200 ${btnStyle}`}
                >
                  <span className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-bold text-xs text-amber-300 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-xs md:text-sm font-semibold leading-snug">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Hint Section */}
          {currentQ.hint && !hasAnswered && (
            <div className="flex items-center justify-between text-xs text-amber-300/80 pt-2 border-t border-amber-500/20">
              <button
                onClick={() => setShowHint(!showHint)}
                className="inline-flex items-center gap-1.5 hover:text-amber-200"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue from Jerry?'}</span>
              </button>
              {showHint && (
                <span className="italic bg-amber-950/60 px-3 py-1 rounded border border-amber-500/30 text-amber-200">
                  💡 {currentQ.hint}
                </span>
              )}
            </div>
          )}

          {/* Explanation & Next Question Button */}
          {hasAnswered && (
            <div className="mt-3 pt-3 border-t border-amber-500/30 bg-slate-950/80 p-4 rounded-xl animate-fadeIn">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs md:text-sm mb-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Historical Explanation:</span>
              </div>
              <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed mb-3">
                {currentQ.explanation}
              </p>
              {currentQ.sourceReference && (
                <div className="text-[11px] text-amber-300/70 italic">
                  <span>Reference: </span>
                  <span>{currentQ.sourceReference}</span>
                </div>
              )}

              {/* Next Question Button */}
              <div className="flex justify-end mt-3">
                <button
                  onClick={handleNextQuestion}
                  className="btn-royal-gold px-6 py-2.5 rounded-xl flex items-center gap-2 text-xs md:text-sm shadow-xl font-bold"
                >
                  <span>{currentIndex + 1 === questions.length ? 'View Grand Results' : 'Next Question'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT FLANK: 3D TOM (Normal Resting Position on Right) */}
        <div
          className={`hidden md:flex flex-col items-center justify-end w-36 xl:w-48 shrink-0 pb-6 select-none transition-all duration-500 ${
            isChaseActive || isMiddleCelebrate ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="flex flex-col items-center">
            {animationMode === 'correct_cheese' && (
              <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950/90 px-2.5 py-0.5 rounded-full border border-emerald-400 mb-2 animate-bounce">
                "Nicely done!"
              </span>
            )}

            <Realistic3DTom
              pose={tomPose}
              size="lg"
            />

            <span className="text-[11px] font-serif font-bold text-amber-300/80 mt-1">
              3D Tom
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
