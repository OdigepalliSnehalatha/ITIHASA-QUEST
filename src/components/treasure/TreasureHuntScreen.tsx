import React, { useState, useEffect } from 'react';
import {
  economyAndStateService,
  TreasureChest,
  TreasureRarity
} from '../../services/economyAndStateService';
import { Chest3DCanvas } from './Chest3DCanvas';
import { soundManager } from '../../audio/soundManager';
import confetti from 'canvas-confetti';
import {
  Coins,
  Gem,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Compass,
  Map,
  KeyRound,
  Award,
  Wallet,
  Lock,
  ShoppingBag
} from 'lucide-react';

interface TreasureHuntScreenProps {
  initialTab?: 'vault' | 'missions' | 'relics' | 'wallet';
  onBack: () => void;
  onOpenAvatarShop?: () => void;
}

const RARITY_STYLES: Record<TreasureRarity, { badge: string; border: string; label: string }> = {
  common: {
    badge: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    border: 'border-amber-500/35',
    label: 'Common Chest'
  },
  rare: {
    badge: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    border: 'border-sky-400/45',
    label: 'Rare Chest'
  },
  epic: {
    badge: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
    border: 'border-purple-400/50',
    label: 'Epic Chest'
  },
  legendary: {
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-300/60',
    border: 'border-yellow-400/65 shadow-[0_0_24px_rgba(250,204,21,0.25)]',
    label: 'Legendary Chest'
  }
};

