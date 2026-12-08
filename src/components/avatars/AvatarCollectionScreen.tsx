import React, { useState, useEffect } from 'react';
import { AVATARS_3D_CATALOG, Avatar3DDefinition, getAvatar3DById } from '../../data/avatars3dCatalog';
import { economyAndStateService } from '../../services/economyAndStateService';
import { Avatar3DCanvas, AvatarViewAngle } from './Avatar3DCanvas';
import { AvatarAnimState } from './buildAvatar3DMesh';
import { renderAvatarThumbnail } from './avatarThumbCache';
import { soundManager } from '../../audio/soundManager';
import confetti from 'canvas-confetti';
import {
  Lock,
  CheckCircle2,
  Coins,
  Gem,
  Sparkles,
  RotateCw,
  ShoppingBag,
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';

interface AvatarCollectionScreenProps {
  quality?: 'low' | 'medium' | 'high';
  onBack: () => void;
  onOpenTreasure?: () => void;
}

export const AvatarCollectionScreen: React.FC<AvatarCollectionScreenProps> = ({
  quality = 'high',
  onBack,
  onOpenTreasure
}) => {
  const [acct, setAcct] = useState(() => economyAndStateService.getAccount());
  const [inspectedId, setInspectedId] = useState<string>(() => acct.avatars.selectedAvatarId || 'royal_explorer');
  const [animMode, setAnimMode] = useState<AvatarAnimState>('idle');
  const [viewAngle, setViewAngle] = useState<AvatarViewAngle>('front');
  const [confirmAvatar, setConfirmAvatar] = useState<Avatar3DDefinition | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});

  useEffect(() => {
    const cur = economyAndStateService.getAccount();
    if (cur.accountKey && cur.accountKey !== 'acct_guest') {
      economyAndStateService.loadAccount(cur.accountKey, cur.playerName, cur.email);
    }
    return economyAndStateService.subscribe(() => {
      setAcct(economyAndStateService.getAccount());
    });
  }, []);

  // Generate 3D snapshots once cleanly via shared offscreen WebGL renderer
  useEffect(() => {
    const map: Record<string, string> = {};
    for (const def of AVATARS_3D_CATALOG) {
      const url = renderAvatarThumbnail(def);
      if (url) map[def.id] = url;
    }
    setThumbs(map);
  }, []);

  const inspectedDef = getAvatar3DById(inspectedId);
  const unlockedSet = new Set(acct.avatars.unlockedAvatarIds || ['royal_explorer']);
  const isInspectedUnlocked = unlockedSet.has(inspectedDef.id);
  const isInspectedSelected = acct.avatars.selectedAvatarId === inspectedDef.id;

  const canAfford = (def: Avatar3DDefinition) => {
    if (def.costCoins > 0) return acct.wallet.coins >= def.costCoins;
    if (def.costDiamonds > 0) return acct.wallet.diamonds >= def.costDiamonds;
    return true;
  };

  const handleSelectUnlocked = async (def: Avatar3DDefinition) => {
    if (!unlockedSet.has(def.id)) {
      soundManager.playWrongAnswer();
      setFeedbackMsg({ ok: false, text: `${def.name} is locked! Unlock it first (${def.unlockRequirement}).` });
      return;
    }
    setInspectedId(def.id);
    setAnimMode('select');
    soundManager.playLevelStart();
    await economyAndStateService.selectAvatar(def.id);
    setFeedbackMsg({ ok: true, text: `${def.name} equipped as your active 3D Explorer!` });
    setTimeout(() => setAnimMode('idle'), 1800);
  };

  const handleConfirmPurchase = async () => {
    if (!confirmAvatar || busy) return;
    setBusy(true);
    const target = confirmAvatar;
    setConfirmAvatar(null);

    const res = await economyAndStateService.purchaseAvatar(target.id);
    setBusy(false);

    if (res.success) {
      setInspectedId(target.id);
      setAnimMode('unlock');
      soundManager.playTreasureUnlock();
      confetti({
        particleCount: 80,
        spread: 85,
        origin: { y: 0.55 },
        colors: ['#FACC15', '#22D3EE', '#F59E0B', '#A855F7']
      });
      setFeedbackMsg({ ok: true, text: `🎉 Unlocked & Selected: ${target.name}!` });
      setTimeout(() => setAnimMode('victory'), 2000);
      setTimeout(() => setAnimMode('idle'), 4000);
    } else {
      soundManager.playWrongAnswer();
      setFeedbackMsg({ ok: false, text: res.message });
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col gap-6 pb-28 sm:pb-24 px-3 sm:px-4 pt-4 animate-fadeIn select-none">
      {/* Purchase Confirmation Modal */}
      {confirmAvatar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="gold-card max-w-md w-full p-6 text-center space-y-4 shadow-2xl border-amber-400/50">
            <div className="text-4xl">{confirmAvatar.icon}</div>
            <h3 className="font-serif text-xl font-black text-amber-100">
              Unlock {confirmAvatar.name}?
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              {confirmAvatar.description}
            </p>
            <div className="py-2.5 px-4 rounded-xl bg-stone-950/90 border border-amber-500/30 inline-flex items-center gap-2 font-mono font-bold text-sm">
              {confirmAvatar.costCoins > 0 ? (
                <>
                  <Coins className="w-4 h-4 text-yellow-400" />
                  <span className="text-yellow-300">{confirmAvatar.costCoins.toLocaleString()} Coins</span>
                </>
              ) : (
                <>
                  <Gem className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-300">{confirmAvatar.costDiamonds} Diamonds</span>
                </>
              )}
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setConfirmAvatar(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPurchase}
                disabled={busy || !canAfford(confirmAvatar)}
                className="btn-royal-gold px-6 py-2.5 rounded-xl text-xs font-black shadow-lg disabled:opacity-50"
              >
                {busy ? 'Unlocking...' : 'Confirm Purchase'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header & Dual Currency Balance */}
      <div className="gold-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundManager.playBackReturn();
              onBack();
            }}
            className="px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/30 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <div>
            <h1 className="font-serif text-xl sm:text-3xl font-black text-gold-gradient flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-amber-400" />
              <span>3D Avatar Collection (15 Heroes)</span>
            </h1>
            <p className="text-xs text-amber-200/75">
              {unlockedSet.size} / {AVATARS_3D_CATALOG.length} Ready-Made 3D Avatars Unlocked • Drag 3D stage to inspect 360°
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="px-3.5 py-2 rounded-xl bg-stone-950/90 border border-yellow-500/40 flex items-center gap-2">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="font-mono font-black text-sm text-yellow-300">{acct.wallet.coins.toLocaleString()} Coins</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-stone-950/90 border border-cyan-500/40 flex items-center gap-2">
            <Gem className="w-4 h-4 text-cyan-400" />
            <span className="font-mono font-black text-sm text-cyan-300">{acct.wallet.diamonds} Diamonds</span>
          </div>
          {onOpenTreasure && (
            <button
              onClick={() => {
                soundManager.playClick();
                onOpenTreasure();
              }}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold transition"
            >
              Earn More via Treasure Hunt
            </button>
          )}
        </div>
      </div>

      {feedbackMsg && (
        <div
          className={`px-4 py-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg animate-fadeIn ${
            feedbackMsg.ok
              ? 'bg-emerald-950/85 border-emerald-400/50 text-emerald-200'
              : 'bg-rose-950/85 border-rose-400/50 text-rose-200'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg.text}</span>
        </div>
      )}

      {/* Large 3D Inspection & Action Stage */}
      <div className="gold-card p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Live Interactive Three.js Full-Body 3D Stage */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full h-72 sm:h-80 rounded-2xl bg-gradient-to-b from-stone-900 via-stone-950 to-amber-950/35 border border-amber-500/35 relative overflow-hidden shadow-inner">
            <Avatar3DCanvas
              avatarId={inspectedDef.id}
              animation={animMode}
              viewAngle={viewAngle}
              quality={quality}
              interactive={true}
              className="w-full h-full"
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/80 border border-amber-500/30 text-[10px] font-mono text-amber-300 capitalize">
              {inspectedDef.rarity} • Drag to Rotate
            </div>
            {isInspectedSelected && (
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold flex items-center gap-1 shadow">
                <CheckCircle2 className="w-3 h-3" />
                <span>Equipped</span>
              </div>
            )}
          </div>

          {/* Camera Angles + Animation Controls */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 mt-3">
            <div className="flex gap-1">
              {(['front', 'side', 'back', 'turntable'] as AvatarViewAngle[]).map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    soundManager.playClick();
                    setViewAngle(v);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold capitalize border transition flex items-center gap-1 ${
                    viewAngle === v
                      ? 'bg-amber-500 text-stone-950 border-amber-300'
                      : 'bg-stone-900 text-stone-300 border-stone-700'
                  }`}
                >
                  {v === 'turntable' && <RotateCw className="w-3 h-3" />}
                  <span>{v === 'turntable' ? '360°' : v}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-1">
              {(['idle', 'walk', 'run', 'victory'] as AvatarAnimState[]).map((a) => (
                <button
                  key={a}
                  onClick={() => {
                    soundManager.playClick();
                    setAnimMode(a);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold capitalize border transition ${
                    animMode === a
                      ? 'bg-indigo-500 text-white border-indigo-300'
                      : 'bg-stone-900 text-stone-300 border-stone-700'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Avatar Details + Select / Purchase Action */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold">
              <span>{inspectedDef.icon}</span>
              <span>{inspectedDef.title}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-amber-100">
              {inspectedDef.name}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {inspectedDef.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800">
                <span className="text-[10px] text-stone-400 uppercase block">Build & Pose</span>
                <span className="font-bold text-amber-200 capitalize">{inspectedDef.bodyBuild} Stance</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800">
                <span className="text-[10px] text-stone-400 uppercase block">Signature Gear</span>
                <span className="font-bold text-amber-200 capitalize">
                  {inspectedDef.accessoryType.replace('_', ' & ')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-stone-400 uppercase block">Status</span>
                <span className={`font-bold ${isInspectedUnlocked ? 'text-emerald-300' : 'text-amber-300'}`}>
                  {isInspectedSelected
                    ? 'Active in Game'
                    : isInspectedUnlocked
                    ? 'Unlocked (Ready)'
                    : inspectedDef.unlockRequirement}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-amber-500/20">
            {isInspectedUnlocked ? (
              <button
                onClick={() => handleSelectUnlocked(inspectedDef)}
                disabled={isInspectedSelected}
                className={`px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2 transition ${
                  isInspectedSelected
                    ? 'bg-emerald-950/70 border border-emerald-400/50 text-emerald-300 cursor-default'
                    : 'btn-royal-gold shadow-xl'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isInspectedSelected ? 'Selected & Appearing Bottom-Left' : `Select ${inspectedDef.name}`}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  soundManager.playClick();
                  if (!canAfford(inspectedDef)) {
                    setFeedbackMsg({
                      ok: false,
                      text: `Insufficient balance for ${inspectedDef.name} (${inspectedDef.unlockRequirement}). Play levels & open Treasure Chests!`
                    });
                    soundManager.playWrongAnswer();
                    return;
                  }
                  setConfirmAvatar(inspectedDef);
                }}
                className="btn-royal-gold px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2 shadow-xl"
              >
                {inspectedDef.costDiamonds > 0 ? (
                  <>
                    <Gem className="w-4 h-4 text-cyan-950" />
                    <span>Unlock for {inspectedDef.costDiamonds} Diamonds</span>
                  </>
                ) : (
                  <>
                    <Coins className="w-4 h-4 text-amber-950" />
                    <span>Unlock for {inspectedDef.costCoins.toLocaleString()} Coins</span>
                  </>
                )}
              </button>
            )}

            <span className="text-[11px] text-amber-200/70 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Purchases saved permanently to your account
            </span>
          </div>
        </div>
      </div>

      {/* All 15 Ready-Made 3D Avatars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {AVATARS_3D_CATALOG.map((def) => {
          const isUnlocked = unlockedSet.has(def.id);
          const isSelected = acct.avatars.selectedAvatarId === def.id;
          const isInspecting = inspectedId === def.id;
          const thumbUrl = thumbs[def.id];

          return (
            <div
              key={def.id}
              onClick={() => {
                soundManager.playClick();
                setInspectedId(def.id);
              }}
              className={`rounded-2xl p-3.5 border cursor-pointer transition-all flex flex-col justify-between gap-3 bg-stone-900/90 shadow-xl hover:scale-[1.02] ${
                isSelected
                  ? 'border-emerald-400 ring-2 ring-emerald-400/30'
                  : isInspecting
                  ? 'border-amber-400'
                  : 'border-amber-500/20 hover:border-amber-400/50'
              }`}
            >
              {/* 3D Avatar Preview Box */}
              <div>
                <div className="relative h-44 rounded-xl bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 border border-amber-500/20 overflow-hidden flex items-center justify-center mb-2.5">
                  {thumbUrl ? (
                    <img
                      src={thumbUrl}
                      alt={def.name}
                      className={`h-full w-auto object-contain transition ${
                        isUnlocked ? '' : 'brightness-75 contrast-110'
                      }`}
                      draggable={false}
                    />
                  ) : (
                    <span className="text-5xl">{def.icon}</span>
                  )}

                  {/* Lock / Unlocked / Selected Badge */}
                  <div className="absolute top-2 left-2">
                    {isSelected ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-black shadow">
                        ACTIVE
                      </span>
                    ) : isUnlocked ? (
                      <span className="px-2 py-0.5 rounded-full bg-stone-800/90 border border-emerald-400/40 text-emerald-300 text-[9px] font-bold">
                        UNLOCKED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-stone-950/90 border border-stone-700 text-stone-300 text-[9px] font-bold flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5 text-amber-400" />
                        <span>LOCKED</span>
                      </span>
                    )}
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-stone-950/90 border border-amber-500/30 text-[10px] font-mono font-bold">
                    {def.costCoins === 0 && def.costDiamonds === 0 ? (
                      <span className="text-emerald-300">FREE</span>
                    ) : def.costCoins > 0 ? (
                      <span className="text-yellow-300">{def.costCoins.toLocaleString()} 🪙</span>
                    ) : (
                      <span className="text-cyan-300">{def.costDiamonds} 💎</span>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-sm font-black text-amber-100 leading-snug">
                  {def.name}
                </h3>
                <p className="text-[11px] text-stone-400 mt-0.5 line-clamp-2 leading-relaxed">
                  {def.description}
                </p>
              </div>

              {/* Card Action Button */}
              {isUnlocked ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectUnlocked(def);
                  }}
                  disabled={isSelected}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                    isSelected
                      ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 cursor-default'
                      : 'bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200'
                  }`}
                >
                  {isSelected ? 'Selected ✓' : 'Select'}
                </button>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectedId(def.id);
                    if (!canAfford(def)) {
                      soundManager.playWrongAnswer();
                      setFeedbackMsg({
                        ok: false,
                        text: `Need ${
                          def.costDiamonds > 0 ? `${def.costDiamonds} Diamonds` : `${def.costCoins} Coins`
                        } to unlock ${def.name}.`
                      });
                      return;
                    }
                    soundManager.playClick();
                    setConfirmAvatar(def);
                  }}
                  className="w-full py-2 rounded-xl text-xs font-black btn-royal-gold shadow"
                >
                  Purchase ({def.costCoins > 0 ? `${def.costCoins} 🪙` : `${def.costDiamonds} 💎`})
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
