import React, { useState, useEffect, useCallback } from 'react';
import { AdventureThemeConfig } from '../../data/adventureThemes';
import { getCategoryStoryCollection, StoryChapter } from '../../data/stories/storyRegistry';
import { economyAndStateService } from '../../services/economyAndStateService';
import { themeBackgroundService } from '../../services/themeBackgroundService';
import { soundManager } from '../../audio/soundManager';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Play,
  Volume2,
  Square,
  MapPin,
  Users,
  Sparkles,
  Lightbulb,
  Compass,
  List,
  ShieldCheck
} from 'lucide-react';

interface StoryModeScreenProps {
  theme: AdventureThemeConfig;
  initialMode?: 'list' | 'reader';
  onPlayAdventure: () => void;
  onBackToCategory: () => void;
  onRegisterBackHandler?: (fn: (() => boolean) | null) => void;
}

export const StoryModeScreen: React.FC<StoryModeScreenProps> = ({
  theme,
  initialMode = 'list',
  onPlayAdventure,
  onBackToCategory,
  onRegisterBackHandler
}) => {
  const collection = getCategoryStoryCollection(theme.id);
  const chapters = collection.chapters;
  const panoramaBg = themeBackgroundService.getLevelMapPanorama(theme.id);

  const [acct, setAcct] = useState(() => economyAndStateService.getAccount());
  useEffect(() => economyAndStateService.subscribe(() => setAcct(economyAndStateService.getAccount())), []);

  const savedCatProgress = acct.storyProgress[theme.id] || {
    currentChapter: 1,
    completedChapters: []
  };

  const [viewMode, setViewMode] = useState<'list' | 'reader'>(initialMode);
  const [chapterIndex, setChapterIndex] = useState<number>(() =>
    Math.min(chapters.length - 1, Math.max(0, (savedCatProgress.currentChapter || 1) - 1))
  );
  const [heroImgLoaded, setHeroImgLoaded] = useState(false);
  const [secondaryImgLoaded, setSecondaryImgLoaded] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const activeChapter: StoryChapter = chapters[chapterIndex] || chapters[0];

  const stopNarration = useCallback(() => {
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  // Register sub-navigation hook so Top-Right Three-Dot Menu returns Story Chapter -> Story Chapter List -> Category Screen
  useEffect(() => {
    if (!onRegisterBackHandler) return;
    onRegisterBackHandler(() => {
      stopNarration();
      if (viewMode === 'reader') {
        setViewMode('list');
        return true; // consumed back navigation inside Story Mode
      }
      return false; // allow parent router to return to Category screen
    });
    return () => {
      onRegisterBackHandler(null);
    };
  }, [viewMode, onRegisterBackHandler, stopNarration]);

  // Keep category music playing gently & cleanup narration on exit
  useEffect(() => {
    soundManager.startCategoryMusic(theme.id);
    return () => {
      stopNarration();
    };
  }, [theme.id, stopNarration]);

  // Reset image load indicators smoothly when chapter switches & save reading position automatically
  useEffect(() => {
    setHeroImgLoaded(false);
    setSecondaryImgLoaded(false);
    stopNarration();
    if (viewMode === 'reader') {
      economyAndStateService.syncStoryProgress(theme.id, activeChapter.chapterNumber);
    }
  }, [chapterIndex, viewMode, theme.id, activeChapter.chapterNumber, stopNarration]);

  const handleOpenChapter = (idx: number) => {
    soundManager.playClick();
    setChapterIndex(idx);
    setViewMode('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinueReading = () => {
    soundManager.playLevelStart();
    const targetIdx = Math.min(chapters.length - 1, Math.max(0, (savedCatProgress.currentChapter || 1) - 1));
    setChapterIndex(targetIdx);
    setViewMode('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleNarration = () => {
    if (!speechSupported) return;
    if (isSpeaking) {
      stopNarration();
      return;
    }
    soundManager.playClick();
    const fullText = [
      `Chapter ${activeChapter.chapterNumber}: ${activeChapter.title}.`,
      activeChapter.introduction,
      ...activeChapter.paragraphs,
      `Significance: ${activeChapter.moralOrSignificance}`
    ].join(' ');
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.rate = 0.96;
      utterance.pitch = 1.0;
      utterance.lang = 'en-IN';
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const handlePrevious = () => {
    if (chapterIndex > 0) {
      soundManager.playClick();
      setChapterIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextAndComplete = async () => {
    soundManager.playClick();
    const nextNum = Math.min(chapters.length, activeChapter.chapterNumber + 1);
    const res = await economyAndStateService.syncStoryProgress(
      theme.id,
      nextNum,
      activeChapter.chapterNumber
    );
    if (res.newlyCompleted) {
      soundManager.playTreasureUnlock();
      setSaveToast(`Chapter ${activeChapter.chapterNumber} saved & completed!`);
      setTimeout(() => setSaveToast(null), 2600);
    }
    if (chapterIndex + 1 < chapters.length) {
      setChapterIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setViewMode('list');
      setSaveToast(`All ${chapters.length} chapters of ${theme.name} completed!`);
      setTimeout(() => setSaveToast(null), 3200);
    }
  };

  const completedSet = new Set(savedCatProgress.completedChapters || []);

  return (
    <div
      className="relative w-screen min-h-screen flex flex-col text-amber-50 select-none overflow-x-hidden bg-stone-950"
      style={{ width: '100vw', minHeight: '100dvh' }}
    >
      {/* Progressive Full-Screen Category 3D Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-stone-950">
        <img
          src={viewMode === 'reader' ? activeChapter.illustration : panoramaBg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-35 transition-opacity duration-700"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/90 via-stone-950/80 to-stone-950/95" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-stone-950/85 border-b border-amber-500/30 px-4 py-3 pr-16 shadow-2xl">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                soundManager.playBackReturn();
                stopNarration();
                if (viewMode === 'reader') setViewMode('list');
                else onBackToCategory();
              }}
              className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/35 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{viewMode === 'reader' ? 'All Chapters' : theme.name}</span>
            </button>
            <div>
              <span className="font-serif text-sm sm:text-base font-black text-gold-gradient block leading-tight">
                {theme.icon} {theme.name} — Story Mode
              </span>
              <span className="text-[11px] font-mono text-amber-300/75">
                {completedSet.size}/{chapters.length} Chapters Completed • Saved Progress
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {viewMode === 'reader' && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  stopNarration();
                  setViewMode('list');
                }}
                className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/30 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <List className="w-3.5 h-3.5" />
                <span>Chapters</span>
              </button>
            )}
            <button
              onClick={() => {
                soundManager.playLevelStart();
                stopNarration();
                onPlayAdventure();
              }}
              className="btn-royal-gold px-4 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 shadow"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Levels</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 py-6 pb-28 sm:pb-24">
        {saveToast && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-emerald-950/90 border border-emerald-400/50 text-emerald-200 text-xs font-bold flex items-center gap-2 shadow-xl animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* VIEW 1: CHAPTER COLLECTION DIRECTORY */}
        {viewMode === 'list' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Collection Hero Card */}
            <div className="gold-card p-6 sm:p-8 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex-1 space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{chapters.length}-Chapter Written Chronicle</span>
                  </div>
                  <h1 className="font-serif text-2xl sm:text-4xl font-black text-gold-gradient">
                    {collection.categoryName} Stories
                  </h1>
                  <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
                    {collection.subtitle}
                  </p>
                  <p className="text-[11px] text-amber-300/75 bg-stone-950/70 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{collection.epistemicNote}</span>
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 shrink-0">
                  <button
                    onClick={handleContinueReading}
                    className="btn-royal-gold px-6 py-3.5 rounded-2xl text-sm font-black flex items-center justify-center gap-2 shadow-xl"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>
                      Continue Reading (Ch. {Math.min(chapters.length, savedCatProgress.currentChapter || 1)}/{chapters.length})
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      soundManager.playBackReturn();
                      onBackToCategory();
                    }}
                    className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-300 text-xs font-bold transition"
                  >
                    Back to {theme.name} Overview
                  </button>
                </div>
              </div>
            </div>

            {/* 10 Chapter Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chapters.map((ch, idx) => {
                const isDone = completedSet.has(ch.chapterNumber);
                const isSavedCurrent = savedCatProgress.currentChapter === ch.chapterNumber;
                return (
                  <div
                    key={ch.id}
                    onClick={() => handleOpenChapter(idx)}
                    className={`rounded-2xl overflow-hidden border cursor-pointer transition-all hover:scale-[1.01] flex flex-col bg-stone-900/90 shadow-xl ${
                      isSavedCurrent
                        ? 'border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]'
                        : isDone
                        ? 'border-emerald-500/40'
                        : 'border-amber-500/25 hover:border-amber-400/60'
                    }`}
                  >
                    {/* Progressive Thumbnail */}
                    <div className="relative h-36 w-full bg-stone-950 overflow-hidden">
                      <img
                        src={ch.illustration}
                        alt={ch.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-stone-950/85 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold">
                        Chapter {ch.chapterNumber} of {chapters.length}
                      </div>
                      {isDone && (
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Read</span>
                        </div>
                      )}
                      {isSavedCurrent && !isDone && (
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-amber-500 text-stone-950 text-[10px] font-black">
                          Resume Here
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-base font-bold text-amber-100 leading-snug">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-stone-300 mt-1.5 line-clamp-2 leading-relaxed">
                          {ch.introduction}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-amber-500/15 flex items-center justify-between text-[11px] text-amber-300 font-bold">
                        <span className="truncate max-w-[75%] text-amber-200/70 font-normal">
                          📍 {ch.importantPlaces.slice(0, 2).join(', ')}
                        </span>
                        <span className="flex items-center gap-1 text-amber-300">
                          Read <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: FULL READABLE STORY CHAPTER READER */}
        {viewMode === 'reader' && (
          <article className="space-y-6 animate-fadeIn">
            {/* Chapter Progress Banner */}
            <div className="gold-card p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-mono font-bold">
                  Chapter {activeChapter.chapterNumber} of {chapters.length} • {theme.name}
                </span>

                <div className="flex items-center gap-2">
                  {speechSupported && (
                    <button
                      onClick={handleToggleNarration}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                        isSpeaking
                          ? 'bg-rose-950/90 border-rose-400 text-rose-200'
                          : 'bg-indigo-950/90 border-indigo-400/50 text-indigo-200 hover:bg-indigo-900'
                      }`}
                    >
                      {isSpeaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isSpeaking ? 'Stop Audio Narration' : 'Listen (Voice Narration)'}</span>
                    </button>
                  )}
                </div>
              </div>

              <h1 className="font-serif text-2xl sm:text-4xl font-black text-amber-100 leading-tight mb-3">
                {activeChapter.title}
              </h1>
              <p className="text-sm sm:text-base text-amber-200 font-serif italic leading-relaxed mb-4">
                {activeChapter.introduction}
              </p>

              {/* Progress Strip across 10 Chapters */}
              <div className="w-full h-2 rounded-full bg-stone-950/80 border border-amber-500/20 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300"
                  style={{ width: `${(activeChapter.chapterNumber / chapters.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Progressive 3D Story Scene Illustration 1 (Text ALWAYS stays visible even while image loads) */}
            <div className="rounded-3xl overflow-hidden border border-amber-500/35 bg-stone-900/90 shadow-2xl">
              <div className="relative h-56 sm:h-72 w-full bg-stone-900">
                {!heroImgLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-amber-300/70 font-serif animate-pulse">
                    Loading 3D Story Scene for Chapter {activeChapter.chapterNumber}...
                  </div>
                )}
                <img
                  src={activeChapter.illustration}
                  alt={activeChapter.title}
                  onLoad={() => setHeroImgLoaded(true)}
                  className={`w-full h-full object-cover transition-opacity duration-500 ${
                    heroImgLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
              <div className="px-4 py-2 bg-stone-950/90 text-[11px] text-amber-300/80 font-serif flex items-center justify-between">
                <span>🎨 Original 3D Illustration — {theme.name} Chronicle</span>
                <span>{activeChapter.importantPlaces[0]}</span>
              </div>
            </div>

            {/* Readable Story Paragraphs Section */}
            <div className="gold-card p-6 sm:p-8 space-y-5">
              {activeChapter.paragraphs.map((para, idx) => (
                <React.Fragment key={idx}>
                  <p className="text-sm sm:text-base md:text-[17px] text-stone-100 leading-relaxed font-sans">
                    {para}
                  </p>

                  {/* Insert Secondary 3D Scene Between Paragraphs 1 and 2 */}
                  {idx === 0 && (
                    <div className="my-4 rounded-2xl overflow-hidden border border-amber-500/25 bg-stone-950/70 grid grid-cols-1 sm:grid-cols-2 items-center gap-4 p-4">
                      <div className="relative h-40 rounded-xl overflow-hidden bg-stone-900">
                        <img
                          src={chapters[(chapterIndex + 1) % chapters.length].illustration}
                          alt="Contextual 3D scene"
                          loading="lazy"
                          onLoad={() => setSecondaryImgLoaded(true)}
                          className={`w-full h-full object-cover transition-opacity duration-500 ${
                            secondaryImgLoaded ? 'opacity-100' : 'opacity-60'
                          }`}
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                          <Compass className="w-4 h-4" />
                          <span>Key Places & Events</span>
                        </div>
                        <ul className="text-xs text-amber-100/90 space-y-1">
                          {activeChapter.mainEvents.map((ev, eIdx) => (
                            <li key={eIdx}>• {ev}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {activeChapter.importantPlaces.map((pl) => (
                            <span
                              key={pl}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-900 border border-amber-500/25 text-[10px] text-amber-300"
                            >
                              <MapPin className="w-2.5 h-2.5" />
                              {pl}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Figures, Interesting Facts, Significance & Knowledge Recap */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Characters & Places */}
              <div className="rounded-2xl bg-stone-900/90 border border-amber-500/25 p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-sm">
                  <Users className="w-4 h-4" />
                  <span>Important Personalities</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeChapter.characters.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-full bg-amber-950/70 border border-amber-500/35 text-xs text-amber-100 font-semibold"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-amber-500/15">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1.5">
                    <Lightbulb className="w-4 h-4" />
                    <span>Interesting Facts</span>
                  </div>
                  <ul className="text-xs text-stone-300 space-y-1.5 leading-relaxed">
                    {activeChapter.interestingFacts.map((f, fIdx) => (
                      <li key={fIdx}>✦ {f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Moral / Significance + Recap */}
              <div className="rounded-2xl bg-stone-900/90 border border-amber-500/25 p-5 space-y-3">
                <div className="p-3.5 rounded-xl bg-amber-950/60 border border-amber-400/40">
                  <div className="text-[11px] uppercase tracking-wider font-bold text-amber-400 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Moral / Historical Significance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-100 font-serif italic leading-relaxed">
                    “{activeChapter.moralOrSignificance}”
                  </p>
                </div>

                <div>
                  <div className="text-xs font-bold text-sky-300 mb-1.5">📌 Chapter Knowledge Recap</div>
                  <ul className="text-xs text-stone-200 space-y-1.5">
                    {activeChapter.recap.map((pt, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Navigation Controls: Previous / Back to List / Complete & Next */}
            <div className="gold-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={handlePrevious}
                disabled={chapterIndex === 0}
                className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-40 border border-amber-500/30 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Chapter</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  stopNarration();
                  setViewMode('list');
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 text-xs font-bold transition"
              >
                Chapter List ({completedSet.size}/{chapters.length})
              </button>

              <button
                onClick={handleNextAndComplete}
                className="btn-royal-gold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-lg"
              >
                <span>
                  {chapterIndex + 1 < chapters.length
                    ? 'Complete & Next Chapter'
                    : 'Finish Story Collection'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        )}
      </main>
    </div>
  );
};
