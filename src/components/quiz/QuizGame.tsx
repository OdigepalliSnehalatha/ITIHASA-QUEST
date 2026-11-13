import React, { useState, useEffect } from 'react';
import { Question, CartoonReactionType, CategoryId, Difficulty } from '../../types/game';
import { CartoonStage } from '../cartoon/CartoonStage';
import { soundManager } from '../../audio/soundManager';
import { HelpCircle, ChevronRight, RotateCcw, Award, Sparkles, BookOpen } from 'lucide-react';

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

  // Cartoon reaction state
  const [cartoonReaction, setCartoonReaction] = useState<CartoonReactionType>('idle');

  const currentQ = questions[currentIndex];

  useEffect(() => {
    // Reset reaction to idle after 4.5 seconds unless in persistent streak state
    if (cartoonReaction !== 'idle' && cartoonReaction !== 'streak_three_wrong') {
      const timer = setTimeout(() => {
        setCartoonReaction('idle');
      }, 4500);
      return () => clearTimeout(timer);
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
        setScore(prev => prev + 50); // Streak bonus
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
      // Quiz Finished! Calculate Stars & Rewards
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

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn">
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
        <div className="flex items-center gap-4 text-sm font-bold">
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
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-yellow-300">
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

      {/* --- PERMANENT TOM & JERRY CARTOON STAGE WITH REACTION RULES --- */}
      <CartoonStage
        reaction={cartoonReaction}
        streakCount={consecutiveCorrect}
        onRetry={cartoonReaction === 'streak_three_wrong' ? handleRetryCurrent : undefined}
        onContinue={cartoonReaction === 'streak_three_wrong' ? () => setCartoonReaction('idle') : undefined}
      />

      {/* Question Card */}
      <div className="gold-card p-6 md:p-8 relative overflow-hidden">
        {/* Subtle decorative emblem */}
        <div className="absolute top-3 right-4 text-xs font-serif text-amber-500/40 uppercase tracking-widest pointer-events-none">
          {currentQ.category.replace('_', ' ')}
        </div>

        {/* Question Text */}
        <div className="mb-6">
          {currentQ.subCategory && (
            <span className="inline-block px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-2">
              {currentQ.subCategory}
            </span>
          )}
          <h3 className="text-lg md:text-xl font-bold text-amber-50 leading-relaxed">
            {currentQ.question}
          </h3>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {currentQ.options && currentQ.options.map((option, idx) => {
            const isThisSelected = selectedOption === option;
            const isThisCorrect = String(option).trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();

            let btnStyle = "bg-slate-900/80 border-amber-500/20 text-amber-100 hover:border-amber-400 hover:bg-slate-800/90";

            if (hasAnswered) {
              if (isThisCorrect) {
                btnStyle = "bg-emerald-900/80 border-emerald-400 text-emerald-100 shadow-[0_0_15px_#10B981]";
              } else if (isThisSelected && !isThisCorrect) {
                btnStyle = "bg-rose-950/80 border-rose-500 text-rose-200 shadow-[0_0_15px_#EF4444]";
              } else {
                btnStyle = "opacity-50 border-transparent bg-slate-900/40 text-slate-400";
              }
            }

            return (
              <button
                key={idx}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(option)}
                className={`flex items-center gap-3 p-4 rounded-xl border text-left font-medium transition-all duration-200 ${btnStyle}`}
              >
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-bold text-xs text-amber-300">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 text-sm md:text-base">{option}</span>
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
              <span>{showHint ? 'Hide Hint' : 'Need a Hint from Jerry?'}</span>
            </button>
            {showHint && (
              <span className="italic bg-amber-950/40 px-3 py-1 rounded border border-amber-500/20 text-amber-200">
                💡 {currentQ.hint}
              </span>
            )}
          </div>
        )}

        {/* Explanation & Source Reference Display (shown after answering) */}
        {hasAnswered && (
          <div className="mt-6 pt-6 border-t border-amber-500/20 bg-slate-950/60 p-4 rounded-xl animate-fadeIn">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Historical Explanation:</span>
            </div>
            <p className="text-sm text-amber-100/90 leading-relaxed mb-3">
              {currentQ.explanation}
            </p>
            {currentQ.sourceReference && (
              <div className="text-xs text-amber-300/60 italic">
                <span>Reference / Source: </span>
                <span>{currentQ.sourceReference}</span>
              </div>
            )}

            {/* Next / Continue Button */}
            <div className="flex justify-end mt-4">
              <button
                onClick={handleNextQuestion}
                className="btn-royal-gold px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm shadow-lg"
              >
                <span>{currentIndex + 1 === questions.length ? 'View Grand Results' : 'Next Question'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
