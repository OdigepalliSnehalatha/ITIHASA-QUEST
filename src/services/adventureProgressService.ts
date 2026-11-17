// ITIHASA QUEST — Adventure Level Progress Service
// Manages Candy Crush-style level unlocking, stars, and scores across all 11 themes.
// Persists permanently in localStorage under 'itihasa_adventure_progress_v4'.

export const QUESTIONS_PER_LEVEL = 10;

export interface LevelRecord {
  completed: boolean;
  stars: number; // 1, 2, or 3
  highScore: number;
  correctCount: number;
  completedAt?: string;
}

export interface ThemeProgressData {
  highestUnlockedLevel: number; // starts at 1
  completedLevels: Record<number, LevelRecord>;
}

const STORAGE_KEY = 'itihasa_adventure_progress_v4';

class AdventureProgressService {
  private cache: Record<string, ThemeProgressData> = {};
  private isLoaded = false;

  constructor() {
    this.ensureLoaded();
  }

  private ensureLoaded(): void {
    if (this.isLoaded) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        this.cache = JSON.parse(raw);
      }
    } catch (e) {
      console.warn('[AdventureProgress] Failed to load localStorage:', e);
    }
    this.isLoaded = true;
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
    } catch (e) {
      console.error('[AdventureProgress] Failed to persist progress:', e);
    }
  }

  public getThemeProgress(themeId: string): ThemeProgressData {
    this.ensureLoaded();
    if (!this.cache[themeId]) {
      this.cache[themeId] = {
        highestUnlockedLevel: 1,
        completedLevels: {}
      };
    }
    return this.cache[themeId];
  }

  public getHighestUnlockedLevel(themeId: string): number {
    return this.getThemeProgress(themeId).highestUnlockedLevel;
  }

  public isLevelUnlocked(themeId: string, levelNumber: number): boolean {
    if (levelNumber === 1) return true;
    const progress = this.getThemeProgress(themeId);
    return levelNumber <= progress.highestUnlockedLevel;
  }

  public getLevelRecord(themeId: string, levelNumber: number): LevelRecord | null {
    const progress = this.getThemeProgress(themeId);
    return progress.completedLevels[levelNumber] || null;
  }

  public getCompletedLevelsCount(themeId: string): number {
    const progress = this.getThemeProgress(themeId);
    return Object.values(progress.completedLevels).filter(r => r.completed).length;
  }

  public getTotalStarsForTheme(themeId: string): number {
    const progress = this.getThemeProgress(themeId);
    return Object.values(progress.completedLevels).reduce((acc, r) => acc + (r.stars || 0), 0);
  }

  public recordLevelComplete(
    themeId: string,
    levelNumber: number,
    correctCount: number,
    score: number,
    totalQuestionsInLevel: number = QUESTIONS_PER_LEVEL
  ): { starsEarned: number; nextLevelUnlocked: boolean; isThemeMastered: boolean } {
    this.ensureLoaded();
    const progress = this.getThemeProgress(themeId);

    // Calculate stars (3 stars = >= 80%, 2 stars = >= 50%, 1 star = >= 30%)
    const ratio = totalQuestionsInLevel > 0 ? correctCount / totalQuestionsInLevel : 0;
    let stars = 1;
    if (ratio >= 0.8) stars = 3;
    else if (ratio >= 0.5) stars = 2;

    const existing = progress.completedLevels[levelNumber];
    progress.completedLevels[levelNumber] = {
      completed: true,
      stars: Math.max(existing?.stars || 0, stars),
      highScore: Math.max(existing?.highScore || 0, score),
      correctCount: Math.max(existing?.correctCount || 0, correctCount),
      completedAt: new Date().toISOString()
    };

    // Unlock next level if this level is completed and next was locked
    let nextLevelUnlocked = false;
    if (levelNumber >= progress.highestUnlockedLevel) {
      progress.highestUnlockedLevel = levelNumber + 1;
      nextLevelUnlocked = true;
    }

    this.persist();

    return {
      starsEarned: stars,
      nextLevelUnlocked,
      isThemeMastered: false
    };
  }

  public resetThemeProgress(themeId: string): void {
    this.ensureLoaded();
    this.cache[themeId] = {
      highestUnlockedLevel: 1,
      completedLevels: {}
    };
    this.persist();
  }
}

export const adventureProgressService = new AdventureProgressService();
