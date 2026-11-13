import { Achievement } from '../types/game';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_first_correct',
    title: 'First Step to Wisdom',
    description: 'Answer your first question correctly and make Jerry celebrate!',
    icon: '🌟',
    category: 'Progress',
    isUnlocked: false,
    rewardCheese: 2,
    rewardCoins: 50
  },
  {
    id: 'ach_cheese_10',
    title: 'Cheese Collector',
    description: 'Collect 10 pieces of golden cheese with Jerry.',
    icon: '🧀',
    category: 'Rewards',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 100
  },
  {
    id: 'ach_streak_3',
    title: 'Dynamic Duo Celebration',
    description: 'Achieve 3 consecutive correct answers and trigger the Tom & Jerry dance!',
    icon: '🎉',
    category: 'Skill',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 150
  },
  {
    id: 'ach_streak_5',
    title: 'Master Streak',
    description: 'Achieve 5 consecutive correct answers without a mistake.',
    icon: '🔥',
    category: 'Skill',
    isUnlocked: false,
    rewardCheese: 10,
    rewardCoins: 250
  },
  {
    id: 'ach_ramayana',
    title: 'Ramayana Chronicler',
    description: 'Answer 5 questions about the Ramayana correctly.',
    icon: '🏹',
    category: 'Knowledge',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 150
  },
  {
    id: 'ach_mahabharata',
    title: 'Kurukshetra Scholar',
    description: 'Answer 5 questions about the Mahabharata correctly.',
    icon: '⚔️',
    category: 'Knowledge',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 150
  },
  {
    id: 'ach_vedas',
    title: 'Vedic Sage',
    description: 'Answer 5 questions about the Vedas & Sacred Literature correctly.',
    icon: '📜',
    category: 'Knowledge',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 150
  },
  {
    id: 'ach_science',
    title: 'Aryabhata\'s Disciple',
    description: 'Answer 5 questions about Indian Science & Mathematics correctly.',
    icon: '🔭',
    category: 'Knowledge',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 150
  },
  {
    id: 'ach_first_level',
    title: 'Adventure Victor',
    description: 'Complete your first adventure level with Tom & Jerry!',
    icon: '🏆',
    category: 'Adventure',
    isUnlocked: false,
    rewardCheese: 5,
    rewardCoins: 200
  },
  {
    id: 'ach_three_stars',
    title: 'Golden Triumph',
    description: 'Score 3 full stars on any adventure level.',
    icon: '👑',
    category: 'Adventure',
    isUnlocked: false,
    rewardCheese: 8,
    rewardCoins: 300
  }
];
