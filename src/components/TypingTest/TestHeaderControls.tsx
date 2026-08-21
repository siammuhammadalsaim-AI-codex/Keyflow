import React, { useState } from 'react';
import {
  TestMode,
  DifficultyLevel,
  CodeLanguage,
} from '../../types';
import {
  Clock,
  Type,
  Code,
  Hash,
  Sparkles,
  RotateCcw,
  Eye,
  Sliders,
  FileText,
  HelpCircle,
} from 'lucide-react';

interface TestHeaderControlsProps {
  duration: number;
  setDuration: (sec: number) => void;
  mode: TestMode;
  setMode: (mode: TestMode) => void;
  difficulty: DifficultyLevel;
  setDifficulty: (diff: DifficultyLevel) => void;
  codeLanguage: CodeLanguage;
  setCodeLanguage: (lang: CodeLanguage) => void;
  zenMode: boolean;
  setZenMode: (zen: boolean) => void;
  onRestart: () => void;
  onOpenCustomTextModal: () => void;
  disabled?: boolean;
}

export const TestHeaderControls: React.FC<TestHeaderControlsProps> = ({
  duration,
  setDuration,
  mode,
  setMode,
  difficulty,
  setDifficulty,
  codeLanguage,
  setCodeLanguage,
  zenMode,
  setZenMode,
  onRestart,
  onOpenCustomTextModal,
  disabled = false,
}) => {
  const [showCustomDurationInput, setShowCustomDurationInput] = useState(false);
  const [customInputVal, setCustomInputVal] = useState('45');

  const durations = [
    { label: '15s', value: 15 },
    { label: '30s', value: 30 },
    { label: '1m', value: 60 },
    { label: '2m', value: 120 },
    { label: '3m', value: 180 },
    { label: '5m', value: 300 },
    { label: '10m', value: 600 },
  ];

  const primaryModes: { id: TestMode; label: string; icon: React.ReactNode }[] = [
    { id: 'normal_words', label: 'Words', icon: <Type className="w-3.5 h-3.5" /> },
    { id: 'random_words', label: 'Random', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'sentences', label: 'Sentences', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'paragraphs', label: 'Paragraphs', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'numbers', label: 'Numbers', icon: <Hash className="w-3.5 h-3.5" /> },
    { id: 'symbols', label: 'Symbols', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'code', label: 'Code', icon: <Code className="w-3.5 h-3.5" /> },
    { id: 'custom_text', label: 'Custom', icon: <Sliders className="w-3.5 h-3.5" /> },
  ];

  const codeLanguages: { id: CodeLanguage; label: string }[] = [
    { id: 'typescript', label: 'TypeScript' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'python', label: 'Python' },
    { id: 'html', label: 'HTML' },
    { id: 'css', label: 'CSS' },
    { id: 'sql', label: 'SQL' },
    { id: 'cpp', label: 'C++' },
    { id: 'java', label: 'Java' },
    { id: 'json', label: 'JSON' },
  ];

  const handleCustomDurationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(customInputVal, 10);
    if (!isNaN(val) && val >= 5 && val <= 3600) {
      setDuration(val);
      setShowCustomDurationInput(false);
    }
  };

  if (zenMode) {
    return (
      <div className="w-full flex items-center justify-between py-2 text-slate-500 text-xs font-mono">
        <button
          onClick={() => setZenMode(false)}
          className="flex items-center gap-1 hover:text-slate-300 transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Exit Zen Mode</span>
        </button>
        <button
          onClick={onRestart}
          className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart (Ctrl+Enter)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3 bg-slate-900/70 border border-slate-800/80 rounded-2xl p-3 sm:p-4 backdrop-blur-sm">
      {/* Top Bar: Mode Selector & Tools */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Mode Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800/70">
          {primaryModes.map((m) => {
            const isSelected = mode === m.id;
            return (
              <button
                key={m.id}
                id={`mode-btn-${m.id}`}
                disabled={disabled}
                onClick={() => {
                  if (m.id === 'custom_text') {
                    onOpenCustomTextModal();
                  } else {
                    setMode(m.id);
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-800 text-emerald-400 shadow-sm border border-slate-700/60'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right actions: Zen Mode & Restart */}
        <div className="flex items-center gap-2">
          <button
            id="zen-mode-toggle-btn"
            onClick={() => setZenMode(!zenMode)}
            title="Toggle Zen / Distraction-free mode"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Zen Mode</span>
          </button>

          <button
            id="test-restart-btn"
            onClick={onRestart}
            title="Restart Test (Ctrl+Enter)"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart</span>
            <span className="text-[10px] opacity-70 font-mono hidden md:inline">Ctrl+↵</span>
          </button>
        </div>
      </div>

      {/* Second Bar: Duration Selector & Mode Options */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/60 text-xs">
        {/* Durations */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            Duration:
          </span>

          <div className="flex flex-wrap items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800/70">
            {durations.map((d) => {
              const isSelected = duration === d.value;
              return (
                <button
                  key={d.value}
                  id={`duration-btn-${d.value}`}
                  onClick={() => {
                    setShowCustomDurationInput(false);
                    setDuration(d.value);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                    isSelected
                      ? 'bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}

            {/* Custom duration button */}
            <button
              onClick={() => setShowCustomDurationInput(!showCustomDurationInput)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                showCustomDurationInput || !durations.some((d) => d.value === duration)
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              Custom
            </button>
          </div>

          {/* Custom Duration Inline Input */}
          {showCustomDurationInput && (
            <form onSubmit={handleCustomDurationSubmit} className="flex items-center gap-1.5 ml-1">
              <input
                type="number"
                min="5"
                max="3600"
                value={customInputVal}
                onChange={(e) => setCustomInputVal(e.target.value)}
                placeholder="Sec"
                className="w-16 px-2 py-1 bg-slate-950 border border-emerald-500/50 rounded-lg text-xs font-mono text-white text-center focus:outline-none focus:ring-1 focus:ring-emerald-500"
                autoFocus
              />
              <button
                type="submit"
                className="px-2 py-1 bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-emerald-400"
              >
                Set
              </button>
            </form>
          )}
        </div>

        {/* Sub-options: Code Language or Difficulty selector */}
        {mode === 'code' ? (
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Language:</span>
            <select
              value={codeLanguage}
              onChange={(e) => setCodeLanguage(e.target.value as CodeLanguage)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-emerald-400 font-mono font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {codeLanguages.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-medium mr-1">Difficulty:</span>
            <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800/70">
              {(['easy', 'normal', 'hard', 'expert'] as DifficultyLevel[]).map((lvl) => {
                const isSelected = difficulty === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setDifficulty(lvl)}
                    className={`px-2.5 py-0.5 rounded-lg text-xs capitalize transition-all ${
                      isSelected
                        ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
