// ITIHASA QUEST — 11-Theme Beginner Journey Service
// Provides a dedicated 10-question introductory journey for EVERY one of the 11 themes (110 questions total).
// Saves progress separately from main adventure maps.

import { Question } from '../types/game';
import { loadCategoryQuestions } from '../data/questions/bankLoader';
import { questionHistoryService } from './questionHistoryService';

export interface BeginnerThemeInfo {
  id: string;
  name: string;
  categoryKey: string;
  subtitle: string;
  icon: string;
  accentColor: string;
  description: string;
  totalQuestions: number; // exactly 10
}

export interface BeginnerThemeProgress {
  completed: boolean;
  score: number;
  correctCount: number;
  totalQuestions: number;
  completedAt?: string;
}

export const BEGINNER_THEMES: BeginnerThemeInfo[] = [
  {
    id: 'ramayana',
    name: 'Ramayana',
    categoryKey: 'ramayana',
    subtitle: 'Epic of Sri Rama, Sita, Lakshmana & Hanuman',
    icon: '🏹',
    accentColor: '#F59E0B',
    description: 'Learn the sacred journey from Ayodhya to Lanka and the ideals of Dharma.',
    totalQuestions: 10
  },
  {
    id: 'mahabharata',
    name: 'Mahabharata',
    categoryKey: 'mahabharata',
    subtitle: 'Kurukshetra, Divine Gita & Sovereign Righteousness',
    icon: '🛞',
    accentColor: '#6366F1',
    description: 'Explore the great epic of Pandavas, Kauravas, Krishna’s chariot and the Bhagavad Gita.',
    totalQuestions: 10
  },
  {
    id: 'ancient_history',
    name: 'Ancient Indian History',
    categoryKey: 'ancient_history',
    subtitle: 'Indus Valley, Vedic Age & Great Empires',
    icon: '🏛️',
    accentColor: '#D97706',
    description: 'Discover Harappa, Mohenjo-daro, Mauryan and Gupta civilizational golden ages.',
    totalQuestions: 10
  },
  {
    id: 'medieval_history',
    name: 'Medieval Indian History',
    categoryKey: 'medieval_history',
    subtitle: 'Forts, Palaces, Cholas & Rajput Kingdoms',
    icon: '🏰',
    accentColor: '#B45309',
    description: 'Journey through medieval architecture, mighty stone citadels, and royal dynasties.',
    totalQuestions: 10
  },
  {
    id: 'modern_history',
    name: 'Modern Indian History',
    categoryKey: 'modern_history',
    subtitle: 'Colonial Era, Renaissance & Nation Building',
    icon: '📜',
    accentColor: '#3B82F6',
    description: 'Understand the transformative events shaping modern Indian society.',
    totalQuestions: 10
  },
  {
    id: 'freedom_fighters',
    name: 'Indian Freedom Fighters',
    categoryKey: 'freedom_fighters',
    subtitle: 'Champions of Swaraj & National Liberty',
    icon: '🇮🇳',
    accentColor: '#EA580C',
    description: 'Honor the sacrifices of leaders and martyrs who fought for independence.',
    totalQuestions: 10
  },
  {
    id: 'culture_heritage',
    name: 'Indian Culture and Heritage',
    categoryKey: 'culture_heritage',
    subtitle: 'Classical Arts, Festivals & Living Traditions',
    icon: '🪔',
    accentColor: '#A855F7',
    description: 'Immerse in classical dances, architectural marvels, music, and sacred festivals.',
    totalQuestions: 10
  },
  {
    id: 'science_math',
    name: 'Indian Science and Mathematics',
    categoryKey: 'science_math',
    subtitle: 'Aryabhata, Zero, Astronomy & Medicine',
    icon: '🔬',
    accentColor: '#06B6D4',
    description: 'Celebrate ancient and modern scientific discoveries, mathematics, and astronomy.',
    totalQuestions: 10
  },
  {
    id: 'sacred_literature',
    name: 'Sacred Books and Literature',
    categoryKey: 'sacred_literature',
    subtitle: 'Vedas, Upanishads & Classical Sanskrit',
    icon: '📖',
    accentColor: '#EAB308',
    description: 'Delve into the eternal wisdom of Vedic hymns, Darshanas, and timeless epics.',
    totalQuestions: 10
  },
  {
    id: 'world_history',
    name: 'World History',
    categoryKey: 'world_history',
    subtitle: 'Civilizations, Empires & Global Milestones',
    icon: '🌍',
    accentColor: '#2563EB',
    description: 'Explore the parallel journeys of global ancient civilizations across the earth.',
    totalQuestions: 10
  },
  {
    id: 'general_knowledge',
    name: 'Indian Constitution and General Knowledge',
    categoryKey: 'general_knowledge',
    subtitle: 'Democracy, Rights & National Heritage',
    icon: '⚖️',
    accentColor: '#10B981',
    description: 'Master the democratic institutions, fundamental rights, and national symbols of India.',
    totalQuestions: 10
  }
];

const STORAGE_KEY_BEGINNER_PROGRESS = 'itihasa_beginner_theme_progress_v2';

class BeginnerJourneyService {
  /**
   * Loads exactly 10 questions for a specific theme.
   * Total across all 11 themes = 110 unique questions.
   */
  async loadThemeBeginnerQuestions(themeId: string): Promise<Question[]> {
    const theme = BEGINNER_THEMES.find(t => t.id === themeId) || BEGINNER_THEMES[0];
    const pool = await loadCategoryQuestions(theme.categoryKey);

    if (!pool || pool.length === 0) {
      return [];
    }

    // Filter beginner questions (prefer easy / unattempted)
    const selected: Question[] = [];
    const usedIds = new Set<string>();

    // Pass 1: Unseen easy questions
    for (const q of pool) {
      if (selected.length >= 10) break;
      if (!questionHistoryService.hasSeenQuestion(q.id) && q.difficulty === 'easy') {
        selected.push(q);
        usedIds.add(q.id);
      }
    }

    // Pass 2: Any unseen questions for this theme
    if (selected.length < 10) {
      for (const q of pool) {
        if (selected.length >= 10) break;
        if (!usedIds.has(q.id) && !questionHistoryService.hasSeenQuestion(q.id)) {
          selected.push(q);
          usedIds.add(q.id);
        }
      }
    }

    // Pass 3: Pool fill up to exactly 10
    if (selected.length < 10) {
      for (const q of pool) {
        if (selected.length >= 10) break;
        if (!usedIds.has(q.id)) {
          selected.push(q);
          usedIds.add(q.id);
        }
      }
    }

    return selected.slice(0, 10);
  }

  saveThemeProgress(themeId: string, result: BeginnerThemeProgress): void {
    try {
      const all = this.getAllProgress();
      all[themeId] = result;
      localStorage.setItem(STORAGE_KEY_BEGINNER_PROGRESS, JSON.stringify(all));
    } catch {
      // ignore
    }
  }

  getThemeProgress(themeId: string): BeginnerThemeProgress | null {
    const all = this.getAllProgress();
    return all[themeId] || null;
  }

  getAllProgress(): Record<string, BeginnerThemeProgress> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BEGINNER_PROGRESS);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {};
  }

  getCompletedThemeCount(): number {
    const all = this.getAllProgress();
    return Object.values(all).filter(p => p.completed).length;
  }
}

export const beginnerJourneyService = new BeginnerJourneyService();
