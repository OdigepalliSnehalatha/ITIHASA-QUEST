import React, { useState } from 'react';
import { CategoryId, Difficulty } from '../../types/game';
import { getQuestionsByCategory, getAllQuestions } from '../../data/questions';
import { soundManager } from '../../audio/soundManager';
import { Sparkles, Play, Award, ChevronRight, BookOpen, Compass } from 'lucide-react';

interface TopicOption {
  id: CategoryId | 'freedom_fighters' | 'medieval_history' | 'all';
  categoryKey: CategoryId;
  subCategoryFilter?: string;
  name: string;
  description: string;
  illustrationEmoji: string;
  accentGradient: string;
  borderColor: string;
}

const TOPIC_LIST: TopicOption[] = [
  {
    id: 'ramayana',
    categoryKey: 'ramayana',
    name: 'Ramayana',
    description: 'The sacred epic of Dharma, Sri Rama, Sita, Hanuman & the bridge to Lanka.',
    illustrationEmoji: '🏹',
    accentGradient: 'from-amber-600/30 via-orange-600/20 to-amber-950/40',
    borderColor: 'border-amber-500/40'
  },
  {
    id: 'mahabharata',
    categoryKey: 'mahabharata',
    name: 'Mahabharata',
    description: 'The epic of Kurukshetra, Sri Krishna, Arjuna, Pandavas & the Bhagavad Gita.',
    illustrationEmoji: '🦚',
    accentGradient: 'from-indigo-600/30 via-blue-600/20 to-amber-950/40',
    borderColor: 'border-indigo-500/40'
  },
  {
    id: 'indian_history',
    categoryKey: 'indian_history',
    subCategoryFilter: 'Ancient India',
    name: 'Ancient Indian History',
    description: 'Indus Valley Civilization, Vedic era, Mauryan Empire, Ashoka & Guptas.',
    illustrationEmoji: '🐂',
    accentGradient: 'from-amber-700/30 via-stone-700/20 to-stone-950/40',
    borderColor: 'border-amber-600/40'
  },
  {
    id: 'medieval_history',
    categoryKey: 'indian_history',
    subCategoryFilter: 'Maratha Empire',
    name: 'Medieval Indian History',
    description: 'Grand Rajput forts, Vijayanagara architecture, Cholas & Maratha Swarajya.',
    illustrationEmoji: '🏰',
    accentGradient: 'from-orange-600/30 via-red-700/20 to-stone-950/40',
    borderColor: 'border-orange-500/40'
  },
  {
    id: 'freedom_fighters',
    categoryKey: 'indian_history',
    subCategoryFilter: 'Freedom Struggle',
    name: 'Modern History & Freedom Fighters',
    description: 'Mahatma Gandhi, Bhagat Singh, Netaji Bose, Rani Lakshmibai & Patel.',
    illustrationEmoji: '🚩',
    accentGradient: 'from-emerald-600/30 via-amber-600/20 to-stone-950/40',
    borderColor: 'border-emerald-500/40'
  },
  {
    id: 'culture_heritage',
    categoryKey: 'culture_heritage',
    name: 'Indian Culture & Heritage',
    description: 'Classical dances, ragas, temple gopurams, rangoli, festivals & traditions.',
    illustrationEmoji: '🪔',
    accentGradient: 'from-teal-600/30 via-emerald-600/20 to-amber-950/40',
    borderColor: 'border-teal-500/40'
  },
  {
    id: 'science_math',
    categoryKey: 'science_math',
    name: 'Indian Science & Mathematics',
    description: 'Aryabhata, discovery of Zero, Sushruta surgery, astronomy & space exploration.',
    illustrationEmoji: '🌐',
    accentGradient: 'from-cyan-600/30 via-blue-600/20 to-slate-950/40',
    borderColor: 'border-cyan-500/40'
  },
  {
    id: 'sacred_literature',
    categoryKey: 'sacred_literature',
    name: 'Sacred Books & Literature',
    description: 'The Four Vedas, Upanishads, Puranas, Kalidasa classics & ancient libraries.',
    illustrationEmoji: '📜',
    accentGradient: 'from-rose-600/30 via-stone-700/20 to-amber-950/40',
    borderColor: 'border-rose-500/40'
  },
  {
    id: 'historical_literature',
    categoryKey: 'historical_literature',
    name: 'Historical Literature & Chronicles',
    description: 'Arthashastra, Rajatarangini, court chronicles, fables & historical biographies.',
    illustrationEmoji: '📖',
    accentGradient: 'from-purple-600/30 via-indigo-600/20 to-amber-950/40',
    borderColor: 'border-purple-500/40'
  },
  {
    id: 'general_knowledge',
    categoryKey: 'general_knowledge',
    name: 'Constitution & General Knowledge',
    description: 'Indian Constitution, Parliament, national symbols, geography & world heritage.',
    illustrationEmoji: '🦁',
    accentGradient: 'from-blue-600/30 via-indigo-600/20 to-amber-950/40',
    borderColor: 'border-blue-500/40'
  }
];

