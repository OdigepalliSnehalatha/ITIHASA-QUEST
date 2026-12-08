import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../../types/game';
import {
  BEGINNER_THEMES,
  BeginnerThemeInfo,
  beginnerJourneyService,
  BeginnerThemeProgress
} from '../../services/beginnerJourneyService';
import { questionHistoryService } from '../../services/questionHistoryService';
import { playerProgressService } from '../../services/playerProgressService';
import { soundManager } from '../../audio/soundManager';
import { getQuestionClue } from '../../utils/questionClue';
import { ExactJerryBeside, ExactTomBeside, EncouragingLearningReaction } from '../cartoon/CartoonCharacters';
import { BottomRightBackButton } from '../common/BottomRightBackButton';

const PRAISE_CORRECT = ['Excellent! ✨', 'Great Job! 🌟', 'Brilliant! 🎯', 'Wonderful! 👑', 'Superb! 💫'];
const PRAISE_WRONG = ['Good Try! 🌱', 'Keep Learning! 📖', 'Almost There! 💫', 'Valuable Effort! 🌿'];
import {
  Sparkles,
  Trophy,
  ChevronRight,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Compass,
  Star
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BeginnerJourneyScreenProps {
  playerName: string;
  onExploreThemes: () => void;
  onReturnToMenu: () => void;
}

export const BeginnerJourneyScreen: React.FC<BeginnerJourneyScreenProps> = ({
  playerName,
  onExploreThemes,
  onReturnToMenu
}) => {
  // Modes: 'theme_select' | 'quiz' | 'results'
  const [mode, setMode] = useState<'theme_select' | 'quiz' | 'results'>('theme_select');
  const [selectedTheme, setSelectedTheme] = useState<BeginnerThemeInfo | null>(null);

  // Questions for the active theme (exactly 10)
  const [themeQuestions, setThemeQuestions] = useState<Question[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Gameplay state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Scoring
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);
  const [animationState, setAnimationState] = useState<'idle' | 'correct' | 'three_wrong_react'>('idle');

  // Stored progress across themes
  const [allProgress, setAllProgress] = useState<Record<string, BeginnerThemeProgress>>(() =>
    beginnerJourneyService.getAllProgress()
  );

  const timerRef = useRef<number[]>([]);

  const clearTimers = () => {
    timerRef.current.forEach(t => clearTimeout(t));
    timerRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Handler: Select a theme to start its 10-question Beginner Journey
  const handleSelectTheme = async (theme: BeginnerThemeInfo) => {
    soundManager.playClick();
    setSelectedTheme(theme);
    setIsLoadingQuestions(true);
    setCurrentIndex(0);
    setScore(0);
    setCorrectCount(0);
    setConsecutiveWrong(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setIsCorrect(false);
    setShowHint(false);
    setAnimationState('idle');

    const questions = await beginnerJourneyService.loadThemeBeginnerQuestions(theme.id);
    setThemeQuestions(questions);
    setIsLoadingQuestions(false);
    setMode('quiz');
  };

  const currentQ = themeQuestions[currentIndex];

  const handleSelectOption = (option: string) => {
    if (hasAnswered || !currentQ) return;
    clearTimers();
    setSelectedOption(option);
    setHasAnswered(true);
    soundManager.playClick();

    const correct = option.trim().toLowerCase() === String(currentQ.correctAnswer).trim().toLowerCase();
    setIsCorrect(correct);
    questionHistoryService.recordAnswerAttempt(currentQ.id, correct, option);

    if (correct) {
      setScore(prev => prev + 100);
      setCorrectCount(prev => prev + 1);
      setConsecutiveWrong(0);
      setAnimationState('correct');
      soundManager.playCheeseEat();

      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8, x: 0.25 },
        colors: ['#F59E0B', '#FBBF24', '#10B981', '#38BDF8']
      });

      const t = window.setTimeout(() => setAnimationState('idle'), 2000);
      timerRef.current.push(t);
    } else {
      const nextWrong = consecutiveWrong + 1;
      setConsecutiveWrong(nextWrong);

      if (nextWrong >= 3) {
        setAnimationState('three_wrong_react');
        soundManager.playWrongAnswer();

        const t = window.setTimeout(() => {
          setAnimationState('idle');
          setConsecutiveWrong(0);
        }, 3500);
        timerRef.current.push(t);
      } else {
        soundManager.playSlipWhistle();
      }
    }
  };

  const handleNext = () => {
    clearTimers();
    if (currentIndex + 1 < themeQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
      setAnimationState('idle');
      soundManager.playClick();
    } else {
      // Completed theme beginner journey!
      if (selectedTheme) {
        const result: BeginnerThemeProgress = {
          completed: true,
          score,
          correctCount,
          totalQuestions: themeQuestions.length,
          completedAt: new Date().toISOString()
        };
        beginnerJourneyService.saveThemeProgress(selectedTheme.id, result);
        setAllProgress(beginnerJourneyService.getAllProgress());

        // Record to master player progress service
        playerProgressService.recordQuizCompletion({
          themeId: selectedTheme.id,
          themeName: selectedTheme.name,
          score,
          correctCount,
          wrongCount: themeQuestions.length - correctCount,
          totalQuestions: themeQuestions.length,
          mode: 'beginner'
        });
      }

      setMode('results');
      soundManager.playLevelComplete();

      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6']
      });
    }
  };

  // =========================================================================
  // SUB-SCREEN 1: 11-THEME SELECTION SCREEN
  // =========================================================================
  if (mode === 'theme_select') {
    const completedCount = Object.values(allProgress).filter(p => p.completed).length;

    return (
      <div className="relative w-full min-h-screen flex flex-col p-4 sm:p-6 select-none bg-stone-950 text-amber-50">
        {/* Top Header */}
        <header className="w-full max-w-5xl mx-auto mb-6 flex items-center justify-between gap-4 p-4 rounded-2xl gold-card shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              onClick={onReturnToMenu}
              className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition shadow"
              title="Return to Menu"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="font-serif text-lg sm:text-2xl font-black text-gold-gradient leading-tight">
                BEGINNER JOURNEY – 11 THEMES
              </h1>
              <p className="text-[11px] sm:text-xs text-amber-300/80 font-serif">
                10 Dedicated Questions Per Theme • 110 Total Introductory Questions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 font-mono text-xs font-bold shadow-inner">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{completedCount} / 11 Completed</span>
            </div>
          </div>
        </header>

        {/* 11 Themes Grid */}
        <main className="w-full max-w-5xl mx-auto flex-1 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BEGINNER_THEMES.map((theme, index) => {
              const record = allProgress[theme.id];
              const isDone = record?.completed;

              return (
                <div
                  key={theme.id}
                  onClick={() => handleSelectTheme(theme)}
                  className={`group relative gold-card p-5 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] ${
                    isDone ? 'border-emerald-500/50 bg-stone-900/90' : 'hover:border-amber-400'
                  }`}
                >
                  <div>
                    {/* Top row: Icon, Index badge & Status */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-3xl filter drop-shadow">{theme.icon}</span>
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-stone-900 border border-amber-500/30 text-amber-300">
                          Theme {index + 1}
                        </span>
                      </div>

                      {isDone ? (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{record.correctCount}/10</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-amber-400/80 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                          10 Questions
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <h2 className="font-serif text-base sm:text-lg font-bold text-amber-100 group-hover:text-amber-300 transition mb-1">
                      {theme.name}
                    </h2>
                    <p className="text-xs text-amber-200/70 line-clamp-2 leading-relaxed mb-4">
                      {theme.description}
                    </p>
                  </div>

                  {/* Play Action Button */}
                  <div className="pt-3 border-t border-amber-500/20 flex items-center justify-between">
                    <span className="text-[11px] font-serif font-bold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>{isDone ? 'Replay Beginner Quiz' : 'Start 10 Questions'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs">📜</span>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
        <BottomRightBackButton onClick={onReturnToMenu} label="Return to Menu" />
      </div>
    );
  }

  // =========================================================================
  // SUB-SCREEN 2: RESULTS SCREEN FOR COMPLETED THEME
  // =========================================================================
  if (mode === 'results' && selectedTheme) {
    return (
      <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-4 select-none bg-stone-950 text-amber-50 animate-fadeIn">

        <div className="w-full max-w-lg gold-card p-6 sm:p-8 rounded-2xl text-center shadow-2xl backdrop-blur-md">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-500 flex items-center justify-center text-3xl mb-4 shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            {selectedTheme.icon}
          </div>

          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
            Beginner Journey Completed
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl font-black text-gold-gradient mb-2">
            {selectedTheme.name}
          </h2>

          <p className="text-xs sm:text-sm text-amber-200/85 mb-6 leading-relaxed">
            Well done, {playerName}! You have completed the 10 introductory questions for {selectedTheme.name}.
          </p>

          {/* Score Badge */}
          <div className="flex items-center justify-center gap-4 p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 mb-6">
            <div className="flex flex-col items-center px-4 border-r border-amber-500/20">
              <span className="text-[10px] uppercase font-bold text-amber-400/70">Correct</span>
              <span className="font-mono text-2xl font-black text-emerald-400">
                {correctCount} / {themeQuestions.length}
              </span>
            </div>
            <div className="flex flex-col items-center px-4">
              <span className="text-[10px] uppercase font-bold text-amber-400/70">Score</span>
              <span className="font-mono text-2xl font-black text-yellow-400">
                {score} pts
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setMode('theme_select')}
              className="btn-royal-gold w-full py-3.5 rounded-xl font-serif text-sm font-black flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
            >
              <span>Return to Beginner Journey Themes (11 Themes)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreThemes}
              className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-400/30 font-serif text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Enter Full 11-Theme Adventure Maps</span>
            </button>

            <button
              onClick={onReturnToMenu}
              className="w-full py-2 rounded-xl text-stone-400 hover:text-amber-200 text-xs font-serif transition"
            >
              Back to Main Menu
            </button>
          </div>
        </div>
        <BottomRightBackButton onClick={() => setMode('theme_select')} label="Return to Beginner Themes" />
      </div>
    );
  }

  // =========================================================================
  // SUB-SCREEN 3: ACTIVE 10-QUESTION QUIZ FOR SELECTED THEME
  // =========================================================================
  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between p-3 md:p-6 bg-stone-950 text-amber-50 select-none">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-4 animate-fadeIn pb-6">
        {/* Top HUD */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl gold-card shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMode('theme_select')}
              className="p-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition shadow"
              title="Return to Theme Selection"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl filter drop-shadow">{selectedTheme?.icon}</span>
              <div className="flex flex-col text-left">
                <h2 className="font-serif text-sm sm:text-base font-bold text-gold-gradient leading-tight">
                  {selectedTheme?.name} – Beginner Journey
                </h2>
                <span className="text-[10px] text-amber-300/80 font-mono">
                  Question {currentIndex + 1} of {themeQuestions.length} • 10 Qs Total
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-950/70 border border-indigo-500/30 text-yellow-300 font-mono text-xs font-bold shadow">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>{score} pts</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950/80 rounded-full h-2 border border-amber-500/20 overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / themeQuestions.length) * 100}%` }}
          />
        </div>

        {/* --- MAIN QUESTION STAGE WITH CHARACTERS FLANKING (NO NAMES, VANISH ON 3 WRONG) --- */}
        <div className="w-full flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Flank Character (Cat Left) */}
          <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-20">
            <ExactTomBeside
              pose={animationState === 'correct' ? 'celebrate' : 'idle'}
              hidden={animationState === 'three_wrong_react'}
            />
          </div>

          {/* Center Question Card */}
          <div className="flex-1 gold-card p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl">
            {/* Mobile Characters */}
            <div className="flex sm:hidden items-center justify-between pb-2 mb-2 border-b border-amber-500/20">
              <ExactTomBeside
                pose={animationState === 'correct' ? 'celebrate' : 'idle'}
                hidden={animationState === 'three_wrong_react'}
              />
              <span className="text-[10px] text-amber-300/70 font-mono">
                {currentIndex + 1} of {themeQuestions.length}
              </span>
              <ExactJerryBeside
                pose={animationState === 'correct' ? 'celebrate' : 'idle'}
                hidden={animationState === 'three_wrong_react'}
              />
            </div>

            {/* Question Text Box */}
            <div className="question-parchment p-4 mb-3 rounded-xl border border-amber-500/30 shadow-inner">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                {selectedTheme?.name}
              </span>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-amber-50 leading-relaxed drop-shadow">
                {currentQ?.question}
              </h3>
            </div>

            {/* Answer Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
              {currentQ?.options && currentQ.options.map((option, idx) => {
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
                          Answer: {String(currentQ?.correctAnswer)}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={handleNext}
                    className="btn-royal-gold px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md active:scale-95"
                  >
                    <span>{currentIndex + 1 < themeQuestions.length ? 'Next Question' : 'Complete Theme'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
                  {currentQ?.explanation}
                </p>

                {currentQ?.sourceReference && (
                  <div className="mt-1 text-[10px] text-amber-400/70 font-serif italic">
                    Source: {currentQ.sourceReference}
                  </div>
                )}
              </div>
            )}

            {/* Clue Option */}
            <div className="flex items-center justify-between pt-2 border-t border-amber-500/20 text-xs mt-1">
              <button
                onClick={() => {
                  const next = !showHint;
                  setShowHint(next);
                  if (next) soundManager.playHintUsed();
                }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/80 border border-amber-500/30 text-amber-300 hover:text-amber-200 text-[11px] font-bold transition"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
              </button>
              <span className="text-amber-300/50 font-serif text-[10px]">
                {selectedTheme?.name} • Question {currentIndex + 1} of {themeQuestions.length}
              </span>
            </div>

            {showHint && currentQ && (
              <div className="mt-2 p-2.5 rounded-lg bg-amber-950/70 border border-amber-500/40 text-xs text-amber-100 animate-fadeIn flex items-start gap-2">
                <span>💡</span>
                <span className="leading-relaxed">{getQuestionClue(currentQ)}</span>
              </div>
            )}

            {/* Three Consecutive Wrong Answers Reaction: Both characters vanish */}
            {animationState === 'three_wrong_react' && (
              <EncouragingLearningReaction />
            )}
          </div>

          {/* Right Flank Character (Mouse Right) */}
          <div className="hidden sm:flex flex-col items-center justify-center shrink-0 w-20">
            <ExactJerryBeside
              pose={animationState === 'correct' ? 'celebrate' : 'idle'}
              hidden={animationState === 'three_wrong_react'}
            />
          </div>
        </div>
      </div>
      <BottomRightBackButton onClick={() => setMode('theme_select')} label="Return to Beginner Themes" />
    </div>
  );
};
