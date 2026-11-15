// ITIHASA QUEST — Permanent No-Repeat Question History Service
// Guarantees that once a question is seen/answered by a player, it is NEVER shown again.
// Persists permanently across sessions, levels, reloads, and category re-plays.

import { Question } from '../types/game';

export interface QuestionHistoryRecord {
  playerId: string;
  questionId: string;
  category: string;
  subCategory?: string;
  timestamp: string; // ISO 8601
  status: 'seen' | 'answered';
  result?: 'correct' | 'incorrect';
  selectedOption?: string;
}

export interface CategoryCompletionStats {
  isCompleted: boolean;
  totalAvailable: number;
  seenCount: number;
  unseenCount: number;
  correctCount: number;
  incorrectCount: number;
  percentCompleted: number;
}

const PLAYER_ID_KEY = 'itihasa_permanent_player_id_v2';
const HISTORY_STORAGE_KEY = 'itihasa_permanent_question_history_v2';

class QuestionHistoryService {
  private memoryCache: Map<string, QuestionHistoryRecord> = new Map();
  private isLoaded = false;

  constructor() {
    this.ensureLoaded();
  }

  // 1. Get or create permanent Player ID
  public getPlayerId(): string {
    try {
      let pid = localStorage.getItem(PLAYER_ID_KEY);
      if (!pid) {
        pid = 'player_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
        localStorage.setItem(PLAYER_ID_KEY, pid);
      }
      return pid;
    } catch {
      return 'player_fallback_session';
    }
  }

  // 2. Set authenticated Player ID (when logging in)
  public setPlayerId(newPlayerId: string): void {
    try {
      localStorage.setItem(PLAYER_ID_KEY, newPlayerId);
      this.isLoaded = false;
      this.ensureLoaded();
    } catch {
      // ignore
    }
  }

  // 3. Load history records into memory cache
  private ensureLoaded(): void {
    if (this.isLoaded) return;
    this.memoryCache.clear();
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const list: QuestionHistoryRecord[] = JSON.parse(raw);
        const pid = this.getPlayerId();
        list.forEach(rec => {
          if (rec.playerId === pid) {
            this.memoryCache.set(rec.questionId, rec);
          }
        });
      }
    } catch (e) {
      console.error('Failed to parse question history:', e);
    }
    this.isLoaded = true;
  }

  // 4. Save cache to localStorage
  private persist(): void {
    try {
      const allRecords: QuestionHistoryRecord[] = [];
      // Read all records to preserve other players on same device
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      const pid = this.getPlayerId();

      if (raw) {
        const existing: QuestionHistoryRecord[] = JSON.parse(raw);
        existing.forEach(r => {
          if (r.playerId !== pid) allRecords.push(r);
        });
      }

      this.memoryCache.forEach(rec => allRecords.push(rec));
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(allRecords));
    } catch (e) {
      console.error('Failed to persist question history:', e);
    }
  }

  // 5. Check if question was already shown
  public hasQuestionBeenSeen(questionId: string): boolean {
    this.ensureLoaded();
    return this.memoryCache.has(questionId);
  }

  // 6. Record question as shown (invoked BEFORE presenting question to user)
  public markQuestionShown(q: Question): void {
    this.ensureLoaded();
    const pid = this.getPlayerId();
    const existing = this.memoryCache.get(q.id);

    const record: QuestionHistoryRecord = {
      playerId: pid,
      questionId: q.id,
      category: q.category,
      subCategory: q.subCategory,
      timestamp: new Date().toISOString(),
      status: 'seen',
      result: existing?.result
    };

    this.memoryCache.set(q.id, record);
    this.persist();
  }

  // 7. Record answer attempt result
  public recordAnswerAttempt(questionId: string, isCorrect: boolean, selectedOption?: string): void {
    this.ensureLoaded();
    const rec = this.memoryCache.get(questionId);
    if (rec) {
      rec.status = 'answered';
      rec.result = isCorrect ? 'correct' : 'incorrect';
      rec.selectedOption = selectedOption;
      rec.timestamp = new Date().toISOString();
      this.persist();
    }
  }

  // 8. Get all seen IDs for this player (optionally filtered by category)
  public getSeenQuestionIds(categoryId?: string): Set<string> {
    this.ensureLoaded();
    const ids = new Set<string>();
    this.memoryCache.forEach((rec, qid) => {
      if (!categoryId || rec.category === categoryId) {
        ids.add(qid);
      }
    });
    return ids;
  }

  // 9. Filter out all seen questions from a pool
  public getUnseenQuestions(pool: Question[]): Question[] {
    this.ensureLoaded();
    return pool.filter(q => !this.memoryCache.has(q.id));
  }

  // 10. Select random unseen questions with strict no-repeat guarantee
  public selectUnseenQuestions(
    pool: Question[],
    count: number = 10
  ): {
    selected: Question[];
    isExhausted: boolean;
    unseenCount: number;
    totalAvailable: number;
  } {
    const unseen = this.getUnseenQuestions(pool);
    const totalAvailable = pool.length;
    const unseenCount = unseen.length;

    if (unseenCount === 0) {
      return {
        selected: [],
        isExhausted: true,
        unseenCount: 0,
        totalAvailable
      };
    }

    // Fisher-Yates shuffle unseen pool
    const shuffled = [...unseen];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const selected = shuffled.slice(0, Math.min(count, shuffled.length));

    // Immediately mark selected questions as seen
    selected.forEach(q => this.markQuestionShown(q));

    return {
      selected,
      isExhausted: false,
      unseenCount,
      totalAvailable
    };
  }

  // 11. Get category completion statistics
  public getCategoryCompletionStats(pool: Question[], categoryId?: string): CategoryCompletionStats {
    this.ensureLoaded();
    const filteredPool = categoryId ? pool.filter(q => q.category === categoryId) : pool;
    const totalAvailable = filteredPool.length;

    let seenCount = 0;
    let correctCount = 0;
    let incorrectCount = 0;

    filteredPool.forEach(q => {
      const rec = this.memoryCache.get(q.id);
      if (rec) {
        seenCount++;
        if (rec.result === 'correct') correctCount++;
        else if (rec.result === 'incorrect') incorrectCount++;
      }
    });

    const unseenCount = Math.max(0, totalAvailable - seenCount);
    const isCompleted = totalAvailable > 0 && unseenCount === 0;
    const percentCompleted = totalAvailable > 0 ? Math.round((seenCount / totalAvailable) * 100) : 0;

    return {
      isCompleted,
      totalAvailable,
      seenCount,
      unseenCount,
      correctCount,
      incorrectCount,
      percentCompleted
    };
  }

  // 12. Reset question history for a single category (explicit user choice only)
  public resetCategoryHistory(categoryId: string): void {
    this.ensureLoaded();
    const toDelete: string[] = [];
    this.memoryCache.forEach((rec, qid) => {
      if (rec.category === categoryId) toDelete.push(qid);
    });
    toDelete.forEach(id => this.memoryCache.delete(id));
    this.persist();
  }

  // 13. Reset all question history for this player (explicit user choice only)
  public resetAllHistory(): void {
    this.ensureLoaded();
    this.memoryCache.clear();
    this.persist();
  }
}

export const questionHistoryService = new QuestionHistoryService();
