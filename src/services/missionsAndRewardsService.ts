// ITIHASA QUEST — Daily Missions, Achievements, Treasures, Rank & Avatar Shop Service
// Backed by persistent localStorage AND validated with server /api/rewards/claim & /api/leaderboard

import { playerProgressService } from './playerProgressService';
import { adventureProgressService } from './adventureProgressService';

export interface DailyMissionDef {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardGold: number;
  icon: string;
}

export interface DailyMissionState extends DailyMissionDef {
  progress: number;
  claimed: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  rewardGold: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export type CosmeticCategory = 'avatar' | 'outfit' | 'accessory' | 'frame' | 'theme';

export interface ShopItem {
  id: string;
  category: CosmeticCategory;
  name: string;
  icon: string;
  costGold: number;
  description: string;
  accentClass?: string;
}

export type PlayerRankName = 'Beginner' | 'Explorer' | 'Scholar' | 'Champion' | 'Master' | 'Legend';

export interface PlayerRankInfo {
  rank: PlayerRankName;
  icon: string;
  nextRank: PlayerRankName | null;
  progressPercent: number;
  requirementText: string;
}

export const DAILY_MISSION_DEFS: DailyMissionDef[] = [
  {
    id: 'm_answer_10',
    title: 'Curious Mind',
    description: 'Answer 10 questions today',
    target: 10,
    rewardGold: 40,
    icon: '📜'
  },
  {
    id: 'm_complete_1',
    title: 'Daily Conqueror',
    description: 'Complete 1 adventure level today',
    target: 1,
    rewardGold: 60,
    icon: '🏆'
  },
  {
    id: 'm_correct_8',
    title: 'Sharp Wisdom',
    description: 'Get 8 correct answers today',
    target: 8,
    rewardGold: 50,
    icon: '✨'
  },
  {
    id: 'm_categories_2',
    title: 'Realm Hopper',
    description: 'Play 2 different categories today',
    target: 2,
    rewardGold: 75,
    icon: '🧭'
  },
  {
    id: 'm_earn_100',
    title: 'Gold Seeker',
    description: 'Earn 100 Gold today',
    target: 100,
    rewardGold: 50,
    icon: '🪙'
  }
];

export const PERMANENT_ACHIEVEMENT_DEFS: Omit<AchievementBadge, 'unlocked' | 'unlockedAt'>[] = [
  {
    id: 'ach_ramayana_explorer',
    title: 'Ramayana Explorer',
    description: 'Complete at least 1 level in the Ramayana realm.',
    icon: '🏹',
    rewardGold: 75
  },
  {
    id: 'ach_mahabharata_master',
    title: 'Mahabharata Master',
    description: 'Complete 3 or more levels in the Mahabharata realm.',
    icon: '🛞',
    rewardGold: 120
  },
  {
    id: 'ach_history_champion',
    title: 'History Champion',
    description: 'Complete 3 levels across Ancient, Medieval, or Modern Indian History.',
    icon: '🏛️',
    rewardGold: 120
  },
  {
    id: 'ach_culture_expert',
    title: 'Culture Expert',
    description: 'Complete levels in Culture & Heritage or Sacred Literature.',
    icon: '🛕',
    rewardGold: 100
  },
  {
    id: 'ach_knowledge_legend',
    title: 'Knowledge Legend',
    description: 'Answer 100+ questions across all adventures.',
    icon: '👑',
    rewardGold: 200
  },
  {
    id: 'ach_perfect_level',
    title: 'Perfect Level',
    description: 'Achieve 100% accuracy on any adventure level.',
    icon: '⭐',
    rewardGold: 100
  },
  {
    id: 'ach_treasure_hunter',
    title: 'Treasure Hunter',
    description: 'Solve a Hidden Treasure Challenge on a level map.',
    icon: '💎',
    rewardGold: 80
  },
  {
    id: 'ach_daily_streak',
    title: 'Daily Streak Champion',
    description: 'Claim 2 daily missions or reach a 5-answer combo streak.',
    icon: '🔥',
    rewardGold: 90
  },
  {
    id: 'ach_boss_challenger',
    title: 'Boss Victor',
    description: 'Defeat a 15-question Boss Challenge (Level 10, 20, etc.).',
    icon: '🐉',
    rewardGold: 150
  }
];

export const SHOP_CATALOG: ShopItem[] = [
  // Avatars
  { id: 'av_sage', category: 'avatar', name: 'Vedic Sage', icon: '🧘', costGold: 0, description: 'Default wise seeker avatar' },
  { id: 'av_archer', category: 'avatar', name: 'Royal Archer', icon: '🏹', costGold: 100, description: 'Guardian of Dharma' },
  { id: 'av_astronomer', category: 'avatar', name: 'Aryabhata Scholar', icon: '🔭', costGold: 150, description: 'Seeker of cosmic truths' },
  { id: 'av_warrior', category: 'avatar', name: 'Valor Knight', icon: '🛡️', costGold: 200, description: 'Defender of heritage forts' },
  { id: 'av_sovereign', category: 'avatar', name: 'Royal Monarch', icon: '👑', costGold: 300, description: 'Master of golden realms' },

  // Outfits
  { id: 'out_khadi', category: 'outfit', name: 'Pure Khadi', icon: '🧵', costGold: 0, description: 'Humble handspun attire' },
  { id: 'out_silk', category: 'outfit', name: 'Royal Silk Angavastram', icon: '👘', costGold: 120, description: 'Woven gold-border ceremonial silk' },
  { id: 'out_armour', category: 'outfit', name: 'Kavacha Golden Armour', icon: '⚔️', costGold: 240, description: 'Ceremonial epic battle regalia' },

  // Accessories
  { id: 'acc_none', category: 'accessory', name: 'Simple Garland', icon: '🌼', costGold: 0, description: 'Fresh marigold welcome garland' },
  { id: 'acc_mala', category: 'accessory', name: 'Rudraksha Mala', icon: '📿', costGold: 90, description: 'Sacred beads of concentration' },
  { id: 'acc_peacock', category: 'accessory', name: 'Peacock Plume', icon: '🪶', costGold: 160, description: 'Luminous emerald & gold crest' },
  { id: 'acc_veena', category: 'accessory', name: 'Golden Veena Emblem', icon: '🪕', costGold: 220, description: 'Patron of classical arts' },

  // Profile Frames
  { id: 'frm_wood', category: 'frame', name: 'Teakwood Border', icon: '🟫', costGold: 0, description: 'Warm carved sandalwood border', accentClass: 'border-amber-700' },
  { id: 'frm_gold', category: 'frame', name: 'Royal Aureate Gold', icon: '🟨', costGold: 150, description: 'Luminous temple-gold shimmer', accentClass: 'border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]' },
  { id: 'frm_emerald', category: 'frame', name: 'Emerald Laurel', icon: '🟩', costGold: 220, description: 'Verdant forest victory ring', accentClass: 'border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.45)]' },
  { id: 'frm_cosmic', category: 'frame', name: 'Celestial Lotus', icon: '🟪', costGold: 350, description: 'Radiant indigo & gold aura', accentClass: 'border-purple-400 shadow-[0_0_24px_rgba(192,132,252,0.55)]' },

  // Background Themes
  { id: 'thm_sandstone', category: 'theme', name: 'Ayodhya Sandstone', icon: '🏛️', costGold: 0, description: 'Warm sunset temple palette', accentClass: 'from-amber-950/90 to-stone-950' },
  { id: 'thm_indigo', category: 'theme', name: 'Midnight Starlight', icon: '🌌', costGold: 180, description: 'Deep indigo celestial backdrop', accentClass: 'from-indigo-950/90 to-slate-950' },
  { id: 'thm_crimson', category: 'theme', name: 'Royal Durbar', icon: '🏮', costGold: 250, description: 'Regal ruby & gold palace banner', accentClass: 'from-rose-950/90 to-stone-950' }
];

interface StoredMissionsState {
  dailyDate: string;
  dailyCounters: {
    questionsAnswered: number;
    levelsCompleted: number;
    correctAnswers: number;
    categoriesPlayed: string[];
    goldEarnedToday: number;
  };
  dailyClaimedIds: string[];
  collectedTreasures: string[];
  clearedBossLevels: string[]; // e.g. "ramayana_10"
  unlockedAchievements: Record<string, string>; // id -> iso timestamp
  purchasedShopIds: string[];
  equipped: {
    avatar: string;
    outfit: string;
    accessory: string;
    frame: string;
    theme: string;
  };
  maxComboSeen: number;
  totalDailyMissionsClaimed: number;
}

const STORAGE_KEY = 'itihasa_missions_rewards_v1';

function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

class MissionsAndRewardsService {
  private state: StoredMissionsState;

