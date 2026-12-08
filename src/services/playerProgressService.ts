// ITIHASA QUEST — Master Player Progress & Rewards Service
// Tracks overall statistics, theme-wise progress (all 11 themes), level records,
// real gold balance & transaction history, and recent activity log.
// Fully persistent and synced with Adventure Level progression.

import { adventureProgressService } from './adventureProgressService';
import { ADVENTURE_THEMES } from '../data/adventureThemes';

export interface GoldTransaction {
  id: string;
  timestamp: string;
  amount: number;
  reason: string;
  themeId?: string;
  levelNumber?: number;
}

export interface ActivityRecord {
  id: string;
  timestamp: string;
  themeId: string;
  themeName: string;
  levelNumber?: number; // null/undefined for Beginner Journey
  score: number;
  correctCount: number;
  totalQuestions: number;
  accuracy: number;
  goldEarned: number;
  mode: 'adventure' | 'beginner' | 'multiplayer';
}

export interface ThemeStatSummary {
  themeId: string;
  name: string;
  icon: string;
  quizzesPlayed: number;
  levelsCompleted: number;
  highestLevel: number;
  totalScore: number;
  correctCount: number;
  totalQuestions: number;
  accuracy: number;
  totalStars: number;
}

export interface OverallPlayerStats {
  totalQuizzes: number;
  levelsCompleted: number;
  questionsAttempted: number;
  questionsCorrect: number;
  questionsWrong: number;
  accuracy: number;
  totalScore: number;
  goldBalance: number;
  themesPlayed: number;
  playerLevel: number;
  levelTitle: string;
}

interface StoredProgressData {
  goldBalance: number;
  goldHistory: GoldTransaction[];
  recentActivity: ActivityRecord[];
  themeStats: Record<string, {
    quizzesPlayed: number;
    totalScore: number;
    correctCount: number;
    totalQuestions: number;
  }>;
}

const MASTER_STORAGE_KEY = 'itihasa_player_progress_master_v1';

class PlayerProgressService {
  private data: StoredProgressData = {
    goldBalance: 150, // Welcome gift
    goldHistory: [
      {
        id: 'welcome-bonus',
        timestamp: new Date().toISOString(),
        amount: 150,
        reason: 'Welcome to Itihasa Quest'
      }
    ],
    recentActivity: [],
    themeStats: {}
  };

  private isLoaded = false;

  constructor() {
    this.ensureLoaded();
  }

  private ensureLoaded(): void {
    if (this.isLoaded) return;
    try {
      const raw = localStorage.getItem(MASTER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.data = {
          goldBalance: typeof parsed.goldBalance === 'number' ? parsed.goldBalance : 150,
          goldHistory: Array.isArray(parsed.goldHistory) ? parsed.goldHistory : [],
          recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
          themeStats: parsed.themeStats || {}
        };
      }
    } catch (e) {
      console.warn('[PlayerProgressService] Failed to load localStorage:', e);
    }
    this.isLoaded = true;
  }

  private persist(): void {
    try {
      localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('[PlayerProgressService] Failed to save localStorage:', e);
    }
  }

  public getGoldBalance(): number {
    this.ensureLoaded();
    return this.data.goldBalance;
  }

  public getGoldHistory(): GoldTransaction[] {
    this.ensureLoaded();
    return [...this.data.goldHistory].reverse();
  }

  public getRecentActivity(limit: number = 20): ActivityRecord[] {
    this.ensureLoaded();
    return [...this.data.recentActivity].reverse().slice(0, limit);
  }

