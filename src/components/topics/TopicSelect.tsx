import React, { useState, useEffect } from 'react';
import { CategoryId, Difficulty } from '../../types/game';
import { questionHistoryService, ACTUAL_CATEGORY_COUNTS } from '../../data/questions';
import { soundManager } from '../../audio/soundManager';
import { Sparkles, Play, ChevronRight, RotateCcw, CheckCircle2 } from 'lucide-react';

interface TopicOption {
  id: string;
  categoryKey: string;
  name: string;
  description: string;
  illustrationEmoji: string;
  accentGradient: string;
  borderColor: string;
  count: number;
}

const TOPIC_LIST: TopicOption[] = [
  {
    id: 'ramayana',
    categoryKey: 'ramayana',
    name: 'Ramayana',
    description: 'Valmiki Ramayana, Sri Rama, Sita, Lakshmana, Hanuman, Lanka & Rama Setu.',
    illustrationEmoji: '🏹',
    accentGradient: 'from-amber-600/30 via-orange-600/20 to-amber-950/40',
    borderColor: 'border-amber-500/40',
    count: ACTUAL_CATEGORY_COUNTS.ramayana || 655
  },
  {
    id: 'mahabharata',
    categoryKey: 'mahabharata',
    name: 'Mahabharata',
    description: 'Kurukshetra, Sri Krishna, Arjuna, Pandavas, Kauravas & the Bhagavad Gita.',
    illustrationEmoji: '🦚',
    accentGradient: 'from-indigo-600/30 via-blue-600/20 to-amber-950/40',
    borderColor: 'border-indigo-500/40',
    count: ACTUAL_CATEGORY_COUNTS.mahabharata || 620
  },
  {
    id: 'ancient_history',
    categoryKey: 'ancient_history',
    name: 'Ancient Indian History',
    description: 'Indus Valley Civilization, Vedic era, Mauryas, Ashoka the Great & Gupta Golden Age.',
    illustrationEmoji: '🐂',
    accentGradient: 'from-amber-700/30 via-stone-700/20 to-stone-950/40',
    borderColor: 'border-amber-600/40',
    count: ACTUAL_CATEGORY_COUNTS.ancient_history || 615
  },
  {
    id: 'medieval_history',
    categoryKey: 'medieval_history',
    name: 'Medieval Indian History',
    description: 'Chola Navy, Vijayanagara Empire, Rajput valour, Forts & Chhatrapati Shivaji Maharaj.',
    illustrationEmoji: '🏰',
    accentGradient: 'from-orange-600/30 via-red-700/20 to-stone-950/40',
    borderColor: 'border-orange-500/40',
    count: ACTUAL_CATEGORY_COUNTS.medieval_history || 615
  },
  {
    id: 'modern_history',
    categoryKey: 'modern_history',
    name: 'Modern Indian History',
    description: 'British Raj, 1857 First War of Independence, Social Reformers & Dawn of Freedom.',
    illustrationEmoji: '📜',
    accentGradient: 'from-sky-700/30 via-stone-700/20 to-stone-950/40',
    borderColor: 'border-sky-600/40',
    count: ACTUAL_CATEGORY_COUNTS.modern_history || 615
  },
  {
    id: 'freedom_fighters',
    categoryKey: 'freedom_fighters',
    name: 'Indian Freedom Fighters',
    description: 'Mahatma Gandhi, Bhagat Singh, Netaji Subhas Chandra Bose, Rani Lakshmibai & Patel.',
    illustrationEmoji: '🚩',
    accentGradient: 'from-emerald-600/30 via-amber-600/20 to-stone-950/40',
    borderColor: 'border-emerald-500/40',
    count: ACTUAL_CATEGORY_COUNTS.freedom_fighters || 615
  },
  {
    id: 'culture_heritage',
    categoryKey: 'culture_heritage',
    name: 'Indian Culture & Heritage',
    description: 'Classical dances, ragas, temple gopurams, rangoli, festivals, silk & traditions.',
    illustrationEmoji: '🪔',
    accentGradient: 'from-teal-600/30 via-emerald-600/20 to-amber-950/40',
    borderColor: 'border-teal-500/40',
    count: ACTUAL_CATEGORY_COUNTS.culture_heritage || 615
  },
  {
    id: 'science_math',
    categoryKey: 'science_math',
    name: 'Indian Science & Mathematics',
    description: 'Aryabhata, discovery of Zero, Sushruta surgical marvels, Brahmagupta & Ramanujan.',
    illustrationEmoji: '🌐',
    accentGradient: 'from-cyan-600/30 via-blue-600/20 to-slate-950/40',
    borderColor: 'border-cyan-500/40',
    count: ACTUAL_CATEGORY_COUNTS.science_math || 615
  },
  {
    id: 'sacred_literature',
    categoryKey: 'sacred_literature',
    name: 'Sacred Books & Literature',
    description: 'The Four Vedas, Upanishads, 18 Puranas, Kalidasa classics & Nalanda Library.',
    illustrationEmoji: '📖',
    accentGradient: 'from-rose-600/30 via-stone-700/20 to-amber-950/40',
    borderColor: 'border-rose-500/40',
    count: ACTUAL_CATEGORY_COUNTS.sacred_literature || 615
  },
  {
    id: 'world_history',
    categoryKey: 'world_history',
    name: 'World History',
    description: 'Ancient Mesopotamia, Egypt, Greece, Rome, Silk Road & global historical milestones.',
    illustrationEmoji: '🏛️',
    accentGradient: 'from-purple-600/30 via-indigo-600/20 to-amber-950/40',
    borderColor: 'border-purple-500/40',
    count: ACTUAL_CATEGORY_COUNTS.world_history || 615
  },
  {
    id: 'general_knowledge',
    categoryKey: 'general_knowledge',
    name: 'Constitution & General Knowledge',
    description: 'Indian Constitution, Dr. B.R. Ambedkar, Parliament, national symbols & geography.',
    illustrationEmoji: '🦁',
    accentGradient: 'from-blue-600/30 via-indigo-600/20 to-amber-950/40',
    borderColor: 'border-blue-500/40',
    count: ACTUAL_CATEGORY_COUNTS.general_knowledge || 615
  }
];

