import React, { useState } from 'react';
import { CategoryId, Difficulty, Question, QuestionFormat } from '../../types/game';
import {
  getAllQuestions,
  addCustomQuestion,
  importQuestionsFromJson,
  exportQuestionsToJson,
  CATEGORY_INFO
} from '../../data/questions';
import { PlusCircle, Download, Upload, Database, CheckCircle2, AlertCircle } from 'lucide-react';
import { soundManager } from '../../audio/soundManager';

interface AdminQuestionManagerProps {
  onBack: () => void;
  onRefresh?: () => void;
}

export const AdminQuestionManager: React.FC<AdminQuestionManagerProps> = ({ onBack, onRefresh }) => {
  const [activeTab, setActiveTab] = useState<'add' | 'import_export'>('add');

  // Form State
  const [category, setCategory] = useState<CategoryId>('indian_history');
  const [subCategory, setSubCategory] = useState<string>('');
  const [format, setFormat] = useState<QuestionFormat>('mcq');
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [questionText, setQuestionText] = useState<string>('');
  const [optA, setOptA] = useState<string>('');
  const [optB, setOptB] = useState<string>('');
  const [optC, setOptC] = useState<string>('');
  const [optD, setOptD] = useState<string>('');
  const [correctOptionIndex, setCorrectOptionIndex] = useState<number>(0);
  const [explanation, setExplanation] = useState<string>('');
  const [sourceReference, setSourceReference] = useState<string>('');
  const [hint, setHint] = useState<string>('');

  // Status message
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Import JSON input
  const [importJsonText, setImportJsonText] = useState<string>('');

  const totalCount = getAllQuestions().length;

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();

    if (!questionText.trim()) {
      setStatus({ type: 'error', message: 'Question text is required.' });
      return;
    }

    const options = [optA.trim(), optB.trim(), optC.trim(), optD.trim()].filter(Boolean);
    if (options.length < 2) {
      setStatus({ type: 'error', message: 'At least 2 options are required.' });
      return;
    }

    const correctAnswer = options[correctOptionIndex] || options[0];

    const result = addCustomQuestion({
      category,
      subCategory: subCategory.trim() || 'Custom Added Question',
      format,
      difficulty,
      question: questionText.trim(),
      options,
      correctAnswer,
      explanation: explanation.trim() || 'Verified historical question.',
      sourceReference: sourceReference.trim() || 'User Contribution',
      points: difficulty === 'Expert' ? 250 : difficulty === 'Hard' ? 200 : difficulty === 'Medium' ? 150 : 100,
      hint: hint.trim()
    });

    if (result.success) {
      soundManager.playCorrectAnswer();
      setStatus({ type: 'success', message: result.message });
      // Reset form
      setQuestionText('');
      setOptA('');
      setOptB('');
      setOptC('');
      setOptD('');
      setExplanation('');
      setSourceReference('');
      setHint('');
      if (onRefresh) onRefresh();
    } else {
      soundManager.playWrongAnswer();
      setStatus({ type: 'error', message: result.message });
    }
  };

  const handleExport = () => {
    soundManager.playClick();
    const dataStr = exportQuestionsToJson();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `itihasa_question_bank_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus({ type: 'success', message: 'Question collection exported successfully!' });
  };

  const handleImport = () => {
    soundManager.playClick();
    if (!importJsonText.trim()) {
      setStatus({ type: 'error', message: 'Please paste valid JSON questions array.' });
      return;
    }

    const res = importQuestionsFromJson(importJsonText);
    if (res.success) {
      soundManager.playLevelUnlocked();
      setStatus({ type: 'success', message: res.message });
      setImportJsonText('');
      if (onRefresh) onRefresh();
    } else {
      soundManager.playWrongAnswer();
      setStatus({ type: 'error', message: res.message });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <div className="gold-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-6 h-6 text-amber-400" />
            <h1 className="font-serif text-2xl font-bold text-gold-gradient">
              Expandable Question Bank Manager
            </h1>
          </div>
          <p className="text-xs md:text-sm text-amber-200/70 mt-1">
            Current live database: <span className="font-bold text-amber-300">{totalCount} questions</span>.
            Add new verified questions without rebuilding the game.
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 text-xs md:text-sm"
        >
          Back to Menu
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-amber-500/20">
        <button
          onClick={() => setActiveTab('add')}
          className={`flex items-center gap-2 px-6 py-3 font-serif font-bold text-sm border-b-2 transition ${
            activeTab === 'add'
              ? 'border-amber-400 text-amber-300 bg-amber-500/10'
              : 'border-transparent text-amber-100/60 hover:text-amber-200'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Question</span>
        </button>

        <button
          onClick={() => setActiveTab('import_export')}
          className={`flex items-center gap-2 px-6 py-3 font-serif font-bold text-sm border-b-2 transition ${
            activeTab === 'import_export'
              ? 'border-amber-400 text-amber-300 bg-amber-500/10'
              : 'border-transparent text-amber-100/60 hover:text-amber-200'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Import & Export Collections</span>
        </button>
      </div>

      {/* Status Feedback Notification */}
      {status && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-sm animate-fadeIn ${
            status.type === 'success'
              ? 'bg-emerald-950/80 border border-emerald-400 text-emerald-200'
              : 'bg-rose-950/80 border border-rose-400 text-rose-200'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      {/* TAB 1: ADD QUESTION FORM */}
      {activeTab === 'add' && (
        <form onSubmit={handleAddQuestion} className="gold-card p-6 md:p-8 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as CategoryId)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
              >
                {Object.entries(CATEGORY_INFO).map(([key, info]) => (
                  <option key={key} value={key}>
                    {info.icon} {info.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub-Category */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Subcategory / Topic</label>
              <input
                type="text"
                value={subCategory}
                onChange={e => setSubCategory(e.target.value)}
                placeholder="e.g. Maurya Dynasty, Sundara Kanda"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
              />
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as Difficulty)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
              >
                <option value="Beginner">Beginner (100 pts)</option>
                <option value="Easy">Easy (100 pts)</option>
                <option value="Medium">Medium (150 pts)</option>
                <option value="Hard">Hard (200 pts)</option>
                <option value="Expert">Expert (250 pts)</option>
              </select>
            </div>
          </div>

          {/* Question Text */}
          <div>
            <label className="block text-xs font-bold text-amber-300 mb-1">Question Text</label>
            <textarea
              required
              rows={3}
              value={questionText}
              onChange={e => setQuestionText(e.target.value)}
              placeholder="Enter the full historical or cultural question clearly..."
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
            />
          </div>

          {/* 4 Options & Correct Answer Selector */}
          <div>
            <label className="block text-xs font-bold text-amber-300 mb-2">
              Options (Select the radio button next to the correct answer)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { label: 'A', val: optA, set: setOptA, idx: 0 },
                { label: 'B', val: optB, set: setOptB, idx: 1 },
                { label: 'C', val: optC, set: setOptC, idx: 2 },
                { label: 'D', val: optD, set: setOptD, idx: 3 },
              ].map(opt => (
                <div key={opt.label} className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 border border-amber-500/20">
                  <input
                    type="radio"
                    name="correct_answer"
                    checked={correctOptionIndex === opt.idx}
                    onChange={() => setCorrectOptionIndex(opt.idx)}
                    className="accent-amber-500 w-4 h-4 cursor-pointer"
                  />
                  <span className="font-bold text-xs text-amber-400">{opt.label}:</span>
                  <input
                    type="text"
                    required
                    value={opt.val}
                    onChange={e => opt.set(e.target.value)}
                    placeholder={`Option ${opt.label}`}
                    className="flex-1 bg-transparent border-none text-amber-100 text-sm focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Explanation */}
          <div>
            <label className="block text-xs font-bold text-amber-300 mb-1">
              Historical Explanation & Moral / Cultural Teachings
            </label>
            <textarea
              required
              rows={3}
              value={explanation}
              onChange={e => setExplanation(e.target.value)}
              placeholder="Provide a detailed, respectful explanation verifying the historical context, scripture verses, or significance..."
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
            />
          </div>

          {/* Source & Hint */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Historical Reference / Inscription / Book</label>
              <input
                type="text"
                value={sourceReference}
                onChange={e => setSourceReference(e.target.value)}
                placeholder="e.g. Valmiki Ramayana, Major Rock Edict XIII"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-amber-300 mb-1">Optional Friendly Hint</label>
              <input
                type="text"
                value={hint}
                onChange={e => setHint(e.target.value)}
                placeholder="A small clue to guide players"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-sm focus:border-amber-400"
              />
            </div>
          </div>

          <div className="flex justify-end mt-2">
            <button
              type="submit"
              className="btn-royal-gold px-8 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Save & Add to Question Bank</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: IMPORT / EXPORT */}
      {activeTab === 'import_export' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Export Panel */}
          <div className="gold-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-bold font-serif text-lg mb-2">
                <Download className="w-5 h-5" />
                <span>Export Question Bank</span>
              </div>
              <p className="text-xs text-amber-200/70 mb-4 leading-relaxed">
                Download the complete collection of questions as a structured, standard JSON file.
                This backup can be safely moved to any server, database, or device.
              </p>
              <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/20 text-xs text-amber-300 font-mono mb-4">
                Total exportable entries: {totalCount} questions
              </div>
            </div>

            <button
              onClick={handleExport}
              className="btn-royal-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold"
            >
              <Download className="w-4 h-4" />
              <span>Download JSON Backup</span>
            </button>
          </div>

          {/* Import Panel */}
          <div className="gold-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-bold font-serif text-lg mb-2">
                <Upload className="w-5 h-5" />
                <span>Import JSON Questions</span>
              </div>
              <p className="text-xs text-amber-200/70 mb-3 leading-relaxed">
                Paste an array of question JSON objects to bulk-import hundreds or thousands of questions.
                Duplicate questions will be automatically filtered out.
              </p>
              <textarea
                rows={5}
                value={importJsonText}
                onChange={e => setImportJsonText(e.target.value)}
                placeholder='[{"question": "...", "correctAnswer": "...", "category": "indian_history", ...}]'
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-100 text-xs font-mono focus:border-amber-400 mb-4"
              />
            </div>

            <button
              onClick={handleImport}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 text-sm transition shadow-lg"
            >
              <Upload className="w-4 h-4" />
              <span>Validate & Import Collection</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
