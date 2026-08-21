import React, { useState, useEffect } from 'react';
import {
  TestMode,
  CodeLanguage,
  DifficultyLevel,
  UserSettings,
} from '../../types';
import { storageService } from '../../services/storage';
import {
  Target,
  Zap,
  Code,
  Sliders,
  Sparkles,
  ShieldCheck,
  Compass,
  FileText,
  Hash,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

interface PracticeHubProps {
  onStartPractice: (mode: TestMode, options?: { codeLanguage?: CodeLanguage; customText?: string; weakKeys?: string[] }) => void;
  settings: UserSettings;
}

export const PracticeHub: React.FC<PracticeHubProps> = ({ onStartPractice }) => {
  const [weakKeysList, setWeakKeysList] = useState<{ char: string; accuracy: number; errors: number }[]>([]);
  const [customTextInput, setCustomTextInput] = useState('');
  const [selectedCodeLang, setSelectedCodeLang] = useState<CodeLanguage>('typescript');
  const [loadingKeys, setLoadingKeys] = useState(true);

  useEffect(() => {
    const fetchWeakKeys = async () => {
      setLoadingKeys(true);
      const keys = await storageService.getWeakKeysAnalysis();
      setWeakKeysList(keys);
      setLoadingKeys(false);
    };
    fetchWeakKeys();
  }, []);

  const practiceCards = [
    {
      id: 'weak_keys',
      title: 'Weak-Key Targeted Drill',
      subtitle: 'Strengthen your most mistyped keys',
      description: 'Generates dynamic vocabulary targeting keys with lower accuracy to correct muscle memory.',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      badge: weakKeysList.length > 0 ? `${weakKeysList.length} weak keys found` : 'Auto-detected',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      action: () => onStartPractice('weak_keys', { weakKeys: weakKeysList.slice(0, 5).map(k => k.char) }),
    },
    {
      id: 'code',
      title: 'Code Typing for Developers',
      subtitle: 'Syntax, brackets, and keywords',
      description: 'Practice real-world code snippets in TypeScript, Python, HTML, CSS, SQL, C++, Java, and JSON.',
      icon: <Code className="w-5 h-5 text-sky-400" />,
      badge: '10 Languages',
      badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      action: () => onStartPractice('code', { codeLanguage: selectedCodeLang }),
    },
    {
      id: 'accuracy_mode',
      title: 'Flawless Accuracy Trial',
      subtitle: 'Zero-mistake discipline',
      description: 'Train deliberate, measured keystrokes where precision counts far more than raw speed.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      badge: '98%+ Target',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      action: () => onStartPractice('accuracy_mode'),
    },
    {
      id: 'speed_mode',
      title: 'High Velocity Speed Sprint',
      subtitle: 'Push your WPM ceiling',
      description: 'High-frequency short words designed to accelerate finger reflex transitions and burst speed.',
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      badge: 'Speed Challenge',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      action: () => onStartPractice('speed_mode'),
    },
    {
      id: 'numbers_symbols',
      title: 'Numbers & Symbols Gauntlet',
      subtitle: 'Shift key and top row modifiers',
      description: 'Drill tricky arithmetic, currency, percentages, brackets, and programming symbols.',
      icon: <Hash className="w-5 h-5 text-purple-400" />,
      badge: 'Top-Row Practice',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      action: () => onStartPractice('numbers_symbols'),
    },
    {
      id: 'sentences',
      title: 'Natural Sentences & Flow',
      subtitle: 'Spoken rhythm and punctuation',
      description: 'Complete prose passages with authentic sentence structure, commas, and quotes.',
      icon: <FileText className="w-5 h-5 text-indigo-400" />,
      badge: 'Prose Rhythm',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      action: () => onStartPractice('sentences'),
    },
    {
      id: 'paragraphs',
      title: 'Long-Form Paragraph Endurance',
      subtitle: 'Sustained typing endurance',
      description: 'Multi-sentence literary, scientific, and historical paragraphs for exams and professional work.',
      icon: <Compass className="w-5 h-5 text-teal-400" />,
      badge: 'Endurance',
      badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      action: () => onStartPractice('paragraphs'),
    },
    {
      id: 'zen_mode',
      title: 'Zen Distraction-Free Flow',
      subtitle: 'Calm, minimal typing space',
      description: 'All timers, leaderboards, and metrics are hidden. Just pure meditative flow between fingers and text.',
      icon: <Sliders className="w-5 h-5 text-slate-400" />,
      badge: 'Distraction-Free',
      badgeColor: 'bg-slate-800 text-slate-300 border-slate-700',
      action: () => onStartPractice('zen_mode'),
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Target className="w-5 h-5 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white tracking-tight">Practice Hub</h2>
        </div>
        <p className="text-sm text-slate-400">
          Targeted exercises to eliminate weak spots, master coding syntax, and develop effortless muscle memory.
        </p>
      </div>

      {/* Weak Keys Quick Recommendation Banner */}
      {weakKeysList.length > 0 && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-amber-500/5 border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Your Most Difficult Keys Detected</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Based on your recent tests, practicing these keys will give you the fastest WPM boost:
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                {weakKeysList.slice(0, 6).map((k) => (
                  <span
                    key={k.char}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold"
                  >
                    {k.char === ' ' ? 'Space' : k.char} ({k.accuracy}%)
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => onStartPractice('weak_keys', { weakKeys: weakKeysList.slice(0, 5).map(k => k.char) })}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-md shadow-amber-500/20"
          >
            <span>Start Weak-Key Drill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Practice Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {practiceCards.map((card) => (
          <div
            key={card.id}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col justify-between group shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  {card.icon}
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}>
                  {card.badge}
                </span>
              </div>

              <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                {card.title}
              </h3>
              <p className="text-xs text-slate-400 font-medium mb-2">
                {card.subtitle}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {card.description}
              </p>

              {/* Code Language Dropdown for Code Card */}
              {card.id === 'code' && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium">Select Language:</span>
                  <select
                    value={selectedCodeLang}
                    onChange={(e) => setSelectedCodeLang(e.target.value as CodeLanguage)}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-sky-400 font-mono focus:outline-none focus:ring-1 focus:ring-sky-500"
                  >
                    <option value="typescript">TypeScript</option>
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="sql">SQL</option>
                    <option value="cpp">C++</option>
                    <option value="java">Java</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-end">
              <button
                onClick={card.action}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <span>Launch Practice</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Text Practice Box */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Custom Text Trainer</h3>
            <p className="text-xs text-slate-400">
              Paste your own notes, documentation, or legal/medical transcripts to practice with custom domain vocabulary.
            </p>
          </div>
        </div>

        <textarea
          value={customTextInput}
          onChange={(e) => setCustomTextInput(e.target.value)}
          placeholder="Paste custom text to practice here..."
          className="w-full h-28 p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 my-3 resize-none"
        />

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500 font-mono">
            {customTextInput.trim() ? `${customTextInput.trim().split(/\s+/).length} words` : '0 words'}
          </span>
          <button
            onClick={() => onStartPractice('custom_text', { customText: customTextInput })}
            disabled={!customTextInput.trim()}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            Practice Custom Text
          </button>
        </div>
      </div>
    </div>
  );
};
