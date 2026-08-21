export type TestMode =
  | 'normal_words'
  | 'random_words'
  | 'sentences'
  | 'paragraphs'
  | 'capital_letters'
  | 'lowercase_only'
  | 'mixed_case'
  | 'numbers'
  | 'symbols'
  | 'numbers_symbols'
  | 'punctuation'
  | 'code'
  | 'custom_text'
  | 'daily_challenge'
  | 'weak_keys'
  | 'accuracy_mode'
  | 'speed_mode'
  | 'zen_mode';

export type DifficultyLevel = 'easy' | 'normal' | 'hard' | 'expert';

export type CodeLanguage =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'html'
  | 'css'
  | 'java'
  | 'c'
  | 'cpp'
  | 'sql'
  | 'json';

export type CaretStyle = 'line' | 'block' | 'underline' | 'smooth' | 'glow';
export type SoundTheme = 'mechanical' | 'thock' | 'modern' | 'pop' | 'silent';
export type AppTheme = 'dark' | 'light' | 'system';
export type AccentColor = 'emerald' | 'cyan' | 'amber' | 'violet' | 'indigo' | 'rose';

export interface UserSettings {
  theme: AppTheme;
  accentColor: AccentColor;
  caretStyle: CaretStyle;
  soundTheme: SoundTheme;
  soundVolume: number; // 0 to 1
  soundEnabled: boolean;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  typingTextSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showKeyboard: boolean;
  showFingerGuidance: boolean;
  smoothCaret: boolean;
  autoScroll: boolean;
  errorHighlightMode: 'subtle' | 'vibrant' | 'minimal';
  defaultDuration: number; // in seconds
  defaultMode: TestMode;
  defaultDifficulty: DifficultyLevel;
  includePunctuation: boolean;
  includeNumbers: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
}

export interface KeyAccuracyStat {
  total: number;
  correct: number;
  accuracy: number;
}

export interface TestResult {
  id: string;
  timestamp: number;
  date: string; // ISO string YYYY-MM-DD
  durationSeconds: number; // configured or total duration
  elapsedSeconds: number;
  mode: TestMode;
  difficulty?: DifficultyLevel;
  codeLanguage?: CodeLanguage;
  rawWpm: number;
  netWpm: number;
  accuracy: number; // 0 - 100
  charactersTotal: number;
  charactersCorrect: number;
  charactersIncorrect: number;
  backspaces: number;
  consistency: number; // 0 - 100
  errorRate: number; // errors per minute or percentage
  cpm: number; // characters per minute
  mistypedKeys: Record<string, number>;
  keyAccuracy: Record<string, KeyAccuracyStat>;
  wpmHistory: { time: number; wpm: number; rawWpm: number; errors: number }[];
  textSample?: string;
  isPersonalBest?: boolean;
}

export interface UserStreak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  activeDates: string[]; // List of unique YYYY-MM-DD strings
}

export interface UserGoals {
  targetWpm: number;
  targetAccuracy: number;
  dailyPracticeMinutes: number;
  targetTestsPerDay: number;
}

export interface PersonalBests {
  overallWpm: number;
  overallAccuracy: number;
  duration15s: number;
  duration30s: number;
  duration60s: number;
  duration120s: number;
  duration180s: number;
  duration300s: number;
  duration600s: number;
  longestStreak: number;
  totalCharsTyped: number;
  totalTestsCompleted: number;
}

export interface TypingLesson {
  id: number;
  title: string;
  subtitle: string;
  category: 'Home Row' | 'Upper & Lower Rows' | 'Numbers & Symbols' | 'Advanced' | 'Speed & Accuracy';
  description: string;
  newKeys: string[];
  allKeys: string[];
  exercises: string[];
  targetWpm: number;
  targetAccuracy: number;
  completed: boolean;
  bestWpm?: number;
  bestAccuracy?: number;
  stars: number; // 0 to 3
}

export interface DailyChallengeInfo {
  date: string; // YYYY-MM-DD
  title: string;
  description: string;
  text: string;
  targetWpm: number;
  targetAccuracy: number;
  durationSeconds: number;
  mode: TestMode;
  completed: boolean;
  bestWpm?: number;
  bestAccuracy?: number;
}

export type NavigationTab = 'test' | 'practice' | 'lessons' | 'analytics' | 'keyboard';
export type ActiveTab = NavigationTab;
export type DailyChallenge = DailyChallengeInfo;
