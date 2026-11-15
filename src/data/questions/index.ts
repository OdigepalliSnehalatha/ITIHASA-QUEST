import { Question, CategoryId, Difficulty } from '../../types/game';
import { historyQuestions } from './historyQuestions';
import { ramayanaQuestions } from './ramayanaQuestions';
import { mahabharataQuestions } from './mahabharataQuestions';
import { sacredLiteratureQuestions } from './sacredLiteratureQuestions';
import { historicalLiteratureQuestions } from './historicalLiteratureQuestions';
import { cultureHeritageQuestions } from './cultureHeritageQuestions';
import { scienceMathQuestions } from './scienceMathQuestions';
import { generalKnowledgeQuestions } from './generalKnowledgeQuestions';
import { questionHistoryService, CategoryCompletionStats } from '../../services/questionHistoryService';
import { loadCategoryQuestions, getCachedQuestions, ACTUAL_CATEGORY_COUNTS } from './bankLoader';

export { questionHistoryService, ACTUAL_CATEGORY_COUNTS };
export type { CategoryCompletionStats };

const BASE_QUESTIONS: Question[] = [
  ...historyQuestions,
  ...ramayanaQuestions,
  ...mahabharataQuestions,
  ...sacredLiteratureQuestions,
  ...historicalLiteratureQuestions,
  ...cultureHeritageQuestions,
  ...scienceMathQuestions,
  ...generalKnowledgeQuestions,
];

const LOCAL_STORAGE_CUSTOM_QUESTIONS = 'itihasa_custom_questions_v1';

export function getCustomQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CUSTOM_QUESTIONS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load custom questions from localStorage:', e);
    return [];
  }
}

export function saveCustomQuestions(questions: Question[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_CUSTOM_QUESTIONS, JSON.stringify(questions));
  } catch (e) {
    console.error('Failed to save custom questions to localStorage:', e);
  }
}

export function getAllQuestions(): Question[] {
  const custom = getCustomQuestions();
  const cached = getCachedQuestions();
  // Filter out any duplicates by ID
  const map = new Map<string, Question>();
  BASE_QUESTIONS.forEach(q => map.set(q.id, q));
  cached.forEach(q => map.set(q.id, q));
  custom.forEach(q => map.set(q.id, q));
  return Array.from(map.values());
}

export function getTotalQuestionCount(): number {
  return getAllQuestions().length;
}

export function getQuestionsByCategory(category?: CategoryId): Question[] {
  const all = getAllQuestions();
  if (!category) return all;
  return all.filter(q => q.category === category);
}

export function getQuestionsByFilter(options: {
  category?: CategoryId | 'all';
  difficulty?: Difficulty | 'all';
  searchTerm?: string;
}): Question[] {
  let list = getAllQuestions();

  if (options.category && options.category !== 'all') {
    list = list.filter(q => q.category === options.category);
  }

  if (options.difficulty && options.difficulty !== 'all') {
    list = list.filter(q => q.difficulty === options.difficulty);
  }

  if (options.searchTerm && options.searchTerm.trim() !== '') {
    const term = options.searchTerm.toLowerCase().trim();
    list = list.filter(q =>
      q.question.toLowerCase().includes(term) ||
      q.explanation.toLowerCase().includes(term) ||
      (q.subCategory && q.subCategory.toLowerCase().includes(term)) ||
      (Array.isArray(q.options) && q.options.some(opt => opt.toLowerCase().includes(term)))
    );
  }

  return list;
}

export interface QuizQuestionsResult {
  questions: Question[];
  isExhausted: boolean;
  unseenCount: number;
  totalAvailable: number;
}

export function getRandomQuizQuestions(options: {
  count?: number;
  category?: CategoryId | 'all';
  difficulty?: Difficulty | 'all';
  excludeIds?: string[];
}): Question[] {
  const count = options.count || 10;
  let pool = getQuestionsByFilter({
    category: options.category,
    difficulty: options.difficulty,
  });

  if (options.excludeIds && options.excludeIds.length > 0) {
    const excludeSet = new Set(options.excludeIds);
    pool = pool.filter(q => !excludeSet.has(q.id));
  }

  // Pass through permanent no-repeat filter
  const result = questionHistoryService.selectUnseenQuestions(pool, count);
  return result.selected;
}

export async function getUnseenQuizQuestionsAsync(options: {
  count?: number;
  category?: string;
  difficulty?: Difficulty | 'all';
}): Promise<QuizQuestionsResult> {
  const count = options.count || 10;
  const categoryKey = options.category || 'all';

  // 1. Ensure category questions are loaded from public/data/questions/*.json
  let pool: Question[] = [];
  if (categoryKey !== 'all') {
    pool = await loadCategoryQuestions(categoryKey);
  } else {
    // Load all category questions
    const allCategories = [
      'ramayana',
      'mahabharata',
      'ancient_history',
      'medieval_history',
      'modern_history',
      'freedom_fighters',
      'culture_heritage',
      'science_math',
      'sacred_literature',
      'world_history',
      'general_knowledge'
    ];
    for (const cat of allCategories) {
      await loadCategoryQuestions(cat);
    }
    pool = getAllQuestions();
  }

  // 2. If pool is still empty (e.g. offline/fallback), use base questions
  if (pool.length === 0) {
    pool = getQuestionsByCategory(categoryKey as CategoryId);
  }

  // 3. Filter by difficulty if specified
  if (options.difficulty && options.difficulty !== 'all') {
    const diff = options.difficulty;
    const diffPool = pool.filter(q => q.difficulty === diff);
    if (diffPool.length >= count) {
      pool = diffPool;
    }
  }

  // 4. Filter through permanent no-repeat service
  const selection = questionHistoryService.selectUnseenQuestions(pool, count);

  return {
    questions: selection.selected,
    isExhausted: selection.isExhausted,
    unseenCount: selection.unseenCount,
    totalAvailable: selection.totalAvailable
  };
}

