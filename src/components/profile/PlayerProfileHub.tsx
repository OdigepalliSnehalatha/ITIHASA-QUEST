import React, { useState, useEffect } from 'react';
import {
  missionsAndRewardsService,
  DailyMissionState,
  AchievementBadge,
  ShopItem,
  CosmeticCategory
} from '../../services/missionsAndRewardsService';
import { playerProgressService } from '../../services/playerProgressService';
import { soundManager } from '../../audio/soundManager';
import { BottomRightBackButton } from '../common/BottomRightBackButton';
import {
  Crown,
  Target,
  Award,
  ShoppingBag,
  Users,
  Coins,
  CheckCircle2,
  Sparkles,
  Trophy,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PlayerProfileHubProps {
  playerId: string;
  playerName: string;
  onBack: () => void;
  onGoldChanged?: () => void;
}

type HubTab = 'profile' | 'missions' | 'achievements' | 'shop' | 'leaderboard';

interface LeaderboardRow {
  playerId: string;
  playerName: string;
  avatar?: string;
  rankTitle: string;
  totalScore: number;
  goldCoins: number;
  levelsCompleted: number;
  accuracy: number;
}

export const PlayerProfileHub: React.FC<PlayerProfileHubProps> = ({
  playerId,
  playerName,
  onBack,
  onGoldChanged
}) => {
  const [tab, setTab] = useState<HubTab>('profile');
  const [missions, setMissions] = useState<DailyMissionState[]>(() => missionsAndRewardsService.getDailyMissions());
  const [achievements, setAchievements] = useState<AchievementBadge[]>(() => missionsAndRewardsService.getAchievements());
  const [shopState, setShopState] = useState(() => missionsAndRewardsService.getShopState());
  const [shopCategory, setShopCategory] = useState<CosmeticCategory>('avatar');
  const [shopMsg, setShopMsg] = useState<string | null>(null);
  const [missionMsg, setMissionMsg] = useState<string | null>(null);

  const [globalBoard, setGlobalBoard] = useState<LeaderboardRow[]>([]);
  const [friendsBoard, setFriendsBoard] = useState<LeaderboardRow[]>([]);
  const [boardMode, setBoardMode] = useState<'global' | 'friends'>('global');
  const [loadingBoard, setLoadingBoard] = useState(false);

  const overall = playerProgressService.getOverallStats();
  const rankInfo = missionsAndRewardsService.getPlayerRank();
  const equipped = missionsAndRewardsService.getEquippedSummary();
  const treasuresCount = missionsAndRewardsService.getCollectedTreasuresCount();
  const bossCount = missionsAndRewardsService.getClearedBossCount();

  const refreshAll = () => {
    setMissions(missionsAndRewardsService.getDailyMissions());
    setAchievements(missionsAndRewardsService.getAchievements());
    setShopState(missionsAndRewardsService.getShopState());
    if (onGoldChanged) onGoldChanged();
  };

  const fetchLeaderboard = async () => {
    setLoadingBoard(true);
    try {
      await missionsAndRewardsService.syncLeaderboard(playerId, playerName);
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      if (data.success) {
        setGlobalBoard(data.global || []);
        setFriendsBoard(data.friends || []);
      }
    } catch {
      // ignore offline
    } finally {
      setLoadingBoard(false);
    }
  };

  useEffect(() => {
    if (tab === 'leaderboard') {
      fetchLeaderboard();
    }
  }, [tab]);

  const handleClaimMission = async (missionId: string) => {
    const res = await missionsAndRewardsService.claimDailyMission(missionId, playerId);
    setMissionMsg(res.message);
    if (res.success) {
      soundManager.playEarnGold();
      confetti({ particleCount: 45, spread: 70, origin: { y: 0.6 } });
      refreshAll();
    } else {
      soundManager.playWrongAnswer();
    }
  };

  const handleBuyOrEquip = (item: ShopItem) => {
    const owned = shopState.purchasedIds.includes(item.id);
    if (owned) {
      missionsAndRewardsService.equipItem(item.id);
      soundManager.playClick();
      setShopMsg(`Equipped ${item.name}!`);
      refreshAll();
    } else {
      const res = missionsAndRewardsService.purchaseItem(item.id);
      setShopMsg(res.message);
      if (res.success) {
        soundManager.playTreasureUnlock();
        refreshAll();
      } else {
        soundManager.playWrongAnswer();
      }
    }
  };

  const displayedBoard = boardMode === 'global' ? globalBoard : friendsBoard;

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-24 select-none">
      {/* Top Hero Profile Banner */}
      <div
        className={`rounded-3xl p-6 bg-gradient-to-br ${equipped.theme?.accentClass || 'from-amber-950/90 to-stone-950'} border-2 ${
          equipped.frame?.accentClass || 'border-amber-500/40'
        } shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-5`}
      >
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-2xl bg-stone-900/90 border-2 border-amber-400/60 flex items-center justify-center text-4xl shadow-xl">
            <span>{equipped.avatar.icon}</span>
            {equipped.accessory && (
              <span className="absolute -top-2.5 -right-2.5 text-xl bg-stone-950 rounded-full p-1 border border-amber-500/40">
                {equipped.accessory.icon}
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-serif text-2xl sm:text-3xl font-black text-amber-100">{playerName}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-1">
                <span>{rankInfo.icon}</span>
                <span>{rankInfo.rank}</span>
              </span>
            </div>
            <p className="text-xs text-amber-200/75 mt-1">
              {equipped.outfit?.name} • {equipped.frame?.name}
            </p>
            {rankInfo.nextRank && (
              <div className="mt-2 max-w-xs">
                <div className="flex justify-between text-[10px] text-amber-300/80 mb-0.5">
                  <span>Progress to {rankInfo.nextRank}</span>
                  <span>{rankInfo.progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-stone-950/80 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${rankInfo.progressPercent}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <div className="px-4 py-2.5 rounded-2xl bg-stone-950/80 border border-yellow-500/40 text-center">
            <span className="text-[10px] uppercase text-yellow-300/70 font-bold block">Gold</span>
            <span className="font-mono text-xl font-black text-yellow-300">{shopState.goldBalance} 🪙</span>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-stone-950/80 border border-amber-500/40 text-center">
            <span className="text-[10px] uppercase text-amber-300/70 font-bold block">Score</span>
            <span className="font-mono text-xl font-black text-amber-200">{overall.totalScore}</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'profile', label: 'Profile & Ranks', icon: <Crown className="w-4 h-4" /> },
          { id: 'missions', label: 'Daily Missions', icon: <Target className="w-4 h-4" /> },
          { id: 'achievements', label: 'Achievements', icon: <Award className="w-4 h-4" /> },
          { id: 'shop', label: 'Avatar Shop', icon: <ShoppingBag className="w-4 h-4" /> },
          { id: 'leaderboard', label: 'Leaderboard', icon: <Users className="w-4 h-4" /> }
        ].map(t => (
          <button
            key={t.id}
            onClick={() => {
              soundManager.playClick();
              setTab(t.id as HubTab);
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

      {/* TAB 1: PROFILE & RANK PROGRESSION */}
      {tab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
          <div className="gold-card p-5 space-y-4">
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Career Summary</span>
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-stone-400 block">Levels Cleared</span>
                <span className="font-mono text-lg font-black text-emerald-300">{overall.levelsCompleted}</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-stone-400 block">Accuracy</span>
                <span className="font-mono text-lg font-black text-sky-300">{overall.accuracy}%</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-stone-400 block">Treasures Found</span>
                <span className="font-mono text-lg font-black text-yellow-300">{treasuresCount} 🧰</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-950/70 border border-amber-500/20">
                <span className="text-stone-400 block">Bosses Defeated</span>
                <span className="font-mono text-lg font-black text-rose-300">{bossCount} 🐉</span>
              </div>
            </div>
          </div>

          <div className="gold-card p-5">
            <h2 className="font-serif text-lg font-bold text-amber-200 mb-3">Rank Journey</h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {(['Beginner', 'Explorer', 'Scholar', 'Champion', 'Master', 'Legend'] as const).map(r => (
                <span
                  key={r}
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    rankInfo.rank === r
                      ? 'bg-amber-500 text-stone-950 border-amber-300 shadow'
                      : 'bg-stone-900 text-stone-400 border-stone-700'
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
            <p className="text-xs text-amber-200/80 leading-relaxed">{rankInfo.requirementText}</p>
          </div>
        </div>
      )}

      {/* TAB 2: DAILY MISSIONS */}
      {tab === 'missions' && (
        <div className="gold-card p-5 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-amber-200">Daily Missions</h2>
              <p className="text-xs text-stone-400">Resets daily. Rewards are validated to prevent duplicate claims.</p>
            </div>
            {missionMsg && (
              <span className="text-xs font-bold text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/40">
                {missionMsg}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {missions.map(m => {
              const ready = m.progress >= m.target && !m.claimed;
              return (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/25 flex items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-bold text-sm text-amber-100">
                      <span>{m.icon}</span>
                      <span>{m.title}</span>
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">{m.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400"
                          style={{ width: `${Math.min(100, Math.round((m.progress / m.target) * 100))}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-amber-300">
                        {m.progress}/{m.target}
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={!ready}
                    onClick={() => handleClaimMission(m.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                      m.claimed
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                        : ready
                        ? 'btn-royal-gold shadow-lg'
                        : 'bg-stone-900 text-stone-500 border border-stone-800 cursor-not-allowed'
                    }`}
                  >
                    {m.claimed ? 'Claimed ✓' : `+${m.rewardGold} 🪙`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ACHIEVEMENTS */}
      {tab === 'achievements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
          {achievements.map(a => (
            <div
              key={a.id}
              className={`p-4 rounded-2xl border transition ${
                a.unlocked
                  ? 'bg-amber-950/50 border-amber-400/60 shadow-lg'
                  : 'bg-stone-900/70 border-stone-800 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl">{a.icon}</span>
                {a.unlocked ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Unlocked</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-yellow-300/80">+{a.rewardGold} 🪙</span>
                )}
              </div>
              <h3 className="font-serif font-bold text-amber-100 text-sm">{a.title}</h3>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">{a.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: AVATAR & COSMETICS SHOP */}
      {tab === 'shop' && (
        <div className="gold-card p-5 space-y-4 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['avatar', 'outfit', 'accessory', 'frame', 'theme'] as CosmeticCategory[]).map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    soundManager.playClick();
                    setShopCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition ${
                    shopCategory === cat
                      ? 'bg-amber-500 text-stone-950 border-amber-300'
                      : 'bg-stone-900 text-stone-300 border-stone-700'
                  }`}
                >
                  {cat}s
                </button>
              ))}
            </div>
            {shopMsg && <span className="text-xs font-bold text-amber-300">{shopMsg}</span>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {shopState.catalog
              .filter(i => i.category === shopCategory)
              .map(item => {
                const owned = shopState.purchasedIds.includes(item.id);
                const isEquipped = shopState.equipped[item.category] === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                      isEquipped
                        ? 'bg-amber-950/60 border-amber-400 shadow-lg'
                        : 'bg-stone-950/80 border-amber-500/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl">{item.icon}</span>
                        {isEquipped ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                            Equipped
                          </span>
                        ) : owned ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-800 text-stone-300">
                            Owned
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-bold text-yellow-300 flex items-center gap-1">
                            <Coins className="w-3.5 h-3.5" />
                            {item.costGold}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif font-bold text-amber-100 text-sm">{item.name}</h3>
                      <p className="text-xs text-stone-400 mt-1">{item.description}</p>
                    </div>

                    <button
                      onClick={() => handleBuyOrEquip(item)}
                      disabled={isEquipped}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                        isEquipped
                          ? 'bg-stone-800 text-stone-500 cursor-default'
                          : owned
                          ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40'
                          : 'btn-royal-gold'
                      }`}
                    >
                      {isEquipped ? 'Active' : owned ? 'Equip Item' : `Unlock (${item.costGold} 🪙)`}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 5: GLOBAL & FRIENDS LEADERBOARD */}
      {tab === 'leaderboard' && (
        <div className="gold-card p-5 space-y-4 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h2 className="font-serif text-lg font-bold text-amber-200">Verified Leaderboard</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setBoardMode('global')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  boardMode === 'global'
                    ? 'bg-amber-500 text-stone-950 border-amber-300'
                    : 'bg-stone-900 text-stone-300 border-stone-700'
                }`}
              >
                Global
              </button>
              <button
                onClick={() => setBoardMode('friends')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  boardMode === 'friends'
                    ? 'bg-amber-500 text-stone-950 border-amber-300'
                    : 'bg-stone-900 text-stone-300 border-stone-700'
                }`}
              >
                Friends
              </button>
              <button
                onClick={fetchLeaderboard}
                className="p-2 rounded-xl bg-stone-900 border border-amber-500/30 text-amber-300 hover:bg-stone-800"
                title="Refresh Leaderboard"
              >
                <RefreshCw className={`w-4 h-4 ${loadingBoard ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {displayedBoard.length === 0 ? (
              <p className="text-xs text-stone-400 py-6 text-center">
                {loadingBoard ? 'Syncing leaderboard...' : 'Complete a quiz to appear on the verified leaderboard!'}
              </p>
            ) : (
              displayedBoard.map((row, idx) => (
                <div
                  key={row.playerId}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    row.playerId === playerId
                      ? 'bg-amber-950/60 border-amber-400/60'
                      : 'bg-stone-950/75 border-stone-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-center font-mono font-black text-amber-400">#{idx + 1}</span>
                    <span className="text-xl">{row.avatar || '🧘'}</span>
                    <div>
                      <div className="font-bold text-amber-100">{row.playerName}</div>
                      <div className="text-[10px] text-stone-400">
                        {row.rankTitle} • {row.levelsCompleted} Levels • {row.accuracy}% Acc
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="font-black text-amber-300">{row.totalScore} pts</div>
                    <div className="text-[10px] text-yellow-400">{row.goldCoins} 🪙</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <BottomRightBackButton onClick={onBack} label="Back to Main Menu" />
    </div>
  );
};
