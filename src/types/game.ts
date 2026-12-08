export type CategoryId =
  | 'indian_history'
  | 'ramayana'
  | 'mahabharata'
  | 'sacred_literature'
  | 'historical_literature'
  | 'culture_heritage'
  | 'science_math'
  | 'general_knowledge';

export type Difficulty = 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Expert';

export type QuestionFormat =
  | 'mcq'
  | 'true_false'
  | 'match_following'
  | 'identify_personality'
  | 'identify_monument'
  | 'identify_book'
  | 'chronological';

export interface MatchPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  category: CategoryId;
  subCategory?: string;
  format: QuestionFormat;
  difficulty: Difficulty;
  question: string;
  options?: string[]; // for mcq, identify
  correctAnswer: string | number | boolean | string[]; // string for mcq, boolean for tf, string[] for chron/match
  matchPairs?: MatchPair[]; // for match_following
  chronologicalItems?: string[]; // items to arrange in chronological order
  explanation: string;
  sourceReference?: string;
  points: number;
  hint?: string;
}

export type CartoonReactionType =
  | 'idle'
  | 'correct_single'          // Rule A: Jerry celebrates happily, dances, collects cheese, Tom surprised
  | 'wrong_single'            // Rule B: Tom chases Jerry, Jerry runs funny, "Oops! Try Again!"
  | 'streak_three_correct'    // Rule C: Tom & Jerry funny celebration together, fireworks, stars
  | 'streak_three_wrong'      // Rule D: Tom catches Jerry comically, "Don't Give Up! Every Mistake Helps You Learn!"
  | 'level_complete'          // Rule E: Both celebrate victory, medals, coins, stars
  | 'level_unlocked';         // Rule F: Enter/discover new adventure world, cinematic transition

export interface AdventureWorld {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string;
  totalLevels: number;
  categoryMatch: CategoryId;
  visualModelKey: 'ancient_india' | 'medieval_india' | 'freedom_struggle' | 'ramayana' | 'mahabharata' | 'sacred_books' | 'culture' | 'science' | 'world_history';
  backgroundStyle: string;
}

export interface LevelData {
  worldId: string;
  levelNumber: number;
  title: string;
  targetScore: number;
  questionCount: number;
  difficulty: Difficulty;
  isUnlocked: boolean;
  highScore: number;
  starsEarned: number; // 0-3
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  isUnlocked: boolean;
  unlockedAt?: string;
  rewardCheese: number;
  rewardCoins: number;
}

export interface PlayerStats {
  playerName: string;
  email?: string;
  googleId?: string;
  avatar?: string;
  totalScore: number;
  cheeseCount: number;
  goldCoins: number;
  medals: {
    bronze: number;
    silver: number;
    gold: number;
  };
  currentStreak: number;
  bestStreak: number;
  questionsAnswered: number;
  questionsCorrect: number;
  categoryStats: Record<CategoryId, { answered: number; correct: number }>;
  unlockedWorlds: string[];
  levelProgress: Record<string, { highScore: number; stars: number; completed: boolean }>;
  bookmarkedQuestionIds: string[];
  incorrectQuestionIds: string[];
  soundVolume: number;
  musicVolume: number;
  enableSound: boolean;
  enableMusic: boolean;
  quality3D: 'high' | 'medium' | 'low';
  enableAnimations?: boolean;
  enableReactions?: boolean;
  showExplanations?: boolean;
  highContrast?: boolean;
  questionTimerSeconds?: 0 | 20 | 25 | 30;
}
