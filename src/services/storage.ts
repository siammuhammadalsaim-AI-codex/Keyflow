import {
  TestResult,
  UserSettings,
  UserStreak,
  UserGoals,
  PersonalBests,
  TypingLesson,
  DailyChallengeInfo,
} from '../types';

const DB_NAME = 'keyflow_db';
const DB_VERSION = 1;

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'dark',
  accentColor: 'emerald',
  caretStyle: 'smooth',
  soundTheme: 'thock',
  soundVolume: 0.4,
  soundEnabled: true,
  fontSize: 'md',
  typingTextSize: 'lg',
  showKeyboard: true,
  showFingerGuidance: true,
  smoothCaret: true,
  autoScroll: true,
  errorHighlightMode: 'vibrant',
  defaultDuration: 60,
  defaultMode: 'normal_words',
  defaultDifficulty: 'normal',
  includePunctuation: false,
  includeNumbers: false,
  reducedMotion: false,
  highContrast: false,
};

export const DEFAULT_GOALS: UserGoals = {
  targetWpm: 80,
  targetAccuracy: 98,
  dailyPracticeMinutes: 15,
  targetTestsPerDay: 5,
};

export const DEFAULT_STREAK: UserStreak = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  activeDates: [],
};

class StorageService {
  private db: IDBDatabase | null = null;
  private isIndexedDBAvailable: boolean = typeof window !== 'undefined' && 'indexedDB' in window;

  constructor() {
    this.initDB();
  }

