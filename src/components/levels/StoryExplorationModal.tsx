import React, { useState, useEffect } from 'react';
import { AdventureThemeConfig } from '../../data/adventureThemes';
import { getLevelStoryIntro } from '../../data/stories/storyRegistry';
import { soundManager } from '../../audio/soundManager';
import { Sparkles, Play, FastForward, BookOpen, Volume2, Square, Users, Target } from 'lucide-react';

interface StoryExplorationModalProps {
  theme: AdventureThemeConfig;
  levelNumber: number;
  onBeginQuest: () => void;
  onSkip: () => void;
  onClose?: () => void;
}

export const StoryExplorationModal: React.FC<StoryExplorationModalProps> = ({
  theme,
  levelNumber,
  onBeginQuest,
  onSkip,
  onClose
}) => {
  const intro = getLevelStoryIntro(theme, levelNumber);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopSpeech = () => {
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => stopSpeech();
  }, [levelNumber, theme.id]);

  const toggleVoice = () => {
    if (!speechSupported) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    soundManager.playClick();
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        `Level ${levelNumber}: ${intro.levelTitle}. ${intro.storyParagraph} Mission: ${intro.missionObjective}`
      );
      utter.lang = 'en-IN';
      utter.rate = 0.98;
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utter);
    } catch {
      setIsSpeaking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn select-none overflow-y-auto">
      <div className="relative w-full max-w-2xl my-auto rounded-3xl overflow-hidden bg-stone-950 border border-amber-500/40 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
        {/* Top 3D Scene Pair (Primary & Secondary Progressive Illustrations) */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-stone-900 grid grid-cols-1 sm:grid-cols-3">
          <img
            src={intro.primaryIllustration}
            alt={intro.levelTitle}
            className="w-full h-full object-cover sm:col-span-2"
            draggable={false}
          />
          {intro.secondaryIllustration && (
            <img
              src={intro.secondaryIllustration}
              alt=""
              loading="lazy"
              className="hidden sm:block w-full h-full object-cover border-l border-amber-500/30"
              draggable={false}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/35 to-stone-950/30 pointer-events-none" />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-950/85 border border-amber-400/45 text-amber-300 text-xs font-serif font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {theme.name} • Level {levelNumber} Story Intro
            </span>
          </div>

          {speechSupported && (
            <button
              onClick={toggleVoice}
              className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-950/85 border border-indigo-400/45 text-indigo-200 text-[11px] font-bold flex items-center gap-1 hover:bg-indigo-950 transition"
            >
              {isSpeaking ? <Square className="w-3 h-3" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
            </button>
          )}

          <div className="absolute bottom-3 left-4 right-4">
            <h2 className="font-serif text-lg sm:text-xl font-black text-amber-100 drop-shadow leading-snug">
              {intro.levelTitle}
            </h2>
          </div>
        </div>

        {/* Rich 90-140 Word Level Story Narrative & Context */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-50/95 leading-relaxed font-sans">
              {intro.storyParagraph}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-amber-950/45 border border-amber-500/25 flex items-start gap-2">
              <Target className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-300 block mb-0.5">Expedition Mission</span>
                <span className="text-stone-200 leading-snug block">{intro.missionObjective}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-stone-900/90 border border-amber-500/20 flex items-start gap-2">
              <Users className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-sky-300 block mb-1">Key Figures & Context</span>
                <div className="flex flex-wrap gap-1">
                  {intro.keyFigures.map((fig) => (
                    <span
                      key={fig}
                      className="px-2 py-0.5 rounded-md bg-stone-950 border border-stone-700 text-[10px] text-amber-100"
                    >
                      {fig}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-amber-500/20">
            <div className="flex items-center gap-2">
              {onClose && (
                <button
                  onClick={() => {
                    stopSpeech();
                    soundManager.playBackReturn();
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 text-xs font-bold transition"
                >
                  Back to Map
                </button>
              )}
              <button
                onClick={() => {
                  stopSpeech();
                  soundManager.playClick();
                  onSkip();
                }}
                className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/25 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <FastForward className="w-3.5 h-3.5" />
                <span>Skip Story</span>
              </button>
            </div>

            <button
              onClick={() => {
                stopSpeech();
                soundManager.playLevelStart();
                onBeginQuest();
              }}
              className="btn-royal-gold px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-lg hover:scale-[1.02] active:scale-95 transition"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Adventure</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
