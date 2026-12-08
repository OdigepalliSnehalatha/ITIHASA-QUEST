// ITIHASA QUEST — Unified Account State, Dual Economy (Coins + Diamonds),
// 3D Avatar Unlocks, Story Progress & Treasure Hunt Sync Service.
// Source of truth is persisted on the backend (/api/player/*, /api/avatars/*, /api/treasure/*)
// with instant client subscriber notifications and per-account offline cache fallback.

export type CurrencyType = 'coins' | 'diamonds';

export interface WalletTransaction {
  id: string;
  timestamp: string;
  type: 'earn' | 'spend';
  currency: CurrencyType;
  amount: number;
  reason: string;
  meta?: Record<string, unknown>;
}

export interface WalletState {
  coins: number;
  diamonds: number;
  totalCoinsEarned: number;
  totalCoinsSpent: number;
  totalDiamondsEarned: number;
  totalDiamondsSpent: number;
  transactions: WalletTransaction[];
}

export interface CategoryStoryProgress {
  currentChapter: number;
  completedChapters: number[];
  lastReadAt?: string;
}

export type TreasureRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface TreasureRewardPayload {
  coins: number;
  diamonds: number;
  collectible?: string | null;
}

export interface TreasureChest {
  id: string;
  rarity: TreasureRarity;
  title: string;
  source: string;
  claimed: boolean;
  earnedAt: string;
  claimedAt?: string;
  reward: TreasureRewardPayload | null;
}

export interface TreasureMissionDef {
  id: string;
  title: string;
  description: string;
  metric: string;
  target: number;
  rewardCoins: number;
  rewardDiamonds: number;
}

export interface PlayerAccountState {
  accountKey: string;
  playerName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  wallet: WalletState;
  avatars: {
    selectedAvatarId: string;
    unlockedAvatarIds: string[];
    purchases: {
      avatarId: string;
      avatarName: string;
      costCoins: number;
      costDiamonds: number;
      purchasedAt: string;
    }[];
  };
  storyProgress: Record<string, CategoryStoryProgress>;
  levelRewardTiers: Record<string, { maxCoinsAwarded: number; perfectDiamondClaimed: boolean }>;
  treasure: {
    chests: TreasureChest[];
    collectibles: string[];
    claimedMissions: string[];
    metrics: Record<string, number>;
  };
}

export const DEFAULT_TREASURE_MISSIONS: TreasureMissionDef[] = [
  { id: 'tm_levels_3', title: 'Realm Pathfinder', description: 'Complete 3 levels across any theme', metric: 'levelsCompleted', target: 3, rewardCoins: 250, rewardDiamonds: 10 },
  { id: 'tm_correct_10', title: 'Truth Seeker', description: 'Answer 10 questions correctly', metric: 'questionsCorrect', target: 10, rewardCoins: 200, rewardDiamonds: 5 },
  { id: 'tm_accuracy_90', title: 'Precision Scholar', description: 'Complete a level with 90%+ accuracy', metric: 'highAccuracyLevels', target: 1, rewardCoins: 300, rewardDiamonds: 15 },
  { id: 'tm_treasure_1', title: 'Vault Opener', description: 'Open 1 Treasure Chest', metric: 'chestsOpened', target: 1, rewardCoins: 180, rewardDiamonds: 12 },
  { id: 'tm_story_1', title: 'Chronicle Reader', description: 'Complete a category story chapter', metric: 'storyChaptersCompleted', target: 1, rewardCoins: 150, rewardDiamonds: 10 },
  { id: 'tm_streak_5', title: 'Unbroken Focus', description: 'Earn a 5-answer streak', metric: 'bestStreak', target: 5, rewardCoins: 220, rewardDiamonds: 15 },
  { id: 'tm_special_boss', title: 'Mythic Challenger', description: 'Clear a 15-Question Boss Challenge or 100% Level', metric: 'specialChallenges', target: 1, rewardCoins: 400, rewardDiamonds: 25 }
];

const CACHE_PREFIX = 'itihasa_acct_cache_v1_';