interface TopicSelectProps {
  onStartQuiz: (categoryId: string, difficulty: Difficulty | 'all', count?: number) => void;
  onBack: () => void;
}

export const TopicSelect: React.FC<TopicSelectProps> = ({ onStartQuiz, onBack }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [refreshKey, setRefreshKey] = useState(0);

  const totalBankQuestions = 6810; // Exact count across 11 category files

  const handleResetTopicHistory = (e: React.MouseEvent, topicKey: string, topicName: string) => {
    e.stopPropagation();
    const confirmed = window.confirm(
      `Reset question history for "${topicName}"?\n\nAll answered questions in this category will become available to play again.`
    );
    if (confirmed) {
      questionHistoryService.resetCategoryHistory(topicKey);
      soundManager.playClick();
      setRefreshKey(prev => prev + 1);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fadeIn pb-10">
      {/* Header Banner */}
      <div className="gold-card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Permanent No-Repeat Question Bank</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-black text-gold-gradient">
            Explore All 11 Major Categories
          </h2>
          <p className="text-xs md:text-sm text-amber-200/80 mt-1">
            Over <strong>{totalBankQuestions.toLocaleString()} unique & validated questions</strong> (500+ in every category). Questions never repeat!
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
            <span>Grand Mix (All 11 Topics)</span>
          </button>
        </div>
      </div>

      {/* Grid of Attractive Topic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOPIC_LIST.map(topic => {
          const seenIds = questionHistoryService.getSeenQuestionIds(topic.categoryKey);
          const seenCount = seenIds.size;
          const unseenCount = Math.max(0, topic.count - seenCount);
          const isCompleted = unseenCount === 0;

          return (
            <div
              key={topic.id + '_' + refreshKey}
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
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/60 border border-amber-500/30 text-amber-300">
                      {topic.count} Questions
                    </span>
                    {seenCount > 0 && (
                      <span className="text-[9px] font-bold text-amber-200/80">
                        {unseenCount} unseen left
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-base font-bold text-amber-100 group-hover:text-amber-300 transition">
                    {topic.name}
                  </h3>
                  {isCompleted && (
                    <span title="All questions completed!">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </span>
                  )}
                </div>

                <p className="text-xs text-amber-200/75 leading-relaxed">
                  {topic.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-amber-500/20 text-xs text-amber-400 font-bold group-hover:text-amber-200 transition">
                <span>{isCompleted ? 'Category Completed!' : 'Play Topic Quiz'}</span>
                <div className="flex items-center gap-2">
                  {seenCount > 0 && (
                    <button
                      onClick={(e) => handleResetTopicHistory(e, topic.categoryKey, topic.name)}
                      title="Reset history for this category"
                      className="p-1 rounded-lg bg-black/40 hover:bg-black/70 text-amber-300/70 hover:text-amber-300 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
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
