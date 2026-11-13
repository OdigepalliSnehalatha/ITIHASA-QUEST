import React, { useState } from 'react';
import { Question, CategoryId, Difficulty } from '../../types/game';
import { getAllQuestions, CATEGORY_INFO } from '../../data/questions';
import { Search, Filter, BookOpen, CheckCircle, ChevronDown, ChevronUp, Bookmark, Sparkles } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

interface ExploreQuestionsProps {
  onBack: () => void;
  onStartQuizWithFilter?: (category: CategoryId | 'all', difficulty: Difficulty | 'all') => void;
}

export const ExploreQuestions: React.FC<ExploreQuestionsProps> = ({ onBack, onStartQuizWithFilter }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allQuestions = getAllQuestions();

  const filteredQuestions = allQuestions.filter(q => {
    const matchCat = selectedCategory === 'all' || q.category === selectedCategory;
    const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    const term = searchTerm.toLowerCase().trim();
    const matchSearch =
      term === '' ||
      q.question.toLowerCase().includes(term) ||
      q.explanation.toLowerCase().includes(term) ||
      (q.subCategory && q.subCategory.toLowerCase().includes(term));
    return matchCat && matchDiff && matchSearch;
  });

  const toggleExpand = (id: string) => {
    soundManager.playClick();
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 gold-card p-6">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-gold-gradient">
            Explore All Questions
          </h1>
          <p className="text-xs md:text-sm text-amber-200/70 mt-1">
            Browse and study the entire Indian historical knowledge bank ({allQuestions.length} verified questions)
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onStartQuizWithFilter && (
            <button
              onClick={() => onStartQuizWithFilter(selectedCategory, selectedDifficulty)}
              className="btn-royal-gold px-4 py-2 rounded-xl text-xs md:text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Quiz This Selection</span>
            </button>
          )}
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 text-xs md:text-sm"
          >
            Back to Menu
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="gold-card p-4 flex flex-col md:flex-row items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-amber-400/60" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search questions by keyword, king, epic, scripture, or event..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-amber-500/30 text-amber-100 placeholder-amber-200/30 text-sm focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as CategoryId | 'all')}
            className="w-full md:w-48 px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-500/30 text-amber-200 text-sm focus:outline-none focus:border-amber-400"
          >
            <option value="all">All Categories</option>
            {Object.entries(CATEGORY_INFO).map(([key, info]) => (
              <option key={key} value={key}>
                {info.icon} {info.name}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Dropdown */}
        <div className="w-full md:w-auto">
          <select
            value={selectedDifficulty}
            onChange={e => setSelectedDifficulty(e.target.value as Difficulty | 'all')}
            className="w-full md:w-36 px-3 py-2.5 rounded-xl bg-slate-900/90 border border-amber-500/30 text-amber-200 text-sm focus:outline-none focus:border-amber-400"
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
            <option value="Expert">Expert</option>
          </select>
        </div>
      </div>

      {/* Results Count & Badges */}
      <div className="flex items-center justify-between text-xs text-amber-200/70 px-2">
        <span>Showing {filteredQuestions.length} of {allQuestions.length} questions</span>
        <span>Click any card to reveal correct answer and historical details</span>
      </div>

      {/* Questions List */}
      <div className="flex flex-col gap-3">
        {filteredQuestions.map((q, idx) => {
          const isExpanded = expandedId === q.id;
          const cat = CATEGORY_INFO[q.category];

          return (
            <div
              key={q.id}
              onClick={() => toggleExpand(q.id)}
              className={`gold-card p-5 cursor-pointer transition-all duration-200 hover:border-amber-400/60 ${
                isExpanded ? 'border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300">
                      {cat?.icon} {cat?.name}
                    </span>
                    {q.subCategory && (
                      <span className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-amber-100/70">
                        {q.subCategory}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-950/60 text-indigo-300 border border-indigo-500/20">
                      {q.difficulty}
                    </span>
                    <span className="text-[11px] text-amber-400 font-bold ml-auto">
                      +{q.points} pts
                    </span>
                  </div>

                  <h3 className="text-sm md:text-base font-semibold text-amber-50">
                    <span className="text-amber-400/80 mr-2 font-mono">{idx + 1}.</span>
                    {q.question}
                  </h3>
                </div>

                <button className="text-amber-400/60 hover:text-amber-300 p-1">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {/* Expanded Card Details */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-amber-500/20 flex flex-col gap-4 animate-fadeIn">
                  {/* Options List */}
                  {q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isCorrectAnswer = String(opt).trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
                        return (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-lg text-xs md:text-sm flex items-center gap-2 border ${
                              isCorrectAnswer
                                ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-200 font-bold'
                                : 'bg-slate-900/60 border-slate-800 text-slate-300'
                            }`}
                          >
                            {isCorrectAnswer ? (
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <span className="w-4 text-slate-500 text-center font-mono">{String.fromCharCode(65 + oIdx)}</span>
                            )}
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Explanation Block */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/20 text-xs md:text-sm">
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold mb-1">
                      <BookOpen className="w-4 h-4" />
                      <span>Historical Insight & Teaching:</span>
                    </div>
                    <p className="text-amber-100/90 leading-relaxed">
                      {q.explanation}
                    </p>
                    {q.sourceReference && (
                      <div className="text-[11px] text-amber-300/60 italic mt-2">
                        <span>Source: {q.sourceReference}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredQuestions.length === 0 && (
          <div className="text-center py-12 gold-card">
            <p className="text-base font-serif text-amber-300">No questions matched your search criteria.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); setSelectedDifficulty('all'); }}
              className="text-xs text-amber-400 underline mt-2"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
