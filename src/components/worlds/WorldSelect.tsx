import React, { useState } from 'react';
import { ADVENTURE_WORLDS } from '../../data/worlds';
import { AdventureWorld, PlayerStats } from '../../types/game';
import { WorldViewer3D } from '../3d/WorldViewer3D';
import { Lock, Unlock, Play, ChevronRight, Award, Compass } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

interface WorldSelectProps {
  playerStats: PlayerStats;
  onSelectWorld: (world: AdventureWorld) => void;
  onBack: () => void;
}

export const WorldSelect: React.FC<WorldSelectProps> = ({
  playerStats,
  onSelectWorld,
  onBack
}) => {
  const [selectedWorld, setSelectedWorld] = useState<AdventureWorld>(ADVENTURE_WORLDS[0]);

  const handleWorldClick = (world: AdventureWorld) => {
    soundManager.playClick();
    setSelectedWorld(world);
  };

  const handleEnterWorld = (world: AdventureWorld) => {
    const isUnlocked = playerStats.unlockedWorlds.includes(world.id) || world.id === 'world_ancient_india';
    if (!isUnlocked) {
      soundManager.playWrongAnswer();
      return;
    }
    soundManager.playClick();
    onSelectWorld(world);
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 gold-card p-6">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-amber-400" />
            <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-gold-gradient">
              3D Adventure Worlds
            </h1>
          </div>
          <p className="text-xs md:text-sm text-amber-200/70 mt-1">
            Choose an immersive historical world to explore with Tom and Jerry.
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 text-xs md:text-sm"
        >
          Back to Menu
        </button>
      </div>

      {/* Featured 3D World Stage */}
      <div className="gold-card p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="w-full md:w-3/5">
          <WorldViewer3D worldKey={selectedWorld.visualModelKey} height="280px" />
        </div>

        <div className="w-full md:w-2/5 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedWorld.themeColor }} />
              <span className="text-xs font-serif uppercase tracking-wider text-amber-400 font-bold">
                {selectedWorld.subtitle}
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold text-amber-100 mb-2">
              {selectedWorld.name}
            </h2>

            <p className="text-xs md:text-sm text-amber-100/80 leading-relaxed mb-4">
              {selectedWorld.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-amber-300 font-bold mb-6">
              <span className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                5 Challenging Levels
              </span>
              <span className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20">
                Tom & Jerry Animated
              </span>
            </div>
          </div>

          <button
            onClick={() => handleEnterWorld(selectedWorld)}
            className="btn-royal-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-xl"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Enter {selectedWorld.name}</span>
          </button>
        </div>
      </div>

      {/* 9 Worlds Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADVENTURE_WORLDS.map((world, idx) => {
          const isUnlocked = playerStats.unlockedWorlds.includes(world.id) || idx === 0;
          const isSelected = selectedWorld.id === world.id;

          return (
            <div
              key={world.id}
              onClick={() => handleWorldClick(world)}
              className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-950/70 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)] scale-[1.02]'
                  : 'bg-slate-900/80 border-amber-500/20 hover:border-amber-400/50 hover:bg-slate-800/80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-amber-500">
                    WORLD {idx + 1}
                  </span>
                  {isUnlocked ? (
                    <span className="p-1 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-400 text-xs">
                      <Unlock className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="p-1 rounded-full bg-slate-800 border border-slate-600 text-slate-400 text-xs">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-bold text-amber-100 mb-1">
                  {world.name}
                </h3>
                <p className="text-xs text-amber-200/60 line-clamp-2 mb-3">
                  {world.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-amber-500/10 text-xs">
                <span className="text-amber-300/80">{world.totalLevels} Quests</span>
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