  private async initDB(): Promise<IDBDatabase | null> {
    if (!this.isIndexedDBAvailable) return null;
    if (this.db) return this.db;

    return new Promise((resolve) => {
      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;

          // Test results store
          if (!db.objectStoreNames.contains('test_results')) {
            const resultsStore = db.createObjectStore('test_results', { keyPath: 'id' });
            resultsStore.createIndex('timestamp', 'timestamp', { unique: false });
            resultsStore.createIndex('date', 'date', { unique: false });
            resultsStore.createIndex('mode', 'mode', { unique: false });
            resultsStore.createIndex('netWpm', 'netWpm', { unique: false });
          }

          // Key-value store for app metadata
          if (!db.objectStoreNames.contains('app_meta')) {
            db.createObjectStore('app_meta', { keyPath: 'key' });
          }
        };

        request.onsuccess = (event) => {
          this.db = (event.target as IDBOpenDBRequest).result;
          resolve(this.db);
        };

        request.onerror = () => {
          this.isIndexedDBAvailable = false;
          resolve(null);
        };
      } catch {
        this.isIndexedDBAvailable = false;
        resolve(null);
      }
    });
  }

  // --- Settings ---
  public getSettings(): UserSettings {
    try {
      const stored = localStorage.getItem('keyflow_settings');
      if (stored) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  }

  public saveSettings(newSettings: Partial<UserSettings>): UserSettings {
    const current = this.getSettings();
    const updated: UserSettings = { ...current, ...newSettings };
    try {
      localStorage.setItem('keyflow_settings', JSON.stringify(updated));
    } catch {
      // ignore
    }
    return updated;
  }

  // --- Goals ---
  public getGoals(): UserGoals {
    try {
      const stored = localStorage.getItem('keyflow_goals');
      if (stored) {
        return { ...DEFAULT_GOALS, ...JSON.parse(stored) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_GOALS;
  }

  public saveGoals(goals: UserGoals): void {
    try {
      localStorage.setItem('keyflow_goals', JSON.stringify(goals));
    } catch {
      // ignore
    }
  }

  // --- Streak ---
  public getStreak(): UserStreak {
    try {
      const stored = localStorage.getItem('keyflow_streak');
      if (stored) {
        return { ...DEFAULT_STREAK, ...JSON.parse(stored) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_STREAK;
  }

  public updateStreak(): UserStreak {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const current = this.getStreak();

    if (current.lastActiveDate === today) {
      return current;
    }

    const newActiveDates = Array.from(new Set([...current.activeDates, today])).sort();
    let newStreak = 1;

    if (current.lastActiveDate === yesterday) {
      newStreak = current.currentStreak + 1;
    } else if (current.lastActiveDate === '') {
      newStreak = 1;
    } else {
      // Missed a day
      newStreak = 1;
    }

    const updatedStreak: UserStreak = {
      currentStreak: newStreak,
      longestStreak: Math.max(current.longestStreak, newStreak),
      lastActiveDate: today,
      activeDates: newActiveDates,
    };

    try {
      localStorage.setItem('keyflow_streak', JSON.stringify(updatedStreak));
    } catch {
      // ignore
    }
    return updatedStreak;
  }

  // --- Test Results ---
  public async saveTestResult(result: TestResult): Promise<void> {
    // 1. Update streak
    this.updateStreak();

    // 2. Save to IndexedDB
    const db = await this.initDB();
    if (db) {
      try {
        const tx = db.transaction('test_results', 'readwrite');
        const store = tx.objectStore('test_results');
        store.put(result);
      } catch {
        this.saveResultToLocalStorageFallback(result);
      }
    } else {
      this.saveResultToLocalStorageFallback(result);
    }
  }

  private saveResultToLocalStorageFallback(result: TestResult) {
    try {
      const stored = localStorage.getItem('keyflow_test_results');
      const list: TestResult[] = stored ? JSON.parse(stored) : [];
      list.unshift(result);
      // Keep last 150 tests in localStorage fallback
      if (list.length > 150) list.length = 150;
      localStorage.setItem('keyflow_test_results', JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  public async getAllTestResults(): Promise<TestResult[]> {
    const db = await this.initDB();
    if (db) {
      return new Promise((resolve) => {
        try {
          const tx = db.transaction('test_results', 'readonly');
          const store = tx.objectStore('test_results');
          const index = store.index('timestamp');
          const request = index.getAll();

          request.onsuccess = () => {
            const results = (request.result as TestResult[]) || [];
            // Sort newest first
            results.sort((a, b) => b.timestamp - a.timestamp);
            resolve(results);
          };

          request.onerror = () => {
            resolve(this.getResultsFromLocalStorageFallback());
          };
        } catch {
          resolve(this.getResultsFromLocalStorageFallback());
        }
      });
    }

    return this.getResultsFromLocalStorageFallback();
  }

  private getResultsFromLocalStorageFallback(): TestResult[] {
    try {
      const stored = localStorage.getItem('keyflow_test_results');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  // --- Personal Bests ---
  public getPersonalBests(): PersonalBests {
    const results = this.getResultsFromLocalStorageFallback();
    const streak = this.getStreak();

    let overallWpm = 0;
    let overallAccuracy = 0;
    let duration15s = 0;
    let duration30s = 0;
    let duration60s = 0;
    let duration120s = 0;
    let duration180s = 0;
    let duration300s = 0;
    let duration600s = 0;
    let totalCharsTyped = 0;

    for (const r of results) {
      totalCharsTyped += r.charactersTotal;
      if (r.netWpm > overallWpm) overallWpm = r.netWpm;
      if (r.accuracy > overallAccuracy) overallAccuracy = r.accuracy;

      if (r.durationSeconds === 15 && r.netWpm > duration15s) duration15s = r.netWpm;
      if (r.durationSeconds === 30 && r.netWpm > duration30s) duration30s = r.netWpm;
      if (r.durationSeconds === 60 && r.netWpm > duration60s) duration60s = r.netWpm;
      if (r.durationSeconds === 120 && r.netWpm > duration120s) duration120s = r.netWpm;
      if (r.durationSeconds === 180 && r.netWpm > duration180s) duration180s = r.netWpm;
      if (r.durationSeconds === 300 && r.netWpm > duration300s) duration300s = r.netWpm;
      if (r.durationSeconds === 600 && r.netWpm > duration600s) duration600s = r.netWpm;
    }

    return {
      overallWpm,
      overallAccuracy,
      duration15s,
      duration30s,
      duration60s,
      duration120s,
      duration180s,
      duration300s,
      duration600s,
      longestStreak: streak.longestStreak,
      totalCharsTyped,
      totalTestsCompleted: results.length,
    };
  }

  // --- Weak Keys Analysis ---
  public async getWeakKeysAnalysis(): Promise<{ char: string; accuracy: number; totalAttempts: number; errors: number }[]> {
    const results = await this.getAllTestResults();
    const charStats: Record<string, { correct: number; total: number; errors: number }> = {};

    // Analyze last 30 tests for relevant recency
    const recent = results.slice(0, 30);
    for (const test of recent) {
      if (test.keyAccuracy) {
        for (const [char, stat] of Object.entries(test.keyAccuracy)) {
          if (!charStats[char]) {
            charStats[char] = { correct: 0, total: 0, errors: 0 };
          }
          charStats[char].correct += stat.correct;
          charStats[char].total += stat.total;
          charStats[char].errors += (stat.total - stat.correct);
        }
      }
    }

    const list = Object.entries(charStats)
      .filter(([char, stat]) => stat.total >= 5 && char.trim().length > 0)
      .map(([char, stat]) => ({
        char,
        accuracy: Math.round((stat.correct / stat.total) * 100),
        totalAttempts: stat.total,
        errors: stat.errors,
      }))
      .sort((a, b) => a.accuracy - b.accuracy); // Lowest accuracy first

    return list;
  }

  // --- Lessons Progress ---
  public getLessonsProgress(): Record<number, { completed: boolean; stars: number; bestWpm: number; bestAccuracy: number }> {
    try {
      const stored = localStorage.getItem('keyflow_lessons_progress');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  }

  public saveLessonResult(lessonId: number, wpm: number, accuracy: number, targetWpm: number, targetAcc: number): { stars: number; isNewBest: boolean } {
    const current = this.getLessonsProgress();
    const existing = current[lessonId] || { completed: false, stars: 0, bestWpm: 0, bestAccuracy: 0 };

    let stars = 1;
    if (wpm >= targetWpm && accuracy >= targetAcc) stars = 2;
    if (wpm >= targetWpm * 1.25 && accuracy >= targetAcc + 2) stars = 3;

    const newStars = Math.max(existing.stars, stars);
    const newBestWpm = Math.max(existing.bestWpm, wpm);
    const newBestAcc = Math.max(existing.bestAccuracy, accuracy);

    current[lessonId] = {
      completed: true,
      stars: newStars,
      bestWpm: newBestWpm,
      bestAccuracy: newBestAcc,
    };

    try {
      localStorage.setItem('keyflow_lessons_progress', JSON.stringify(current));
    } catch {
      // ignore
    }

    return {
      stars: newStars,
      isNewBest: wpm > existing.bestWpm,
    };
  }

  // --- Daily Challenge ---
  public getDailyChallenge(): DailyChallengeInfo {
    const today = new Date().toISOString().slice(0, 10);
    const existing = this.getDailyChallengeStatus(today);
    if (existing) return existing;

    // Daily seeded passages
    const dailyPassages = [
      {
        title: 'Quantum Computing and Logic',
        description: 'Navigate technical vocabulary and precise punctuation.',
        text: 'Quantum algorithms leverage superposition and entanglement to compute complex problem spaces in polynomial time.',
        targetWpm: 70,
        targetAccuracy: 97,
      },
      {
        title: 'Architectural Philosophy',
        description: 'Flow through balanced sentence structure and cadence.',
        text: 'Simplicity is about subtracting the obvious and adding the meaningful, creating lasting harmony between function and form.',
        targetWpm: 65,
        targetAccuracy: 98,
      },
      {
        title: 'Algorithmic Efficiency',
        description: 'Train crisp muscle memory with software design concepts.',
        text: 'Understanding asymptotic growth and memory bandwidth allows engineers to craft high-throughput distributed systems.',
        targetWpm: 75,
        targetAccuracy: 96,
      },
    ];

    // Pick based on day of year
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const seed = dailyPassages[dayOfYear % dailyPassages.length];

    const challenge: DailyChallengeInfo = {
      date: today,
      title: seed.title,
      description: seed.description,
      text: seed.text,
      targetWpm: seed.targetWpm,
      targetAccuracy: seed.targetAccuracy,
      durationSeconds: 60,
      mode: 'sentences',
      completed: false,
    };

    return challenge;
  }

  public getDailyChallengeStatus(date: string): DailyChallengeInfo | null {
    try {
      const stored = localStorage.getItem(`keyflow_daily_${date}`);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  public saveDailyChallengeStatus(challenge: DailyChallengeInfo): void {
    try {
      localStorage.setItem(`keyflow_daily_${challenge.date}`, JSON.stringify(challenge));
    } catch {
      // ignore
    }
  }

  // --- Import / Export / Reset ---
  public async exportAllData(): Promise<string> {
    const results = await this.getAllTestResults();
    const settings = this.getSettings();
    const streak = this.getStreak();
    const goals = this.getGoals();
    const lessons = this.getLessonsProgress();

    const backup = {
      version: 1,
      exportDate: new Date().toISOString(),
      app: 'KeyFlow',
      settings,
      streak,
      goals,
      lessons,
      testResults: results,
    };

    return JSON.stringify(backup, null, 2);
  }

  public async importData(jsonData: string): Promise<boolean> {
    try {
      const parsed = JSON.parse(jsonData);
      if (!parsed.app || parsed.app !== 'KeyFlow') {
        throw new Error('Invalid KeyFlow backup file format.');
      }

      if (parsed.settings) this.saveSettings(parsed.settings);
      if (parsed.streak) localStorage.setItem('keyflow_streak', JSON.stringify(parsed.streak));
      if (parsed.goals) this.saveGoals(parsed.goals);
      if (parsed.lessons) localStorage.setItem('keyflow_lessons_progress', JSON.stringify(parsed.lessons));

      if (Array.isArray(parsed.testResults)) {
        const db = await this.initDB();
        if (db) {
          const tx = db.transaction('test_results', 'readwrite');
          const store = tx.objectStore('test_results');
          for (const res of parsed.testResults) {
            store.put(res);
          }
        }
        localStorage.setItem('keyflow_test_results', JSON.stringify(parsed.testResults.slice(0, 150)));
      }

      return true;
    } catch (e) {
      console.error('Import error', e);
      return false;
    }
  }

  public async resetAllData(): Promise<void> {
    try {
      localStorage.removeItem('keyflow_settings');
      localStorage.removeItem('keyflow_streak');
      localStorage.removeItem('keyflow_goals');
      localStorage.removeItem('keyflow_lessons_progress');
      localStorage.removeItem('keyflow_test_results');

      const db = await this.initDB();
      if (db) {
        const tx = db.transaction('test_results', 'readwrite');
        const store = tx.objectStore('test_results');
        store.clear();
      }
    } catch {
      // ignore
    }
  }
}

export const storageService = new StorageService();