export const TreasureHuntScreen: React.FC<TreasureHuntScreenProps> = ({
  initialTab = 'vault',
  onBack,
  onOpenAvatarShop
}) => {
  const [acct, setAcct] = useState(() => economyAndStateService.getAccount());
  const missions = economyAndStateService.getMissions();
  const [tab, setTab] = useState<'vault' | 'missions' | 'relics' | 'wallet'>(initialTab);
  const [selectedChestId, setSelectedChestId] = useState<string | null>(null);
  const [openingAnim, setOpeningAnim] = useState(false);
  const [justOpenedReward, setJustOpenedReward] = useState<{
    chest: TreasureChest;
    coins: number;
    diamonds: number;
    collectible?: string | null;
  } | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    const cur = economyAndStateService.getAccount();
    if (cur.accountKey && cur.accountKey !== 'acct_guest') {
      economyAndStateService.loadAccount(cur.accountKey, cur.playerName, cur.email);
    }
    return economyAndStateService.subscribe(() => {
      setAcct(economyAndStateService.getAccount());
    });
  }, []);

  const chests = acct.treasure?.chests || [];
  const unclaimedChests = chests.filter((c) => !c.claimed);
  const claimedChests = chests.filter((c) => c.claimed);
  const activeChest: TreasureChest | null =
    chests.find((c) => c.id === selectedChestId) || unclaimedChests[0] || chests[0] || null;

  const handleOpenChest = async (chest: TreasureChest) => {
    if (chest.claimed || openingAnim) return;
    setSelectedChestId(chest.id);
    setOpeningAnim(true);
    setStatusNotice(null);
    soundManager.playClick();

    // Short suspenseful rattle before server atomic claim
    await new Promise((r) => setTimeout(r, 420));
    const res = await economyAndStateService.openTreasureChest(chest.id);
    setOpeningAnim(false);

    if (!res.success || !res.reward || !res.chest) {
      soundManager.playWrongAnswer();
      setStatusNotice(res.message || 'Chest could not be opened.');
      return;
    }

    soundManager.playTreasureUnlock();
    confetti({
      particleCount: 85,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#FACC15', '#22D3EE', '#F59E0B', '#10B981']
    });
    setJustOpenedReward({
      chest: res.chest,
      coins: res.reward.coins,
      diamonds: res.reward.diamonds,
      collectible: res.reward.collectible
    });
  };

  const handleClaimMission = async (missionId: string) => {
    const res = await economyAndStateService.claimTreasureMission(missionId);
    if (res.success) {
      soundManager.playTreasureUnlock();
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.7 } });
      setStatusNotice('Mission reward credited to your Coin & Diamond wallet!');
    } else {
      soundManager.playWrongAnswer();
      setStatusNotice(res.message || 'Mission not ready to claim.');
    }
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col gap-6 pb-28 sm:pb-24 px-3 sm:px-4 pt-4 animate-fadeIn select-none">
      {/* Header & Live Dual Currency Wallet Strip */}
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
              <span>💎 ITIHASA Treasure Hunt & Wallet</span>
            </h1>
            <p className="text-xs text-amber-200/75">
              {unclaimedChests.length} Unopened Chest{unclaimedChests.length === 1 ? '' : 's'} Ready • Ancient Maps, Keys & Relics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="px-3.5 py-2 rounded-xl bg-stone-950/90 border border-yellow-500/40 flex items-center gap-2">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="font-mono font-black text-sm text-yellow-300">
              {acct.wallet.coins.toLocaleString()} Coins
            </span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-stone-950/90 border border-cyan-500/40 flex items-center gap-2">
            <Gem className="w-4 h-4 text-cyan-400" />
            <span className="font-mono font-black text-sm text-cyan-300">
              {acct.wallet.diamonds} Diamonds
            </span>
          </div>
          {onOpenAvatarShop && (
            <button
              onClick={() => {
                soundManager.playClick();
                onOpenAvatarShop();
              }}
              className="btn-royal-gold px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Avatar Shop</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'vault', label: `Treasure Vault (${unclaimedChests.length})`, icon: <Sparkles className="w-4 h-4" /> },
          { id: 'missions', label: 'Treasure Missions', icon: <Compass className="w-4 h-4" /> },
          { id: 'relics', label: `Relics & Maps (${acct.treasure?.collectibles?.length || 0})`, icon: <Map className="w-4 h-4" /> },
          { id: 'wallet', label: 'Wallet & History', icon: <Wallet className="w-4 h-4" /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => {
              soundManager.playClick();
              setTab(t.id as typeof tab);
            }}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition ${
              tab === t.id
                ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-lg'
                : 'bg-stone-900/90 text-amber-200 border-amber-500/25 hover:bg-stone-800'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {statusNotice && (
        <div className="px-4 py-3 rounded-2xl bg-amber-950/80 border border-amber-400/50 text-amber-100 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{statusNotice}</span>
        </div>
      )}

      {/* TAB 1: 3D TREASURE VAULT */}
      {tab === 'vault' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Interactive 3D Chest Showcase */}
          <div className="gold-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full h-64 rounded-2xl bg-gradient-to-b from-stone-900 via-stone-950 to-amber-950/35 border border-amber-500/35 relative overflow-hidden flex items-center justify-center">
                {activeChest ? (
                  <Chest3DCanvas
                    rarity={activeChest.rarity}
                    isOpen={activeChest.claimed}
                    opening={openingAnim}
                    className="w-full h-full"
                  />
                ) : (
                  <div className="text-center p-6">
                    <div className="text-5xl mb-2">🗺️</div>
                    <p className="text-xs text-amber-200">No chests yet — complete Level 1 to unlock one!</p>
                  </div>
                )}
                {activeChest && (
                  <div
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase ${
                      RARITY_STYLES[activeChest.rarity].badge
                    }`}
                  >
                    {RARITY_STYLES[activeChest.rarity].label}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {activeChest ? (
                <>
                  <div>
                    <span className="text-xs font-mono text-amber-300/80 uppercase">
                      Earned From: {activeChest.source}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-black text-amber-100 mt-1">
                      {activeChest.title}
                    </h2>
                  </div>

                  {justOpenedReward && justOpenedReward.chest.id === activeChest.id ? (
                    <div className="p-4 rounded-2xl bg-emerald-950/75 border border-emerald-400/50 space-y-2 animate-fadeIn">
                      <div className="text-sm font-black text-emerald-300 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        <span>Treasure Claimed & Added to Wallet!</span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm font-mono font-bold">
                        <span className="px-3 py-1 rounded-xl bg-stone-950 border border-yellow-500/40 text-yellow-300">
                          +{justOpenedReward.coins} Coins 🪙
                        </span>
                        {justOpenedReward.diamonds > 0 && (
                          <span className="px-3 py-1 rounded-xl bg-stone-950 border border-cyan-500/40 text-cyan-300">
                            +{justOpenedReward.diamonds} Diamonds 💎
                          </span>
                        )}
                        {justOpenedReward.collectible && (
                          <span className="px-3 py-1 rounded-xl bg-stone-950 border border-purple-500/40 text-purple-200">
                            🏺 Relic: {justOpenedReward.collectible}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : activeChest.claimed && activeChest.reward ? (
                    <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-500/30 space-y-1.5">
                      <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Chest Already Opened & Claimed
                      </span>
                      <p className="text-xs text-stone-300">
                        Yielded +{activeChest.reward.coins} Coins
                        {activeChest.reward.diamonds ? `, +${activeChest.reward.diamonds} Diamonds` : ''}
                        {activeChest.reward.collectible ? `, Relic: ${activeChest.reward.collectible}` : ''}.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                        Tap <strong>Open Treasure</strong> below to break the ancient seal and claim coins, glowing diamonds, and rare heritage relics directly into your persistent wallet.
                      </p>
                      <button
                        onClick={() => handleOpenChest(activeChest)}
                        disabled={openingAnim}
                        className="btn-royal-gold px-7 py-3.5 rounded-2xl text-sm font-black flex items-center gap-2 shadow-xl hover:scale-[1.02] active:scale-95 transition"
                      >
                        <KeyRound className="w-4 h-4" />
                        <span>{openingAnim ? 'Opening Seal...' : 'Open Treasure'}</span>
                      </button>
                    </div>
                  )}
                </>
              ) : null}

              {unclaimedChests.length === 0 && (
                <div className="p-4 rounded-2xl bg-stone-950/85 border border-amber-500/25 text-xs text-amber-100/90 space-y-1.5">
                  <span className="font-bold text-amber-300 block">How to Earn More Treasure Chests:</span>
                  <p>• <strong>Common Chests:</strong> Clear regular Adventure Levels across any of the 11 themes.</p>
                  <p>• <strong>Rare Chests:</strong> Achieve 80–89% accuracy or complete even-numbered levels.</p>
                  <p>• <strong>Epic Chests:</strong> Hit 100% accuracy or complete every 5th milestone level with 80%+.</p>
                  <p>• <strong>Legendary Chests:</strong> Defeat 15-Question Boss Challenges every 10th level!</p>
                </div>
              )}
            </div>
          </div>

          {/* All Chests List (Pending + Claimed) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chests.map((ch) => {
              const st = RARITY_STYLES[ch.rarity];
              return (
                <div
                  key={ch.id}
                  onClick={() => setSelectedChestId(ch.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition bg-stone-900/90 flex flex-col justify-between gap-3 ${
                    selectedChestId === ch.id ? 'ring-2 ring-amber-400 ' : ''
                  }${st.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${st.badge}`}>
                        {st.label}
                      </span>
                      {ch.claimed ? (
                        <span className="text-[10px] font-bold text-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Claimed
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-yellow-300 animate-pulse">Ready to Open!</span>
                      )}
                    </div>
                    <h3 className="font-serif text-base font-bold text-amber-100">{ch.title}</h3>
                    <p className="text-xs text-stone-400 mt-0.5">{ch.source}</p>
                  </div>

                  {ch.claimed && ch.reward ? (
                    <div className="text-xs font-mono text-stone-300 pt-2 border-t border-stone-800">
                      Rewarded: {ch.reward.coins} 🪙{ch.reward.diamonds ? ` • ${ch.reward.diamonds} 💎` : ''}
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenChest(ch);
                      }}
                      className="w-full py-2 rounded-xl btn-royal-gold text-xs font-black"
                    >
                      Open Treasure
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: TREASURE HUNT MISSIONS */}
      {tab === 'missions' && (
        <div className="gold-card p-5 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="font-serif text-lg font-bold text-amber-200">
                Interactive Treasure Hunt Missions
              </h2>
              <p className="text-xs text-stone-400">
                Each mission grants verified Coins and Diamonds once completed—protected against duplicate claims.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {missions.map((m) => {
              const progress = Math.min(m.target, Number(acct.treasure?.metrics?.[m.metric] || 0));
              const claimed = acct.treasure?.claimedMissions?.includes(m.id);
              const ready = progress >= m.target && !claimed;
              const pct = Math.round((progress / Math.max(1, m.target)) * 100);
              return (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-stone-950/85 border border-amber-500/25 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 space-y-1.5">
                    <h3 className="font-serif text-sm font-bold text-amber-100">{m.title}</h3>
                    <p className="text-xs text-stone-400">{m.description}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex-1 h-2 rounded-full bg-stone-900 overflow-hidden">
                        <div className="h-full bg-amber-400 transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[11px] font-mono text-amber-300">
                        {progress}/{m.target}
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={!ready}
                    onClick={() => handleClaimMission(m.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition ${
                      claimed
                        ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                        : ready
                        ? 'btn-royal-gold shadow-lg'
                        : 'bg-stone-900 border border-stone-800 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {claimed ? 'Claimed ✓' : `+${m.rewardCoins}🪙 +${m.rewardDiamonds}💎`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: COLLECTIBLE RELICS, MAPS & CHEST RARITY GUIDE */}
      {tab === 'relics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
          <div className="gold-card p-5 space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>Collected Historical Relics & Maps</span>
            </h2>
            {(acct.treasure?.collectibles || []).length === 0 ? (
              <div className="p-4 rounded-xl bg-stone-950/80 border border-amber-500/20 text-xs text-stone-300">
                Open <strong>Rare, Epic, or Legendary Chests</strong> in the Treasure Vault to uncover authentic historical seals and relics!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {acct.treasure.collectibles.map((relic) => (
                  <div
                    key={relic}
                    className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/40 text-xs font-bold text-amber-100 flex items-center gap-2"
                  >
                    <span>🏺</span>
                    <span>{relic}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="gold-card p-5 space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-400" />
              <span>Treasure Chest Rarity System</span>
            </h2>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-stone-950/80 border border-amber-500/25">
                <span className="font-bold text-amber-300 block">🧰 Common Chest</span>
                <span className="text-stone-300">Contains 80–140 Coins. Earned on early level clears.</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/80 border border-sky-400/35">
                <span className="font-bold text-sky-300 block">🧭 Rare Chest</span>
                <span className="text-stone-300">Contains 150–240 Coins, 5–12 Diamonds & a heritage relic.</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/80 border border-purple-400/35">
                <span className="font-bold text-purple-300 block">👑 Epic Chest</span>
                <span className="text-stone-300">Contains 260–360 Coins, 15–29 Diamonds & rare relics.</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/80 border border-yellow-400/45">
                <span className="font-bold text-yellow-300 block">💎 Legendary Chest</span>
                <span className="text-stone-300">450 Coins, 35–55 Diamonds & Boss-tier exclusive relics.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WALLET SUMMARY & TRANSACTION LEDGER */}
      {tab === 'wallet' && (
        <div className="space-y-5 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Current Coins', value: acct.wallet.coins.toLocaleString(), color: 'text-yellow-300 border-yellow-500/40' },
              { label: 'Current Diamonds', value: String(acct.wallet.diamonds), color: 'text-cyan-300 border-cyan-500/40' },
              { label: 'Coins Earned', value: acct.wallet.totalCoinsEarned.toLocaleString(), color: 'text-emerald-300 border-emerald-500/30' },
              { label: 'Coins Spent', value: acct.wallet.totalCoinsSpent.toLocaleString(), color: 'text-amber-300 border-amber-500/30' },
              { label: 'Diamonds Earned', value: String(acct.wallet.totalDiamondsEarned), color: 'text-sky-300 border-sky-500/30' },
              { label: 'Diamonds Spent', value: String(acct.wallet.totalDiamondsSpent), color: 'text-purple-300 border-purple-500/30' }
            ].map((stat) => (
              <div key={stat.label} className={`p-4 rounded-2xl bg-stone-900/90 border text-center ${stat.color}`}>
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                  {stat.label}
                </span>
                <span className="font-mono text-xl font-black">{stat.value}</span>
              </div>
            ))}
          </div>

          <div className="gold-card p-5 space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-200">
              Verified Reward & Purchase History ({acct.wallet.transactions.length})
            </h2>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {acct.wallet.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-xl bg-stone-950/85 border border-stone-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-amber-100 block">{tx.reason}</span>
                    <span className="text-[10px] font-mono text-stone-500">
                      {new Date(tx.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <span
                    className={`font-mono font-black shrink-0 ${
                      tx.type === 'earn'
                        ? tx.currency === 'diamonds'
                          ? 'text-cyan-300'
                          : 'text-emerald-300'
                        : 'text-rose-300'
                    }`}
                  >
                    {tx.type === 'earn' ? '+' : '-'}
                    {tx.amount} {tx.currency === 'diamonds' ? '💎' : '🪙'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
