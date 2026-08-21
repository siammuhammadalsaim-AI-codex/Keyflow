import React, { useState, useEffect, useCallback } from 'react';
import {
  NavigationTab,
  UserSettings,
  PersonalBests,
  UserStreak,
  TestMode,
  CodeLanguage,
  DailyChallenge,
} from './types';
import { storageService } from './services/storage';
import { soundManager } from './services/audio';
import { Navigation } from './components/Navigation';
import { TypingTest } from './components/TypingTest/TypingTest';
import { PracticeHub } from './components/Practice/PracticeHub';
import { LessonsView } from './components/Lessons/LessonsView';
import { ProgressDashboard } from './components/Progress/ProgressDashboard';
import { KeyboardView } from './components/Keyboard/KeyboardView';
import { SettingsModal } from './components/Settings/SettingsModal';
import { OnboardingModal } from './components/OnboardingModal';
import { DailyChallengeCard } from './components/DailyChallenge/DailyChallengeCard';

export const App: React.FC = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState<NavigationTab>('test');

  // User Settings State
  const [settings, setSettings] = useState<UserSettings>(() => storageService.getSettings());

  // Personal Bests & Streak State
  const [personalBests, setPersonalBests] = useState<PersonalBests>(() => storageService.getPersonalBests());
  const [streak, setStreak] = useState<UserStreak>(() => storageService.getStreak());

  // Modal States
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState<boolean>(false);

  // Quick Practice Hand-off State
  const [testInitialMode, setTestInitialMode] = useState<TestMode | undefined>(undefined);
  const [testInitialCustomText, setTestInitialCustomText] = useState<string | undefined>(undefined);
  const [testInitialWeakKeys, setTestInitialWeakKeys] = useState<string[] | undefined>(undefined);

  // Initialize theme, audio, and check first-time visit
  useEffect(() => {
    // Theme class on document
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Audio setup
    soundManager.setConfig(settings.soundEnabled, settings.soundVolume, settings.soundTheme);

    // Onboarding check
    const hasSeenOnboarding = localStorage.getItem('keyflow_seen_onboarding');
    if (!hasSeenOnboarding) {
      setShowOnboardingModal(true);
    }
  }, [settings]);

  // Update Settings helper
  const handleUpdateSettings = useCallback((newSettings: Partial<UserSettings>) => {
    const updated = storageService.saveSettings(newSettings);
    setSettings(updated);
  }, []);

  // Reload stats from storage
  const handleRefreshData = useCallback(() => {
    setPersonalBests(storageService.getPersonalBests());
    setStreak(storageService.getStreak());
  }, []);

  // Toggle Sound Quick Action
  const handleToggleSound = useCallback(() => {
    const nextState = !settings.soundEnabled;
    handleUpdateSettings({ soundEnabled: nextState });
    soundManager.setConfig(nextState, settings.soundVolume, settings.soundTheme);
    if (nextState) {
      soundManager.playKey(' ');
    }
  }, [settings.soundEnabled, settings.soundVolume, settings.soundTheme, handleUpdateSettings]);

  // Launch Practice Session from Practice Hub or Daily Challenge
  const handleStartPractice = useCallback(
    (mode: TestMode, options?: { codeLanguage?: CodeLanguage; customText?: string; weakKeys?: string[] }) => {
      setTestInitialMode(mode);
      setTestInitialCustomText(options?.customText);
      setTestInitialWeakKeys(options?.weakKeys);
      setActiveTab('test');
    },
    []
  );

  // Start Daily Challenge
  const handleStartDailyChallenge = useCallback(
    (challenge: DailyChallenge) => {
      setTestInitialMode('sentences');
      setTestInitialCustomText(challenge.text);
      setActiveTab('test');
    },
    []
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Top Application Header / Navigation */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'test') {
            // Reset custom test overrides when navigating away
            setTestInitialCustomText(undefined);
            setTestInitialWeakKeys(undefined);
          }
        }}
        settings={settings}
        updateSettings={handleUpdateSettings}
        onToggleSound={handleToggleSound}
        onOpenSettings={() => setShowSettingsModal(true)}
        streak={streak}
        personalBests={personalBests}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6">
        {/* Daily Challenge Banner on Test Tab */}
        {activeTab === 'test' && !testInitialCustomText && (
          <DailyChallengeCard
            streak={streak}
            onStartDailyChallenge={handleStartDailyChallenge}
          />
        )}

        {/* Tab 1: Primary Typing Test */}
        {activeTab === 'test' && (
          <TypingTest
            settings={settings}
            updateSettings={handleUpdateSettings}
            personalBests={personalBests}
            streak={streak}
            onRefreshData={handleRefreshData}
            onOpenAnalytics={() => setActiveTab('analytics')}
            initialMode={testInitialMode}
            initialCustomText={testInitialCustomText}
            initialWeakKeys={testInitialWeakKeys}
          />
        )}

        {/* Tab 2: Practice Hub */}
        {activeTab === 'practice' && (
          <PracticeHub
            onStartPractice={handleStartPractice}
            settings={settings}
          />
        )}

        {/* Tab 3: Structured Lessons Curriculum */}
        {activeTab === 'lessons' && (
          <LessonsView settings={settings} />
        )}

        {/* Tab 4: Performance Analytics & Charts */}
        {activeTab === 'analytics' && (
          <ProgressDashboard
            personalBests={personalBests}
            streak={streak}
            onStartTestWithMode={(mode) => handleStartPractice(mode as TestMode)}
            onOpenTest={() => setActiveTab('test')}
          />
        )}

        {/* Tab 5: Keyboard Guide & Heatmap */}
        {activeTab === 'keyboard' && (
          <KeyboardView />
        )}
      </main>

      {/* Persistent Footer with Helpful Keyboard Shortcuts */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/60 py-3 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">KeyFlow</span>
            <span>•</span>
            <span className="text-slate-400 font-medium">Practice. Type. Improve.</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">Tab</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">Ctrl+Enter</kbd> Restart</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline"><kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">Esc</kbd> Reset</span>
          </div>
        </div>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        settings={settings}
        updateSettings={handleUpdateSettings}
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        onDataResetOrImported={handleRefreshData}
      />

      {/* First-Time Onboarding Modal */}
      <OnboardingModal
        isOpen={showOnboardingModal}
        onClose={() => {
          setShowOnboardingModal(false);
          localStorage.setItem('keyflow_seen_onboarding', 'true');
        }}
      />
    </div>
  );
};
export default App;