  public addGold(amount: number, reason: string, themeId?: string, levelNumber?: number): number {
    this.ensureLoaded();
    this.data.goldBalance = Math.max(0, this.data.goldBalance + amount);
    this.data.goldHistory.push({
      id: `gold-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      amount,
      reason,
      themeId,
      levelNumber
    });
    this.persist();
    return this.data.goldBalance;
  }

  public recordQuizCompletion(params: {
    themeId: string;
    themeName: string;
    levelNumber?: number;
    score: number;
    correctCount: number;
    wrongCount: number;
    totalQuestions: number;
    mode: 'adventure' | 'beginner' | 'multiplayer';
  }): { goldAwarded: number; newGoldBalance: number } {
    this.ensureLoaded();
    const { themeId, themeName, levelNumber, score, correctCount, totalQuestions, mode } = params;

    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    // Calculate Gold Rewards:
    // Base gold for quiz completion: 20
    // Bonus for high score / accuracy
    let goldAwarded = 20;
    let reason = `${themeName} Quiz Completed`;

    if (mode === 'adventure' && levelNumber) {
      goldAwarded = 50; // Adventure completion
      if (accuracy >= 80) {
        goldAwarded += 30; // 3-star bonus
        reason = `${themeName} Level ${levelNumber} Mastered (3 Stars)`;
      } else if (accuracy >= 50) {
        goldAwarded += 15;
        reason = `${themeName} Level ${levelNumber} Completed (2 Stars)`;
      } else {
        reason = `${themeName} Level ${levelNumber} Completed`;
      }
    } else if (mode === 'beginner') {
      goldAwarded = 30;
      reason = `${themeName} Beginner Journey Complete`;
    }

    // Award Gold
    this.addGold(goldAwarded, reason, themeId, levelNumber);

    // Update Theme Stats
    if (!this.data.themeStats[themeId]) {
      this.data.themeStats[themeId] = {
        quizzesPlayed: 0,
        totalScore: 0,
        correctCount: 0,
        totalQuestions: 0
      };
    }
    const tStat = this.data.themeStats[themeId];
    tStat.quizzesPlayed += 1;
    tStat.totalScore += score;
    tStat.correctCount += correctCount;
    tStat.totalQuestions += totalQuestions;

    // Record Activity
    this.data.recentActivity.push({
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      themeId,
      themeName,
      levelNumber,
      score,
      correctCount,
      totalQuestions,
      accuracy,
      goldEarned: goldAwarded,
      mode
    });

    // Keep recent activity bounded to last 100 entries
    if (this.data.recentActivity.length > 100) {
      this.data.recentActivity = this.data.recentActivity.slice(-100);
    }

    this.persist();
    return { goldAwarded, newGoldBalance: this.data.goldBalance };
  }

  public getThemeStats(themeId: string): ThemeStatSummary {
    this.ensureLoaded();
    const meta = ADVENTURE_THEMES.find(t => t.id === themeId) || {
      id: themeId,
      name: themeId,
      icon: '🏛️'
    };

    const stored = this.data.themeStats[themeId] || {
      quizzesPlayed: 0,
      totalScore: 0,
      correctCount: 0,
      totalQuestions: 0
    };

    const advProgress = adventureProgressService.getThemeProgress(themeId);
    const completedLevelsCount = Object.values(advProgress.completedLevels).filter(l => l.completed).length;
    const totalStars = Object.values(advProgress.completedLevels).reduce((acc, l) => acc + (l.stars || 0), 0);

    const accuracy = stored.totalQuestions > 0
      ? Math.round((stored.correctCount / stored.totalQuestions) * 100)
      : 0;

    return {
      themeId,
      name: meta.name,
      icon: meta.icon,
      quizzesPlayed: Math.max(stored.quizzesPlayed, completedLevelsCount),
      levelsCompleted: completedLevelsCount,
      highestLevel: advProgress.highestUnlockedLevel,
      totalScore: stored.totalScore,
      correctCount: stored.correctCount,
      totalQuestions: stored.totalQuestions,
      accuracy,
      totalStars
    };
  }

  public getAllThemeStats(): ThemeStatSummary[] {
    return ADVENTURE_THEMES.map(theme => this.getThemeStats(theme.id));
  }

  public getOverallStats(): OverallPlayerStats {
    this.ensureLoaded();
    const allThemes = this.getAllThemeStats();

    let totalQuizzes = 0;
    let levelsCompleted = 0;
    let questionsAttempted = 0;
    let questionsCorrect = 0;
    let totalScore = 0;
    let themesPlayed = 0;

    for (const ts of allThemes) {
      totalQuizzes += ts.quizzesPlayed;
      levelsCompleted += ts.levelsCompleted;
      questionsAttempted += ts.totalQuestions;
      questionsCorrect += ts.correctCount;
      totalScore += ts.totalScore;
      if (ts.quizzesPlayed > 0 || ts.levelsCompleted > 0) {
        themesPlayed += 1;
      }
    }

    const questionsWrong = Math.max(0, questionsAttempted - questionsCorrect);
    const accuracy = questionsAttempted > 0
      ? Math.round((questionsCorrect / questionsAttempted) * 100)
      : 0;

    // Calculate player rank title and level based on score + levels completed
    const levelNumber = Math.max(1, Math.floor(totalScore / 500) + levelsCompleted);
    let levelTitle = 'Seeker of Wisdom';
    if (levelNumber >= 30) levelTitle = 'Paramahamsa of Knowledge';
    else if (levelNumber >= 20) levelTitle = 'Grand Historian & Sage';
    else if (levelNumber >= 15) levelTitle = 'Dharma Guardian';
    else if (levelNumber >= 10) levelTitle = 'Itihasa Scholar';
    else if (levelNumber >= 5) levelTitle = 'Vedic Explorer';
    else if (levelNumber >= 2) levelTitle = 'Curious Initiate';

    return {
      totalQuizzes,
      levelsCompleted,
      questionsAttempted,
      questionsCorrect,
      questionsWrong,
      accuracy,
      totalScore,
      goldBalance: this.data.goldBalance,
      themesPlayed,
      playerLevel: levelNumber,
      levelTitle
    };
  }
}

export const playerProgressService = new PlayerProgressService();
