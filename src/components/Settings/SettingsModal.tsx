import React, { useState } from 'react';
import {
  UserSettings,
  CaretStyle,
  SoundTheme,
  AppTheme,
  AccentColor,
  TestMode,
  DifficultyLevel,
} from '../../types';
import { storageService } from '../../services/storage';
import { soundManager } from '../../services/audio';
import {
  Settings,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Eye,
  Sliders,
  Download,
  Upload,
  Trash2,
  X,
  Check,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

interface SettingsModalProps {
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  isOpen: boolean;
  onClose: () => void;
  onDataResetOrImported: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  updateSettings,
  isOpen,
  onClose,
  onDataResetOrImported,
}) => {
  const [activeTab, setActiveTab] = useState<'appearance' | 'typing' | 'sound' | 'test' | 'data'>('appearance');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  // Handle Export Data
  const handleExport = async () => {
    const jsonStr = await storageService.exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `keyflow_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Handle Import Data
  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const content = evt.target?.result as string;
      if (content) {
        const success = await storageService.importData(content);
        if (success) {
          setImportStatus('Data imported successfully!');
          onDataResetOrImported();
          setTimeout(() => setImportStatus(null), 3000);
        } else {
          setImportStatus('Failed to parse backup JSON.');
        }
      }
    };
    reader.readAsText(file);
  };

  // Handle Reset All Data
  const handleResetData = async () => {
    await storageService.resetAllData();
    setShowResetConfirm(false);
    onDataResetOrImported();
    onClose();
  };

  // Caret Styles List
  const caretStyles: { id: CaretStyle; label: string }[] = [
    { id: 'smooth', label: 'Smooth' },
    { id: 'line', label: 'Line' },
    { id: 'block', label: 'Block' },
    { id: 'underline', label: 'Underline' },
    { id: 'glow', label: 'Glow' },
  ];

  // Sound Themes List
  const soundThemes: { id: SoundTheme; label: string }[] = [
    { id: 'thock', label: 'Deep Thock' },
    { id: 'mechanical', label: 'Mechanical' },
    { id: 'modern', label: 'Modern Click' },
    { id: 'pop', label: 'Bubble Pop' },
    { id: 'silent', label: 'Silent' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Platform Settings</h2>
              <p className="text-xs text-slate-400">Customize appearance, audio feedback, and data storage.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 py-3 border-b border-slate-800/80 overflow-x-auto text-xs font-medium">
          {(['appearance', 'typing', 'sound', 'test', 'data'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto py-5 flex flex-col gap-6 text-xs text-slate-300">
          {/* 1. APPEARANCE */}
          {activeTab === 'appearance' && (
            <div className="flex flex-col gap-5">
              {/* Theme Mode */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">Theme Mode</span>
                  <span className="text-slate-400 text-xs">Switch between dark canvas and high-contrast light mode</span>
                </div>
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => {
                      updateSettings({ theme: 'dark' });
                      document.documentElement.classList.add('dark');
                    }}
                    className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 ${
                      settings.theme === 'dark'
                        ? 'bg-slate-800 text-emerald-400 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark</span>
                  </button>
                  <button
                    onClick={() => {
                      updateSettings({ theme: 'light' });
                      document.documentElement.classList.remove('dark');
                    }}
                    className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 ${
                      settings.theme === 'light'
                        ? 'bg-slate-800 text-emerald-400 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Light</span>
                  </button>
                </div>
              </div>

              {/* Typing Text Size */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">Typing Font Size</span>
                  <span className="text-slate-400 text-xs">Adjust scale of target typing characters</span>
                </div>
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 font-mono">
                  {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => updateSettings({ typingTextSize: size })}
                      className={`px-2.5 py-1 rounded-lg uppercase ${
                        settings.typingTextSize === size
                          ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. TYPING EXPERIENCE */}
          {activeTab === 'typing' && (
            <div className="flex flex-col gap-4">
              {/* Caret Style */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
                <div>
                  <span className="font-semibold text-white text-sm block">Caret Cursor Style</span>
                  <span className="text-slate-400 text-xs">Choose how the typing position marker is animated</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-1">
                  {caretStyles.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => updateSettings({ caretStyle: c.id })}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        settings.caretStyle === c.id
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Show Keyboard Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">On-Screen Virtual Keyboard</span>
                  <span className="text-slate-400 text-xs">Display interactive key matrix below text stream</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showKeyboard}
                  onChange={(e) => updateSettings({ showKeyboard: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Finger Placement Color Guides */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">Finger Placement Guidance</span>
                  <span className="text-slate-400 text-xs">Color-code keys by anatomical finger assignments</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showFingerGuidance}
                  onChange={(e) => updateSettings({ showFingerGuidance: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Auto Scroll */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">Auto-Scroll Text</span>
                  <span className="text-slate-400 text-xs">Automatically center the active typing row</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoScroll}
                  onChange={(e) => updateSettings({ autoScroll: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* 3. SOUND SYNTHESIZER */}
          {activeTab === 'sound' && (
            <div className="flex flex-col gap-4">
              {/* Sound Enable Switch */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="font-semibold text-white text-sm block">Keystroke Audio Feedback</span>
                  <span className="text-slate-400 text-xs">Play tactile audio synthesis for each keypress</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => {
                    updateSettings({ soundEnabled: e.target.checked });
                    soundManager.setConfig(e.target.checked, settings.soundVolume, settings.soundTheme);
                  }}
                  className="w-4 h-4 accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Sound Theme Options */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
                <div>
                  <span className="font-semibold text-white text-sm block">Switch Sound Profile</span>
                  <span className="text-slate-400 text-xs">Test and choose your preferred tactile audio timbre</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                  {soundThemes.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        updateSettings({ soundTheme: st.id });
                        soundManager.setConfig(settings.soundEnabled, settings.soundVolume, st.id);
                        soundManager.playKey(' ');
                      }}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        settings.soundTheme === st.id
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Slider */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white text-sm">Volume Level</span>
                  <span className="font-mono text-emerald-400">{Math.round(settings.soundVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.soundVolume}
                  onChange={(e) => {
                    const vol = parseFloat(e.target.value);
                    updateSettings({ soundVolume: vol });
                    soundManager.setConfig(settings.soundEnabled, vol, settings.soundTheme);
                  }}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* 4. TEST DEFAULTS */}
          {activeTab === 'test' && (
            <div className="flex flex-col gap-4">
              {/* Default Duration */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white text-sm block">Default Duration</span>
                  <span className="text-slate-400 text-xs">Standard time limit on app launch</span>
                </div>
                <select
                  value={settings.defaultDuration}
                  onChange={(e) => updateSettings({ defaultDuration: parseInt(e.target.value, 10) })}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-emerald-400 font-mono"
                >
                  <option value={15}>15 Seconds</option>
                  <option value={30}>30 Seconds</option>
                  <option value={60}>1 Minute</option>
                  <option value={120}>2 Minutes</option>
                  <option value={180}>3 Minutes</option>
                  <option value={300}>5 Minutes</option>
                </select>
              </div>

              {/* Default Mode */}
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white text-sm block">Default Mode</span>
                  <span className="text-slate-400 text-xs">Primary mode loaded on test view</span>
                </div>
                <select
                  value={settings.defaultMode}
                  onChange={(e) => updateSettings({ defaultMode: e.target.value as TestMode })}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-emerald-400 capitalize"
                >
                  <option value="normal_words">Normal Words</option>
                  <option value="random_words">Random Words</option>
                  <option value="sentences">Sentences</option>
                  <option value="paragraphs">Paragraphs</option>
                  <option value="code">Code</option>
                  <option value="numbers">Numbers</option>
                  <option value="symbols">Symbols</option>
                </select>
              </div>
            </div>
          )}

          {/* 5. DATA MANAGEMENT */}
          {activeTab === 'data' && (
            <div className="flex flex-col gap-4">
              {importStatus && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>{importStatus}</span>
                </div>
              )}

              {/* Export Data */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white text-sm block">Export My Data</span>
                  <span className="text-slate-400 text-xs">Download all test history and streaks as JSON backup</span>
                </div>
                <button
                  onClick={handleExport}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
              </div>

              {/* Import Data */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-white text-sm block">Import My Data</span>
                  <span className="text-slate-400 text-xs">Restore your history from another browser or device</span>
                </div>
                <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose File</span>
                  <input type="file" accept=".json" onChange={handleImportFile} className="sr-only" />
                </label>
              </div>

              {/* Reset Data */}
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-rose-300 text-sm block">Reset All History</span>
                  <span className="text-rose-400/80 text-xs">Permanently delete local test records and streaks</span>
                </div>
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Strong Confirmation Modal for Reset */}
        {showResetConfirm && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-slate-950/90 rounded-3xl backdrop-blur-sm">
            <div className="bg-slate-900 border border-rose-500/40 p-6 rounded-2xl max-w-md text-center flex flex-col items-center gap-3 shadow-2xl">
              <div className="p-3 rounded-full bg-rose-500/20 text-rose-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Reset All Typing Data?</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                This will wipe all local test sessions, personal records, lesson scores, and streaks. This action cannot be undone.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetData}
                  className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-slate-950 text-xs font-bold"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
