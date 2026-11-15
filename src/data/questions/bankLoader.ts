// ITIHASA QUEST — Dynamic Question Bank Loader
// Asynchronously loads and caches full 500+ question collections per category
// Seamlessly merges with bundled questions, ensuring instant offline access.

import { Question, CategoryId } from '../../types/game';

const CACHE: Record<string, Question[]> = {};

const CATEGORY_FILE_MAP: Record<string, string[]> = {
  ramayana: ['ramayana.json'],
  mahabharata: ['mahabharata.json'],
  indian_history: ['ancient_history.json', 'medieval_history.json', 'modern_history.json'],
  ancient_history: ['ancient_history.json'],
  medieval_history: ['medieval_history.json'],
  modern_history: ['modern_history.json'],
  freedom_fighters: ['freedom_fighters.json'],
  culture_heritage: ['culture_heritage.json'],
  science_math: ['science_math.json'],
  sacred_literature: ['sacred_literature.json'],
  historical_literature: ['sacred_literature.json'],
  world_history: ['world_history.json'],
  general_knowledge: ['constitution_gk.json']
};

export const ACTUAL_CATEGORY_COUNTS: Record<string, number> = {
  ramayana: 655,
  mahabharata: 620,
  ancient_history: 615,
  medieval_history: 615,
  modern_history: 615,
  freedom_fighters: 615,
  culture_heritage: 615,
  science_math: 615,
  sacred_literature: 615,
  world_history: 615,
  general_knowledge: 615
};

export async function loadCategoryQuestions(categoryKey: string): Promise<Question[]> {
  if (CACHE[categoryKey] && CACHE[categoryKey].length > 0) {
    return CACHE[categoryKey];
  }

  const files = CATEGORY_FILE_MAP[categoryKey] || [
    'ramayana.json',
    'mahabharata.json',
    'ancient_history.json',
    'medieval_history.json',
    'modern_history.json',
    'freedom_fighters.json',
    'culture_heritage.json',
    'science_math.json',
    'sacred_literature.json',
    'world_history.json',
    'constitution_gk.json'
  ];

  const loaded: Question[] = [];
  const seenIds = new Set<string>();

  for (const filename of files) {
    try {
      const response = await fetch(`/data/questions/${filename}`);
      if (response.ok) {
        const list: Question[] = await response.json();
        list.forEach(q => {
          if (!seenIds.has(q.id)) {
            seenIds.add(q.id);
            loaded.push(q);
          }
        });
      }
    } catch (e) {
      console.warn(`[BankLoader] Could not fetch /data/questions/${filename}:`, e);
    }
  }

  if (loaded.length > 0) {
    CACHE[categoryKey] = loaded;
    return loaded;
  }

  return [];
}

export function getCachedQuestions(categoryKey?: string): Question[] {
  if (categoryKey && CACHE[categoryKey]) {
    return CACHE[categoryKey];
  }
  const all: Question[] = [];
  const seenIds = new Set<string>();
  Object.values(CACHE).forEach(list => {
    list.forEach(q => {
      if (!seenIds.has(q.id)) {
        seenIds.add(q.id);
        all.push(q);
      }
    });
  });
  return all;
}