interface TopicSelectProps {
  onStartQuiz: (categoryId: CategoryId | 'all', difficulty: Difficulty | 'all', count?: number) => void;
  onBack: () => void;
}

export const TopicSelect: React.FC<TopicSelectProps> = ({ onStartQuiz, onBack }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);

  const totalQuestions = getAllQuestions().length;

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 animate-fadeIn pb-10">
      {/* Header Banner */}
      <div className="gold-card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Select a Topic & Play Immediately</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-black text-gold-gradient">
            Explore All Categories
          </h2>
          <p className="text-xs md:text-sm text-amber-200/80 mt-1">
            Built-in question bank with <strong>{totalQuestions}+ validated questions</strong>. No manual upload needed!
          </p>
        </div>

        {/* Global Controls: Difficulty & Question Count */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-amber-300/80 font-bold uppercase">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={e => setSelectedDifficulty(e.target.value as Difficulty | 'all')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-100 text-xs font-serif font-semibold outline-none"
            >
              <option value="all">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-amber-300/80 font-bold uppercase">Questions</label>
            <select
              value={questionCount}
              onChange={e => setQuestionCount(Number(e.target.value))}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-100 text-xs font-serif font-semibold outline-none"
            >
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
              <option value={20}>20 Questions</option>
              <option value={30}>30 Questions</option>
            </select>
          </div>

          <button
            onClick={() => onStartQuiz('all', selectedDifficulty, questionCount)}
            className="btn-royal-gold px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 mt-4 shadow-lg"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Grand Mix (All Topics)</span>
          </button>
        </div>
      </div>

      {/* Grid of Attractive Topic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOPIC_LIST.map(topic => {
          const count = getQuestionsByCategory(topic.categoryKey).length;

          return (
            <div
              key={topic.id}
              onClick={() => {
                soundManager.playClick();
                onStartQuiz(topic.categoryKey, selectedDifficulty, questionCount);
              }}
              className={`gold-card p-5 cursor-pointer hover:border-amber-400 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden bg-gradient-to-br ${topic.accentGradient} ${topic.borderColor}`}
            >
              <div>
                {/* Small Attractive Representative Illustration */}
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-black/40 border border-amber-400/30 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition">
                    {topic.illustrationEmoji}
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/50 border border-amber-500/30 text-amber-300">
                    {count}+ Questions
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-amber-100 group-hover:text-amber-300 transition mb-1">
                  {topic.name}
                </h3>
                <p className="text-xs text-amber-200/75 leading-relaxed">
                  {topic.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-amber-500/20 text-xs text-amber-400 font-bold group-hover:text-amber-200 transition">
                <span>Play Topic Quiz</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Back Button */}
      <div className="flex justify-center mt-2">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-200 text-xs font-serif hover:bg-slate-800 transition"
        >
          ← Return to Main Menu
        </button>
      </div>
    </div>
  );
};