export function deriveAccountKey(playerName?: string, googleId?: string, email?: string): string {
  if (googleId && googleId.trim()) return `google_${googleId.trim()}`;
  if (email && email.trim()) {
    return `email_${email.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
  }
  const cleanName = String(playerName || 'guest')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_');
  return `acct_${cleanName || 'guest'}`;
}

function makeFallbackAccount(accountKey: string, playerName = 'Seeker of Wisdom', email = ''): PlayerAccountState {
  const now = new Date().toISOString();
  return {
    accountKey,
    playerName,
    email,
    createdAt: now,
    updatedAt: now,
    wallet: {
      coins: 150,
      diamonds: 10,
      totalCoinsEarned: 150,
      totalCoinsSpent: 0,
      totalDiamondsEarned: 10,
      totalDiamondsSpent: 0,
      transactions: [
        {
          id: 'tx_welcome',
          timestamp: now,
          type: 'earn',
          currency: 'coins',
          amount: 150,
          reason: 'Welcome Bonus — ITIHASA QUEST'
        }
      ]
    },
    avatars: {
      selectedAvatarId: 'royal_explorer',
      unlockedAvatarIds: ['royal_explorer'],
      purchases: []
    },
    storyProgress: {},
    levelRewardTiers: {},
    treasure: {
      chests: [
        {
          id: 'starter_common_chest',
          rarity: 'common',
          title: 'Traveler Starter Chest',
          source: 'Welcome Expedition Gift',
          claimed: false,
          earnedAt: now,
          reward: null
        }
      ],
      collectibles: [],
      claimedMissions: [],
      metrics: {
        levelsCompleted: 0,
        questionsCorrect: 0,
        highAccuracyLevels: 0,
        chestsOpened: 0,
        storyChaptersCompleted: 0,
        bestStreak: 0,
        specialChallenges: 0
      }
    }
  };
}

class EconomyAndStateService {
  private account: PlayerAccountState = makeFallbackAccount('acct_guest');
  private missions: TreasureMissionDef[] = DEFAULT_TREASURE_MISSIONS;
  private listeners = new Set<() => void>();
  private loadingPromise: Promise<PlayerAccountState> | null = null;
  private pendingActions = new Set<string>();

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit(): void {
    try {
      localStorage.setItem(`${CACHE_PREFIX}${this.account.accountKey}`, JSON.stringify(this.account));
    } catch {
      // ignore storage quota errors
    }
    this.listeners.forEach((fn) => fn());
  }

  public getAccount(): PlayerAccountState {
    return this.account;
  }

  public getMissions(): TreasureMissionDef[] {
    return this.missions;
  }

  public getSelectedAvatarId(): string {
    return this.account.avatars?.selectedAvatarId || 'royal_explorer';
  }

  public getUnclaimedChestCount(): number {
    return (this.account.treasure?.chests || []).filter((c) => !c.claimed).length;
  }

  public async loadAccount(accountKey: string, playerName?: string, email?: string): Promise<PlayerAccountState> {
    // Hydrate cached account immediately so UI renders zero-flicker
    try {
      const cached = localStorage.getItem(`${CACHE_PREFIX}${accountKey}`);
      if (cached) {
        this.account = JSON.parse(cached);
        this.emit();
      } else {
        this.account = makeFallbackAccount(accountKey, playerName, email);
        this.emit();
      }
    } catch {
      this.account = makeFallbackAccount(accountKey, playerName, email);
    }

    const q = new URLSearchParams({ accountKey });
    if (playerName) q.set('playerName', playerName);
    if (email) q.set('email', email);

    this.loadingPromise = fetch(`/api/player/state?${q.toString()}`)
      .then((r) => r.json())
      .then((res) => {
        if (res?.success && res.account) {
          this.account = res.account;
          if (Array.isArray(res.missions)) this.missions = res.missions;
          this.emit();
        }
        return this.account;
      })
      .catch(() => this.account);

    return this.loadingPromise;
  }

  public async syncStoryProgress(
    categoryId: string,
    currentChapter: number,
    completedChapter?: number
  ): Promise<{ newlyCompleted: boolean }> {
    const key = this.account.accountKey;
    // Optimistically update story state
    const prev = this.account.storyProgress[categoryId] || { currentChapter: 1, completedChapters: [] };
    const completedList = [...(prev.completedChapters || [])];
    let newlyCompleted = false;
    if (completedChapter && !completedList.includes(completedChapter)) {
      completedList.push(completedChapter);
      newlyCompleted = true;
    }
    this.account.storyProgress[categoryId] = {
      currentChapter,
      completedChapters: completedList.sort((a, b) => a - b),
      lastReadAt: new Date().toISOString()
    };
    this.emit();

    try {
      const res = await fetch('/api/player/sync-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: key,
          playerName: this.account.playerName,
          categoryId,
          currentChapter,
          completedChapter
        })
      }).then((r) => r.json());
      if (res?.success && res.account) {
        this.account = res.account;
        this.emit();
        return { newlyCompleted: Boolean(res.newlyCompleted) };
      }
    } catch {
      // cached locally
    }
    return { newlyCompleted };
  }

  public async purchaseAvatar(avatarId: string): Promise<{ success: boolean; message: string }> {
    const lockKey = `buy_${avatarId}`;
    if (this.pendingActions.has(lockKey)) {
      return { success: false, message: 'Purchase already in progress...' };
    }
    this.pendingActions.add(lockKey);
    try {
      const resp = await fetch('/api/avatars/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: this.account.accountKey,
          playerName: this.account.playerName,
          avatarId
        })
      });
      const data = await resp.json();
      if (data.account) {
        this.account = data.account;
        this.emit();
      }
      if (!resp.ok || !data.success) {
        return { success: false, message: data.message || 'Purchase failed.' };
      }
      return { success: true, message: 'Avatar unlocked & equipped!' };
    } catch {
      return { success: false, message: 'Server unreachable. Start backend server to process purchase safely.' };
    } finally {
      this.pendingActions.delete(lockKey);
    }
  }

  public async selectAvatar(avatarId: string): Promise<{ success: boolean; message?: string }> {
    if (!this.account.avatars.unlockedAvatarIds.includes(avatarId)) {
      return { success: false, message: 'Unlock this avatar first.' };
    }
    this.account.avatars.selectedAvatarId = avatarId;
    this.emit();
    try {
      const resp = await fetch('/api/avatars/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: this.account.accountKey,
          avatarId
        })
      });
      const data = await resp.json();
      if (data.account) {
        this.account = data.account;
        this.emit();
      }
      return { success: Boolean(data.success), message: data.message };
    } catch {
      return { success: true };
    }
  }

  public async recordLevelPerformance(params: {
    themeId: string;
    themeName: string;
    levelNumber: number;
    correctCount: number;
    totalQuestions: number;
    streak: number;
    isBoss: boolean;
  }): Promise<{
    coinsAwarded: number;
    diamondsAwarded: number;
    chestGranted: TreasureChest | null;
    alreadyRewarded: boolean;
  }> {
    try {
      const data = await fetch('/api/economy/level-reward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: this.account.accountKey,
          playerName: this.account.playerName,
          ...params
        })
      }).then((r) => r.json());
      if (data?.success && data.account) {
        this.account = data.account;
        this.emit();
        return {
          coinsAwarded: Number(data.coinsAwarded || 0),
          diamondsAwarded: Number(data.diamondsAwarded || 0),
          chestGranted: data.chestGranted || null,
          alreadyRewarded: Boolean(data.alreadyRewarded)
        };
      }
    } catch {
      // fallback if server offline
    }
    return { coinsAwarded: 0, diamondsAwarded: 0, chestGranted: null, alreadyRewarded: false };
  }

  public async openTreasureChest(chestId: string): Promise<{
    success: boolean;
    message?: string;
    chest?: TreasureChest;
    reward?: TreasureRewardPayload;
  }> {
    const lockKey = `chest_${chestId}`;
    if (this.pendingActions.has(lockKey)) {
      return { success: false, message: 'Opening chest...' };
    }
    this.pendingActions.add(lockKey);
    try {
      const resp = await fetch('/api/treasure/open', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: this.account.accountKey,
          chestId
        })
      });
      const data = await resp.json();
      if (data.account) {
        this.account = data.account;
        this.emit();
      }
      if (!resp.ok || !data.success) {
        return { success: false, message: data.message || 'Chest already claimed.' };
      }
      return { success: true, chest: data.chest, reward: data.reward };
    } catch {
      return { success: false, message: 'Unable to contact server to open chest.' };
    } finally {
      this.pendingActions.delete(lockKey);
    }
  }

  public async claimTreasureMission(missionId: string): Promise<{ success: boolean; message?: string }> {
    const lockKey = `tmission_${missionId}`;
    if (this.pendingActions.has(lockKey)) return { success: false, message: 'Claiming...' };
    this.pendingActions.add(lockKey);
    try {
      const resp = await fetch('/api/treasure/claim-mission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountKey: this.account.accountKey,
          missionId
        })
      });
      const data = await resp.json();
      if (data.account) {
        this.account = data.account;
        this.emit();
      }
      return { success: Boolean(data.success), message: data.message };
    } catch {
      return { success: false, message: 'Failed to claim mission.' };
    } finally {
      this.pendingActions.delete(lockKey);
    }
  }
}

export const economyAndStateService = new EconomyAndStateService();
