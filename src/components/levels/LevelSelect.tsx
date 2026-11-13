import React from 'react';
import { AdventureWorld, LevelData, PlayerStats } from '../../types/game';
import { generateLevelsForWorld } from '../../data/worlds';
import { Star, Lock, Play, ArrowLeft, Award } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

interface LevelSelectProps {
  world: AdventureWorld;
  playerStats: PlayerStats;
  onSelectLevel: (level: LevelData) => void;
  onBack: () => void;
}

export const LevelSelect: React.FC<LevelSelectProps> = ({
  world,
  playerStats,
  onSelectLevel,
  onBack
}) => {
  const levels = generateLevelsForWorld(world.id).map(lvl => {
    const key = `${world.id}_level_${lvl.levelNumber}`;
    const progress = playerStats.levelProgress[key];
    const isUnlocked = lvl.levelNumber === 1 || !!progress || !!playerStats.levelProgress[`${world.id}_level_${lvl.levelNumber - 1}`]?.completed;
    return {
      ...lvl,
      isUnlocked,
      highScore: progress?.highScore || 0,
      starsEarned: progress?.stars || 0,
      completed: progress?.completed || false
    };
  });

  const handleStart = (level: LevelData) => {
    if (!level.isUnlocked) {
      soundManager.playWrongAnswer();
      return;
    }
    soundManager.playClick();
    onSelectLevel(level);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="gold-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-2xl font-bold text-gold-gradient">
              {world.name} – Level Selection
            </h1>
            <p className="text-xs text-amber-200/70">{world.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-xs font-bold text-amber-300">
          <span>🧀 Total Cheese: {playerStats.cheeseCount}</span>
        </div>
      </div>

      {/* Levels Map Pathway */}
      <div className="flex flex-col gap-4">
        {levels.map((lvl) => {
          return (
            <div
              key={lvl.levelNumber}
              onClick={() => handleStart(lvl)}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-wrap items-center justify-between gap-4 ${
                lvl.isUnlocked
                  ? 'gold-card cursor-pointer hover:border-amber-400 hover:scale-[1.01]'
                  : 'bg-slate-950/60 border-slate-800 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Level Number Badge */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center font-serif text-xl font-black border ${
                    lvl.isUnlocked
                      ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-stone-950 border-amber-300 shadow-lg'
                      : 'bg-slate-900 text-slate-500 border-slate-700'
                  }`}
                >
                  {lvl.levelNumber}
                </div>

                <div>
                  <h3 className="font-serif text-lg font-bold text-amber-100 flex items-center gap-2">
                    <span>{lvl.title}</span>
                    {lvl.completed && (
                      <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded-full font-sans font-bold">
                        Completed
                      </span>
                    )}
                  </h3>

                  <div className="flex items-center gap-3 text-xs text-amber-200/60 mt-1">
                    <span>Difficulty: <span className="text-amber-400 font-semibold">{lvl.difficulty}</span></span>
                    <span>•</span>
                    <span>{lvl.questionCount} Questions</span>
                    {lvl.highScore > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-yellow-300 font-bold">High: {lvl.highScore} pts</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Stars & Launch Button */}
              <div className="flex items-center gap-4">
                {/* Star rating */}
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map(s => (
                    <Star
                      key={s}
                      className={`w-5 h-5 ${
                        s <= lvl.starsEarned
                          ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_#FACC15]'
                          : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>

                {lvl.isUnlocked ? (
                  <button className="btn-royal-gold px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Quest</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Locked</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
