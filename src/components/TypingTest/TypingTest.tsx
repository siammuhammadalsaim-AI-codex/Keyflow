import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  TestMode,
  DifficultyLevel,
  CodeLanguage,
  TestResult,
  UserSettings,
  PersonalBests,
  UserStreak,
} from '../../types';
import { generateTestText } from '../../services/textGenerator';
import { soundManager } from '../../services/audio';
import { storageService } from '../../services/storage';
import {
  calculateRawWpm,
  calculateNetWpm,
  calculateAccuracy,
  calculateCpm,
  calculateConsistency,
} from '../../utils/wpm';
import { LiveStatsBar } from './LiveStatsBar';
import { TestHeaderControls } from './TestHeaderControls';
import { TypingTextDisplay } from './TypingTextDisplay';
import { ResultModal } from './ResultModal';
import { VirtualKeyboard } from '../VirtualKeyboard/VirtualKeyboard';

interface TypingTestProps {
  settings: UserSettings;
  updateSettings: (s: Partial<UserSettings>) => void;
  personalBests: PersonalBests;
  streak: UserStreak;
  onRefreshData: () => void;
  onOpenAnalytics: () => void;
  initialMode?: TestMode;
  initialCustomText?: string;
  initialWeakKeys?: string[];
}

export const TypingTest: React.FC<TypingTestProps> = ({
  settings,
  updateSettings,
  personalBests,
  streak,
  onRefreshData,
  onOpenAnalytics,
  initialMode,
  initialCustomText,
  initialWeakKeys,
}) => {
  // Test Configuration State
  const [duration, setDuration] = useState<number>(settings.defaultDuration || 60);
  const [mode, setMode] = useState<TestMode>(initialMode || settings.defaultMode || 'normal_words');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(settings.defaultDifficulty || 'normal');
  const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>('typescript');
  const [zenMode, setZenMode] = useState<boolean>(false);
  const [customText, setCustomText] = useState<string>(initialCustomText || '');
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // Runtime Test State
  const [targetText, setTargetText] = useState<string>('');
  const [userInput, setUserInput] = useState<string>('');
  const [testState, setTestState] = useState<'idle' | 'running' | 'finished'>('idle');
  const [timeRemaining, setTimeRemaining] = useState<number>(duration);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isFocused, setIsFocused] = useState<boolean>(true);

  // Live Metrics
  const [liveWpm, setLiveWpm] = useState<number>(0);
  const [rawWpm, setRawWpm] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(100);
  const [errorsCount, setErrorsCount] = useState<number>(0);
  const [backspacesCount, setBackspacesCount] = useState<number>(0);

  // Keyboard live highlight state
  const [activePressedKey, setActivePressedKey] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  // Completed Test Result
  const [lastResult, setLastResult] = useState<TestResult | null>(null);
  const [showResultModal, setShowResultModal] = useState<boolean>(false);

  // Internal Tracking Refs
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const wpmHistoryRef = useRef<{ time: number; wpm: number; rawWpm: number; errors: number }[]>([]);
  const mistypedKeysRef = useRef<Record<string, number>>({});
  const keyAccuracyRef = useRef<Record<string, { total: number; correct: number; accuracy: number }>>({});
  const totalCharsTypedRef = useRef<number>(0);
  const correctCharsTypedRef = useRef<number>(0);
  const errorsTotalRef = useRef<number>(0);

  // Audio Sync
  useEffect(() => {
    soundManager.setConfig(settings.soundEnabled, settings.soundVolume, settings.soundTheme);
  }, [settings.soundEnabled, settings.soundVolume, settings.soundTheme]);

  // Load / Generate Text whenever mode, difficulty, or customText changes
  const initNewText = useCallback(() => {
    const text = generateTestText(mode, {
      difficulty,
      codeLanguage,
      customText,
      weakKeys: initialWeakKeys,
      wordCount: duration <= 15 ? 30 : duration <= 30 ? 60 : duration <= 60 ? 100 : 250,
    });
    setTargetText(text);
    setUserInput('');
    setTestState('idle');
    setTimeRemaining(duration);
    setElapsedSeconds(0);
    setLiveWpm(0);
    setRawWpm(0);
    setAccuracy(100);
    setErrorsCount(0);
    setBackspacesCount(0);
    setActivePressedKey(null);
    setErrorKey(null);
    setShowResultModal(false);

    totalCharsTypedRef.current = 0;
    correctCharsTypedRef.current = 0;
    errorsTotalRef.current = 0;
    wpmHistoryRef.current = [];
    mistypedKeysRef.current = {};
    keyAccuracyRef.current = {};

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [mode, difficulty, codeLanguage, customText, duration, initialWeakKeys]);

  // Initialize on mount or config change
  useEffect(() => {
    initNewText();
  }, [initNewText]);

  // Finish test callback
  const finishTest = useCallback(async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setTestState('finished');

    const totalTime = Math.max(1, elapsedSeconds);
    const finalRawWpm = calculateRawWpm(totalCharsTypedRef.current, totalTime);
    const finalNetWpm = calculateNetWpm(correctCharsTypedRef.current, totalTime);
    const finalAccuracy = calculateAccuracy(correctCharsTypedRef.current, totalCharsTypedRef.current);
    const finalCpm = calculateCpm(totalCharsTypedRef.current, totalTime);
    const finalConsistency = calculateConsistency(wpmHistoryRef.current.map((h) => h.wpm));
    const isPersonalBest = finalNetWpm > 0 && finalNetWpm > (personalBests?.overallWpm ?? 0);

    const resultRecord: TestResult = {
      id: `test_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      durationSeconds: duration,
      elapsedSeconds: totalTime,
      mode,
      difficulty,
      codeLanguage: mode === 'code' ? codeLanguage : undefined,
      rawWpm: finalRawWpm,
      netWpm: finalNetWpm,
      accuracy: finalAccuracy,
      charactersTotal: totalCharsTypedRef.current,
      charactersCorrect: correctCharsTypedRef.current,
      charactersIncorrect: errorsTotalRef.current,
      backspaces: backspacesCount,
      consistency: finalConsistency,
      errorRate: Math.round((errorsTotalRef.current / (totalTime / 60)) * 10) / 10,
      cpm: finalCpm,
      mistypedKeys: { ...mistypedKeysRef.current },
      keyAccuracy: { ...keyAccuracyRef.current },
      wpmHistory: [...wpmHistoryRef.current],
      isPersonalBest,
    };

    setLastResult(resultRecord);
    setShowResultModal(true);

    if (isPersonalBest) {
      soundManager.playSuccess();
    }

    // Persist result and notify parent to update stats
    await storageService.saveTestResult(resultRecord);
    onRefreshData();
  }, [
    elapsedSeconds,
    duration,
    mode,
    difficulty,
    codeLanguage,
    backspacesCount,
    personalBests.overallWpm,
    onRefreshData,
  ]);

  // Start test callback
  const startTest = useCallback(() => {
    setTestState('running');
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    setTimeRemaining(duration);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setElapsedSeconds((prevElapsed) => {
        const nextElapsed = prevElapsed + 1;
        const remaining = Math.max(0, duration - nextElapsed);
        setTimeRemaining(remaining);

        // Update live net WPM
        const currentNetWpm = calculateNetWpm(correctCharsTypedRef.current, nextElapsed);
        const currentRawWpm = calculateRawWpm(totalCharsTypedRef.current, nextElapsed);
        setLiveWpm(currentNetWpm);
        setRawWpm(currentRawWpm);

        // Sample WPM History
        wpmHistoryRef.current.push({
          time: nextElapsed,
          wpm: currentNetWpm,
          rawWpm: currentRawWpm,
          errors: errorsTotalRef.current,
        });

        // Time up!
        if (remaining <= 0) {
          finishTest();
        }

        return nextElapsed;
      });
    }, 1000);
  }, [duration, finishTest]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Process a key press
  const handleKeyPress = useCallback(
    (key: string, code?: string) => {
      if (testState === 'finished') return;

      if (code) {
        setActivePressedKey(code);
        setTimeout(() => setActivePressedKey(null), 120);
      }

      // Start test if idle
      if (testState === 'idle') {
        startTest();
      }

      // Handle Backspace
      if (key === 'Backspace') {
        if (userInput.length > 0) {
          setUserInput((prev) => prev.slice(0, -1));
          setBackspacesCount((prev) => prev + 1);
          soundManager.playKey(' ');
        }
        return;
      }

      // Ignore modifiers / non-printable keys
      if (key.length > 1 && key !== 'Enter') return;

      const charToCompare = key === 'Enter' ? '\n' : key;
      const expectedChar = targetText[userInput.length];
      if (!expectedChar) return;

      totalCharsTypedRef.current += 1;
      const expectedLower = expectedChar.toLowerCase();

      // Track key stats
      if (!keyAccuracyRef.current[expectedLower]) {
        keyAccuracyRef.current[expectedLower] = { total: 0, correct: 0, accuracy: 100 };
      }
      keyAccuracyRef.current[expectedLower].total += 1;

      const isCorrect = charToCompare === expectedChar;

      if (isCorrect) {
        correctCharsTypedRef.current += 1;
        keyAccuracyRef.current[expectedLower].correct += 1;
        soundManager.playKey(charToCompare);
      } else {
        errorsTotalRef.current += 1;
        setErrorsCount(errorsTotalRef.current);
        mistypedKeysRef.current[expectedLower] = (mistypedKeysRef.current[expectedLower] || 0) + 1;
        setErrorKey(code || charToCompare);
        setTimeout(() => setErrorKey(null), 250);
        soundManager.playError();
      }

      // Recalculate accuracy for this char
      const charTotal = keyAccuracyRef.current[expectedLower].total;
      const charCorrect = keyAccuracyRef.current[expectedLower].correct;
      keyAccuracyRef.current[expectedLower].accuracy = Math.round((charCorrect / charTotal) * 100);

      // Update Live Accuracy
      const currentAccuracy = calculateAccuracy(correctCharsTypedRef.current, totalCharsTypedRef.current);
      setAccuracy(currentAccuracy);

      const nextInput = userInput + charToCompare;
      setUserInput(nextInput);

      // Reached the end of text
      if (nextInput.length >= targetText.length) {
        finishTest();
      }
    },
    [testState, userInput, targetText, startTest, finishTest]
  );

  // Global Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcuts
      if (e.key === 'Tab') {
        e.preventDefault();
        initNewText();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        initNewText();
        return;
      }

      if (e.key === 'Escape') {
        if (showResultModal) {
          setShowResultModal(false);
          initNewText();
        } else if (testState === 'running') {
          initNewText();
        }
        return;
      }

      // Don't intercept if user is typing in an input/textarea inside a modal
      if (showCustomModal) return;

      // Filter out lone modifiers
      if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        return;
      }

      handleKeyPress(e.key, e.code);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, initNewText, showResultModal, testState, showCustomModal]);

  // Mobile hidden input change handler
  const handleHiddenInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length < userInput.length) {
      handleKeyPress('Backspace');
    } else if (val.length > userInput.length) {
      const addedChar = val.slice(-1);
      handleKeyPress(addedChar);
    }
  };

  const currentChar = targetText[userInput.length] || '';
  const progressPercent = targetText.length > 0 ? (userInput.length / targetText.length) * 100 : 0;

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-5 py-2 sm:py-6">
      {/* Test Controls / Mode & Duration */}
      <TestHeaderControls
        duration={duration}
        setDuration={(d) => {
          setDuration(d);
          initNewText();
        }}
        mode={mode}
        setMode={(m) => {
          setMode(m);
        }}
        difficulty={difficulty}
        setDifficulty={(diff) => {
          setDifficulty(diff);
        }}
        codeLanguage={codeLanguage}
        setCodeLanguage={setCodeLanguage}
        zenMode={zenMode}
        setZenMode={setZenMode}
        onRestart={initNewText}
        onOpenCustomTextModal={() => setShowCustomModal(true)}
        disabled={testState === 'running'}
      />

      {/* Live Statistics Bar */}
      <LiveStatsBar
        timeRemaining={timeRemaining}
        durationSeconds={duration}
        isCustomOrUntimed={mode === 'zen_mode'}
        elapsedSeconds={elapsedSeconds}
        liveWpm={liveWpm}
        rawWpm={rawWpm}
        accuracy={accuracy}
        errorsCount={errorsCount}
        progressPercent={progressPercent}
        zenMode={zenMode}
      />

      {/* Primary Interactive Typing Area */}
      <TypingTextDisplay
        targetText={targetText}
        userInput={userInput}
        isFocused={isFocused}
        onFocus={() => setIsFocused(true)}
        settings={settings}
        caretStyle={settings.caretStyle}
        testActive={testState === 'running'}
        onHiddenInputChange={handleHiddenInputChange}
      />

      {/* Interactive Virtual Keyboard (if enabled in settings and not in zen mode) */}
      {settings.showKeyboard && !zenMode && (
        <VirtualKeyboard
          currentChar={currentChar}
          activePressedKey={activePressedKey}
          errorKey={errorKey}
          showFingerGuidance={settings.showFingerGuidance}
          onToggleFingerGuidance={() =>
            updateSettings({ showFingerGuidance: !settings.showFingerGuidance })
          }
        />
      )}

      {/* Results Modal */}
      {showResultModal && lastResult && (
        <ResultModal
          result={lastResult}
          personalBests={personalBests}
          onRetry={initNewText}
          onNextTest={initNewText}
          onPracticeWeakKeys={(weakKeys) => {
            setShowResultModal(false);
            setMode('weak_keys');
          }}
          onOpenAnalytics={() => {
            setShowResultModal(false);
            onOpenAnalytics();
          }}
        />
      )}

      {/* Custom Text Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Custom Practice Text</h3>
            <p className="text-xs text-slate-400 mb-4">
              Paste any article, excerpt, or custom paragraph. It is processed 100% locally in your browser.
            </p>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste your custom text here..."
              className="w-full h-36 p-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 mb-4 resize-none"
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setShowCustomModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCustomModal(false);
                  setMode('custom_text');
                  initNewText();
                }}
                disabled={customText.trim().length === 0}
                className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 disabled:opacity-50"
              >
                Use Text
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