export function addCustomQuestion(newQ: Omit<Question, 'id'> & { id?: string }): { success: boolean; message: string; question?: Question } {
  const all = getAllQuestions();

  // Check for duplicate question text
  const normalizedText = newQ.question.trim().toLowerCase();
  const existing = all.find(q => q.question.trim().toLowerCase() === normalizedText);
  if (existing) {
    return { success: false, message: 'A question with this exact wording already exists in the question bank!' };
  }

  const customQ: Question = {
    ...newQ,
    id: newQ.id || `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
  };

  const custom = getCustomQuestions();
  custom.push(customQ);
  saveCustomQuestions(custom);

  return { success: true, message: 'Question successfully added to question bank!', question: customQ };
}

export function importQuestionsFromJson(jsonStr: string): { success: boolean; importedCount: number; message: string } {
  try {
    const parsed = JSON.parse(jsonStr);
    if (!Array.isArray(parsed)) {
      return { success: false, importedCount: 0, message: 'JSON must contain an array of question objects.' };
    }

    const currentAll = getAllQuestions();
    const existingTexts = new Set(currentAll.map(q => q.question.trim().toLowerCase()));
    const custom = getCustomQuestions();
    let count = 0;

    for (const item of parsed) {
      if (!item.question || !item.correctAnswer || !item.category) continue;
      const normalized = item.question.trim().toLowerCase();
      if (existingTexts.has(normalized)) continue;

      const q: Question = {
        id: item.id || `imported_${Date.now()}_${count}`,
        category: item.category || 'general_knowledge',
        subCategory: item.subCategory || 'Imported Collection',
        format: item.format || 'mcq',
        difficulty: item.difficulty || 'Medium',
        question: item.question,
        options: item.options || ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: item.correctAnswer,
        explanation: item.explanation || 'Verified historical question.',
        sourceReference: item.sourceReference || 'User Import',
        points: item.points || 100,
        hint: item.hint || ''
      };

      custom.push(q);
      existingTexts.add(normalized);
      count++;
    }

    saveCustomQuestions(custom);
    return { success: true, importedCount: count, message: `Successfully imported ${count} new questions!` };
  } catch (e: unknown) {
    return { success: false, importedCount: 0, message: `Failed to parse JSON: ${(e as Error).message}` };
  }
}

export function exportQuestionsToJson(): string {
  const all = getAllQuestions();
  return JSON.stringify(all, null, 2);
}

export const CATEGORY_INFO: Record<CategoryId, { name: string; icon: string; description: string; color: string }> = {
  indian_history: {
    name: 'Indian History',
    icon: '🏰',
    description: 'Indus Valley, Maurya, Gupta, Vijayanagara, Maratha, and Freedom Struggle',
    color: '#F59E0B'
  },
  ramayana: {
    name: 'Ramayana',
    icon: '🏹',
    description: 'Valmiki Ramayana, Ramcharitmanas, Kandas, Sri Rama, Hanuman & Lanka',
    color: '#EF4444'
  },
  mahabharata: {
    name: 'Mahabharata',
    icon: '⚔️',
    description: 'Pandavas, Kauravas, Krishna, Arjuna, Kurukshetra War, and Parvas',
    color: '#8B5CF6'
  },
  sacred_literature: {
    name: 'Sacred Literature',
    icon: '📜',
    description: 'Vedas, Upanishads, Bhagavad Gita, Puranas, Tripitaka, and Guru Granth Sahib',
    color: '#10B981'
  },
  historical_literature: {
    name: 'Historical Literature',
    icon: '📚',
    description: 'Arthashastra, Indica, Rajatarangini, Thirukkural, and Panchatantra',
    color: '#3B82F6'
  },
  culture_heritage: {
    name: 'Culture & Heritage',
    icon: '🪔',
    description: 'Classical dances, festivals, music, temples, UNESCO World Heritage Sites',
    color: '#EC4899'
  },
  science_math: {
    name: 'Science & Mathematics',
    icon: '🔭',
    description: 'Aryabhata, Sushruta, Charaka, Brahmagupta, Ramanujan, and Kalam',
    color: '#06B6D4'
  },
  general_knowledge: {
    name: 'General Knowledge',
    icon: '🌐',
    description: 'Indian Constitution, geography, national symbols, and world civilizations',
    color: '#F97316'
  }
};