  constructor() {
    this.state = this.load();
    this.ensureDailyRollover();
  }

  private createDefaultState(): StoredMissionsState {
    return {
      dailyDate: getTodayDateKey(),
      dailyCounters: {
        questionsAnswered: 0,
        levelsCompleted: 0,
        correctAnswers: 0,
        categoriesPlayed: [],
        goldEarnedToday: 0
      },
      dailyClaimedIds: [],
      collectedTreasures: [],
      clearedBossLevels: [],
      unlockedAchievements: {},
      purchasedShopIds: ['av_sage', 'out_khadi', 'acc_none', 'frm_wood', 'thm_sandstone'],
      equipped: {
        avatar: 'av_sage',
        outfit: 'out_khadi',
        accessory: 'acc_none',
        frame: 'frm_wood',
        theme: 'thm_sandstone'
      },
      maxComboSeen: 0,
      totalDailyMissionsClaimed: 0
    };
  }

  private load(): StoredMissionsState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...this.createDefaultState(),
          ...parsed,
          dailyCounters: {
            ...this.createDefaultState().dailyCounters,
            ...(parsed.dailyCounters || {})
          },
          equipped: {
            ...this.createDefaultState().equipped,
            ...(parsed.equipped || {})
          }
        };
      }
    } catch {
      // ignore
    }
    return this.createDefaultState();
  }

  private persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
  }

  private ensureDailyRollover() {
    const today = getTodayDateKey();
    if (this.state.dailyDate !== today) {
      this.state.dailyDate = today;
      this.state.dailyCounters = {
        questionsAnswered: 0,
        levelsCompleted: 0,
        correctAnswers: 0,
        categoriesPlayed: [],
        goldEarnedToday: 0
      };
      this.state.dailyClaimedIds = [];
      this.persist();
    }
  }

  // Called during & after quizzes to keep daily missions & achievements live
  public recordGameplayEvent(params: {
    themeId: string;
    questionsAnsweredDelta?: number;
    correctDelta?: number;
    levelCompleted?: boolean;
    accuracy?: number;
    goldEarnedDelta?: number;
    comboStreak?: number;
    isBossCleared?: boolean;
    levelNumber?: number;
  }): AchievementBadge[] {
    this.ensureDailyRollover();
    const c = this.state.dailyCounters;

    if (params.questionsAnsweredDelta) c.questionsAnswered += params.questionsAnsweredDelta;
    if (params.correctDelta) c.correctAnswers += params.correctDelta;
    if (params.levelCompleted) c.levelsCompleted += 1;
    if (params.goldEarnedDelta) c.goldEarnedToday += params.goldEarnedDelta;
    if (params.themeId && !c.categoriesPlayed.includes(params.themeId)) {
      c.categoriesPlayed.push(params.themeId);
    }
    if (params.comboStreak && params.comboStreak > this.state.maxComboSeen) {
      this.state.maxComboSeen = params.comboStreak;
    }
    if (params.isBossCleared && params.themeId && params.levelNumber) {
      const bossKey = `${params.themeId}_${params.levelNumber}`;
      if (!this.state.clearedBossLevels.includes(bossKey)) {
        this.state.clearedBossLevels.push(bossKey);
      }
    }

    const newlyUnlocked = this.evaluateAchievements(params.accuracy);
    this.persist();
    return newlyUnlocked;
  }

  private unlockAchievementIfNeeded(id: string, list: AchievementBadge[]) {
    if (this.state.unlockedAchievements[id]) return;
    const def = PERMANENT_ACHIEVEMENT_DEFS.find(d => d.id === id);
    if (!def) return;
    const now = new Date().toISOString();
    this.state.unlockedAchievements[id] = now;
    playerProgressService.addGold(def.rewardGold, `Achievement Unlocked: ${def.title}`);
    list.push({ ...def, unlocked: true, unlockedAt: now });
  }

  private evaluateAchievements(latestAccuracy?: number): AchievementBadge[] {
    const newly: AchievementBadge[] = [];
    const overall = playerProgressService.getOverallStats();

    if (adventureProgressService.getCompletedLevelsCount('ramayana') >= 1) {
      this.unlockAchievementIfNeeded('ach_ramayana_explorer', newly);
    }
    if (adventureProgressService.getCompletedLevelsCount('mahabharata') >= 3) {
      this.unlockAchievementIfNeeded('ach_mahabharata_master', newly);
    }
    const histLevels =
      adventureProgressService.getCompletedLevelsCount('ancient_history') +
      adventureProgressService.getCompletedLevelsCount('medieval_history') +
      adventureProgressService.getCompletedLevelsCount('modern_history');
    if (histLevels >= 3) {
      this.unlockAchievementIfNeeded('ach_history_champion', newly);
    }
    const cultLevels =
      adventureProgressService.getCompletedLevelsCount('culture_heritage') +
      adventureProgressService.getCompletedLevelsCount('sacred_literature');
    if (cultLevels >= 1) {
      this.unlockAchievementIfNeeded('ach_culture_expert', newly);
    }
    if (overall.questionsAttempted >= 100) {
      this.unlockAchievementIfNeeded('ach_knowledge_legend', newly);
    }
    if (latestAccuracy === 100) {
      this.unlockAchievementIfNeeded('ach_perfect_level', newly);
    }
    if (this.state.collectedTreasures.length >= 1) {
      this.unlockAchievementIfNeeded('ach_treasure_hunter', newly);
    }
    if (this.state.maxComboSeen >= 5 || this.state.totalDailyMissionsClaimed >= 2) {
      this.unlockAchievementIfNeeded('ach_daily_streak', newly);
    }
    if (this.state.clearedBossLevels.length >= 1) {
      this.unlockAchievementIfNeeded('ach_boss_challenger', newly);
    }

    return newly;
  }

  public getDailyMissions(): DailyMissionState[] {
    this.ensureDailyRollover();
    const c = this.state.dailyCounters;
    const map: Record<string, number> = {
      m_answer_10: c.questionsAnswered,
      m_complete_1: c.levelsCompleted,
      m_correct_8: c.correctAnswers,
      m_categories_2: c.categoriesPlayed.length,
      m_earn_100: c.goldEarnedToday
    };
    return DAILY_MISSION_DEFS.map(def => ({
      ...def,
      progress: Math.min(def.target, map[def.id] || 0),
      claimed: this.state.dailyClaimedIds.includes(def.id)
    }));
  }

  public async claimDailyMission(
    missionId: string,
    playerId: string
  ): Promise<{ success: boolean; goldAwarded: number; message: string }> {
    this.ensureDailyRollover();
    const mission = this.getDailyMissions().find(m => m.id === missionId);
    if (!mission) return { success: false, goldAwarded: 0, message: 'Mission not found.' };
    if (mission.claimed) return { success: false, goldAwarded: 0, message: 'Already claimed today.' };
    if (mission.progress < mission.target) {
      return { success: false, goldAwarded: 0, message: 'Mission goal not yet complete.' };
    }

    // Backend validation check to guarantee single claim per day
    const rewardKey = `daily_${this.state.dailyDate}_${missionId}`;
    try {
      const resp = await fetch('/api/rewards/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerId, rewardKey, goldAmount: mission.rewardGold })
      });
      if (resp.status === 409) {
        this.state.dailyClaimedIds.push(missionId);
        this.persist();
        return { success: false, goldAwarded: 0, message: 'Already claimed on server today.' };
      }
    } catch {
      // Offline fallback allowed only if not claimed locally
    }

    this.state.dailyClaimedIds.push(missionId);
    this.state.totalDailyMissionsClaimed += 1;
    this.state.dailyCounters.goldEarnedToday += mission.rewardGold;
    playerProgressService.addGold(mission.rewardGold, `Daily Mission: ${mission.title}`);
    this.evaluateAchievements();
    this.persist();
    return { success: true, goldAwarded: mission.rewardGold, message: `+${mission.rewardGold} Gold claimed!` };
  }

  // Hidden Treasures
  public isTreasureCollected(treasureId: string): boolean {
    return this.state.collectedTreasures.includes(treasureId);
  }

  public getCollectedTreasuresCount(): number {
    return this.state.collectedTreasures.length;
  }

  public async collectTreasure(
    treasureId: string,
    playerId: string,
    themeId: string,
    bonusGold: number = 120
  ): Promise<{ success: boolean; goldAwarded: number; alreadyClaimed?: boolean }> {
    if (this.state.collectedTreasures.includes(treasureId)) {
      return { success: false, goldAwarded: 0, alreadyClaimed: true };
    }

    try {
      const resp = await fetch('/api/rewards/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerId, rewardKey: `treasure_${treasureId}`, goldAmount: bonusGold })
      });
      if (resp.status === 409) {
        this.state.collectedTreasures.push(treasureId);
        this.persist();
        return { success: false, goldAwarded: 0, alreadyClaimed: true };
      }
    } catch {
      // Offline fallback allowed
    }

    this.state.collectedTreasures.push(treasureId);
    this.state.dailyCounters.goldEarnedToday += bonusGold;
    playerProgressService.addGold(bonusGold, `Hidden Treasure Chest (${themeId})`, themeId);
    this.evaluateAchievements();
    this.persist();
    return { success: true, goldAwarded: bonusGold };
  }

  // Boss level helpers (every 10th level: 10, 20, 30...)
  public isBossLevel(levelNumber: number): boolean {
    return levelNumber > 0 && levelNumber % 10 === 0;
  }

  public isBossCleared(themeId: string, levelNumber: number): boolean {
    return this.state.clearedBossLevels.includes(`${themeId}_${levelNumber}`);
  }

  public getClearedBossCount(): number {
    return this.state.clearedBossLevels.length;
  }

  public getAchievements(): AchievementBadge[] {
    return PERMANENT_ACHIEVEMENT_DEFS.map(def => ({
      ...def,
      unlocked: Boolean(this.state.unlockedAchievements[def.id]),
      unlockedAt: this.state.unlockedAchievements[def.id]
    }));
  }

  // Real progression rank (Beginner -> Explorer -> Scholar -> Champion -> Master -> Legend)
  public getPlayerRank(): PlayerRankInfo {
    const overall = playerProgressService.getOverallStats();
    const bosses = this.state.clearedBossLevels.length;
    const qs = overall.questionsAttempted;
    const lvls = overall.levelsCompleted;

    // Composite genuine milestone points
    const rankPoints = qs + lvls * 10 + bosses * 50;

    if (rankPoints >= 500 || lvls >= 40 || bosses >= 5) {
      return {
        rank: 'Legend',
        icon: '👑',
        nextRank: null,
        progressPercent: 100,
        requirementText: 'Maximum Legend Rank Achieved!'
      };
    }
    if (rankPoints >= 300 || lvls >= 25 || bosses >= 3) {
      return {
        rank: 'Master',
        icon: '🔱',
        nextRank: 'Legend',
        progressPercent: Math.min(99, Math.round(((rankPoints - 300) / 200) * 100)),
        requirementText: '500 Wisdom Points or 5 Boss Clears for Legend'
      };
    }
    if (rankPoints >= 150 || lvls >= 12 || bosses >= 1) {
      return {
        rank: 'Champion',
        icon: '🏆',
        nextRank: 'Master',
        progressPercent: Math.min(99, Math.round(((rankPoints - 150) / 150) * 100)),
        requirementText: '300 Wisdom Points or 3 Boss Clears for Master'
      };
    }
    if (rankPoints >= 60 || lvls >= 5) {
      return {
        rank: 'Scholar',
        icon: '📜',
        nextRank: 'Champion',
        progressPercent: Math.min(99, Math.round(((rankPoints - 60) / 90) * 100)),
        requirementText: '150 Wisdom Points or 1 Boss Clear for Champion'
      };
    }
    if (rankPoints >= 20 || lvls >= 2) {
      return {
        rank: 'Explorer',
        icon: '🧭',
        nextRank: 'Scholar',
        progressPercent: Math.min(99, Math.round(((rankPoints - 20) / 40) * 100)),
        requirementText: '60 Wisdom Points or 5 Levels for Scholar'
      };
    }
    return {
      rank: 'Beginner',
      icon: '🌱',
      nextRank: 'Explorer',
      progressPercent: Math.min(99, Math.round((rankPoints / 20) * 100)),
      requirementText: 'Answer 20 Questions or Clear 2 Levels for Explorer'
    };
  }

  // Avatar & Cosmetic Shop
  public getShopState() {
    return {
      catalog: SHOP_CATALOG,
      purchasedIds: [...this.state.purchasedShopIds],
      equipped: { ...this.state.equipped },
      goldBalance: playerProgressService.getGoldBalance()
    };
  }

  public purchaseItem(itemId: string): { success: boolean; message: string; newBalance: number } {
    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item) return { success: false, message: 'Item not found.', newBalance: playerProgressService.getGoldBalance() };
    if (this.state.purchasedShopIds.includes(itemId)) {
      return { success: false, message: 'Already owned.', newBalance: playerProgressService.getGoldBalance() };
    }
    const balance = playerProgressService.getGoldBalance();
    if (balance < item.costGold) {
      return { success: false, message: `Need ${item.costGold - balance} more Gold.`, newBalance: balance };
    }

    const newBalance = playerProgressService.addGold(-item.costGold, `Shop Purchase: ${item.name}`);
    this.state.purchasedShopIds.push(itemId);
    this.state.equipped[item.category] = itemId;
    this.persist();
    return { success: true, message: `Unlocked & equipped ${item.name}!`, newBalance };
  }

  public equipItem(itemId: string): boolean {
    const item = SHOP_CATALOG.find(i => i.id === itemId);
    if (!item || !this.state.purchasedShopIds.includes(itemId)) return false;
    this.state.equipped[item.category] = itemId;
    this.persist();
    return true;
  }

  public getEquippedSummary() {
    const find = (id: string) => SHOP_CATALOG.find(i => i.id === id);
    return {
      avatar: find(this.state.equipped.avatar) || SHOP_CATALOG[0],
      outfit: find(this.state.equipped.outfit),
      accessory: find(this.state.equipped.accessory),
      frame: find(this.state.equipped.frame),
      theme: find(this.state.equipped.theme)
    };
  }

  public async syncLeaderboard(playerId: string, playerName: string) {
    const overall = playerProgressService.getOverallStats();
    const rank = this.getPlayerRank();
    const eq = this.getEquippedSummary();
    try {
      await fetch('/api/leaderboard/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerId,
          playerName,
          avatar: eq.avatar.icon,
          rankTitle: rank.rank,
          totalScore: overall.totalScore,
          goldCoins: overall.goldBalance,
          levelsCompleted: overall.levelsCompleted,
          accuracy: overall.accuracy
        })
      });
    } catch {
      // ignore network failure when offline
    }
  }
}

export const missionsAndRewardsService = new MissionsAndRewardsService();
