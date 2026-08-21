import {
  TestMode,
  DifficultyLevel,
  CodeLanguage,
  DailyChallengeInfo,
} from '../types';

// Large English Word Collections
export const COMMON_WORDS = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
  'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
  'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'great', 'between', 'need', 'large', 'under', 'never', 'life', 'always', 'water',
  'point', 'world', 'small', 'every', 'found', 'still', 'home', 'light', 'sound',
  'place', 'right', 'place', 'number', 'system', 'build', 'study', 'focus', 'flow',
  'action', 'drive', 'learn', 'stream', 'master', 'speed', 'touch', 'power', 'quick',
  'smart', 'future', 'skill', 'memory', 'clean', 'simple', 'swift', 'modern', 'clear'
];

export const EASY_WORDS = [
  'cat', 'dog', 'sun', 'sky', 'sea', 'run', 'fly', 'car', 'bus', 'pen',
  'cup', 'hat', 'bat', 'red', 'blue', 'tree', 'book', 'star', 'ball', 'rain',
  'door', 'hand', 'fish', 'bird', 'cold', 'warm', 'fast', 'slow', 'jump', 'play',
  'song', 'wind', 'moon', 'lake', 'wood', 'fire', 'glow', 'rock', 'sand', 'ship',
  'game', 'road', 'ring', 'bell', 'park', 'food', 'cake', 'milk', 'hill', 'lamp'
];

export const HARD_WORDS = [
  'quintessential', 'juxtaposition', 'labyrinth', 'zephyr', 'equilibrium',
  'idiosyncratic', 'fluorescence', 'ubiquitous', 'phenomenon', 'surreptitious',
  'perspicacity', 'magnanimous', 'cacophony', 'effervescent', 'soliloquy',
  'ephemeral', 'serendipity', 'superfluous', 'perfunctory', 'recalcitrant',
  'obfuscate', 'quarantine', 'exacerbate', 'anachronism', 'grandiloquent',
  'vicarious', 'pulchritude', 'proclivity', 'synecdoche', 'dichotomy'
];

export const EXPERT_WORDS = [
  'heterogeneous', 'cryptography', 'synchronization', 'algorithmically',
  'microarchitecture', 'interoperability', 'polymorphism', 'counterintuitive',
  'circumlocution', 'unprecedented', 'discombobulate', 'inconsequential',
  'straightforward', 'comprehensiveness', 'extraterrestrial', 'photosynthesis',
  'neuroplasticity', 'electrostatic', 'thermodynamic', 'quintillion'
];

export const NATURAL_SENTENCES = {
  easy: [
    'The morning sun brings a warm and gentle light across the quiet garden.',
    'A soft breeze whispers through the tall green trees beside the lake.',
    'Keep your fingers rested lightly on the home row keys to type faster.',
    'Reading good books expands your mind and brings peace to your day.',
    'Practice every single day to build steady rhythm and strong muscle memory.'
  ],
  medium: [
    'Touch typing is not merely about raw speed; it is about building effortless rhythm and calm precision.',
    'Modern software systems require careful thought, disciplined architecture, and clear communication between team members.',
    'The horizon stretched infinitely beneath a blanket of twilight stars, reminding us how vast the world truly is.',
    'Consistency across daily practice sessions compounds over weeks, turning deliberate keystrokes into unconscious reflexes.',
    'A skilled typist focuses on continuous flow rather than bursting forward and pausing after mistakes.'
  ],
  hard: [
    'Designing elegant user interfaces demands rigorous elimination of extraneous complexity while elevating structural clarity and typographic hierarchy.',
    'The quick brown fox jumps over the lazy dog, capturing every single letter of the English alphabet with rhythmic cadence.',
    'Cryptographic integrity and distributed consensus protocols form the bedrock of resilient, decentralized computational networks.',
    'Cognitive ergonomics demonstrates that minimizing visual friction substantially enhances human information processing velocity and sustained focus.',
    'Deliberate practice operates at the precise frontier between current capability and challenging execution, fostering continuous neuroplastic adaptation.'
  ]
};

export const PARAGRAPHS = [
  'Typing is one of the foundational skills of the digital century. Every line of code, every persuasive essay, every urgent message, and every profound idea begins as a sequence of discrete keypresses. When your fingers move in seamless harmony with your thoughts, the computer disappears as a barrier and becomes a direct extension of your intellect. Cultivating this fluency requires patience, posture, and systematic repetition.',
  'The discipline of software engineering is fundamentally about managing complexity. As systems scale from simple scripts to distributed networks serving millions of users, clarity of expression becomes paramount. Readable code, thoughtful abstractions, and robust error handling distinguish mastercraft software from fragile prototypes. Just as a musician practices scales, a craftsman sharpens their daily tools.',
  'In the stillness of early dawn, the world awakens with subtle transitions of color and sound. Dewdrops cling to fresh blades of grass, catching the first amber rays of sunlight. The crisp morning air carries a tranquil stillness that invites deep contemplation. In these quiet moments before the noise of the day begins, our creative clarity reaches its natural peak.',
  'The evolution of modern typography mirrors humanity\'s search for beauty and efficient communication. From hand-carved stone inscriptions in ancient forums to the pixel-perfect rendering engines of contemporary displays, the arrangement of letterforms shapes how information is absorbed. Proper proportional spacing, optical kerning, and disciplined line lengths create visual harmony.'
];

export const CODE_SNIPPETS: Record<CodeLanguage, string[]> = {
  javascript: [
    'function debounce(fn, delay) {\n  let timer = null;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}',
    'const calculateMetrics = (chars, timeMs) => {\n  const minutes = timeMs / 60000;\n  const rawWpm = Math.round((chars.total / 5) / minutes);\n  const netWpm = Math.round((chars.correct / 5) / minutes);\n  return { rawWpm, netWpm };\n};',
    'const filterUnique = (array) => {\n  return Array.from(new Set(array));\n};'
  ],
  typescript: [
    'interface TypingSession {\n  id: string;\n  wpm: number;\n  accuracy: number;\n  timestamp: number;\n}\n\nexport const recordSession = (session: TypingSession): void => {\n  console.log(`Saved session ${session.id} with ${session.wpm} WPM`);\n};',
    'type Result<T, E = Error> = \n  | { success: true; data: T }\n  | { success: false; error: E };\n\nfunction parseInput(raw: string): Result<number> {\n  const val = Number(raw);\n  return isNaN(val) ? { success: false, error: new Error("NaN") } : { success: true, data: val };\n}'
  ],
  python: [
    'def fibonacci_sequence(n: int) -> list[int]:\n    if n <= 0:\n        return []\n    seq = [0, 1]\n    while len(seq) < n:\n        seq.append(seq[-1] + seq[-2])\n    return seq[:n]',
    'class PerformanceTracker:\n    def __init__(self, user_id: str):\n        self.user_id = user_id\n        self.scores = []\n\n    def add_score(self, wpm: float, accuracy: float):\n        self.scores.append({"wpm": wpm, "accuracy": accuracy})'
  ],
  html: [
    '<div class="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800">\n  <h1 class="text-xl font-bold text-white tracking-tight">KeyFlow Platform</h1>\n  <button class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold rounded-lg">\n    Start Practice\n  </button>\n</div>',
    '<main class="max-w-4xl mx-auto px-6 py-12">\n  <section class="grid grid-cols-1 md:grid-cols-3 gap-6">\n    <article class="p-6 bg-slate-900 rounded-2xl">Speed</article>\n  </section>\n</main>'
  ],
  css: [
    '.typing-caret {\n  display: inline-block;\n  width: 2px;\n  height: 1.2em;\n  background-color: #10b981;\n  animation: smooth-blink 1.2s ease-in-out infinite;\n}',
    '@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}'
  ],
  java: [
    'public class TypingEngine {\n    private int totalCharacters;\n    private int correctCharacters;\n\n    public double calculateAccuracy() {\n        if (totalCharacters == 0) return 100.0;\n        return ((double) correctCharacters / totalCharacters) * 100.0;\n    }\n}',
    'public static void main(String[] args) {\n    System.out.println("KeyFlow Performance Engine Online");\n}'
  ],
  c: [
    '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    printf("KeyFlow Speed Test Initialized\\n");\n    return 0;\n}',
    'double compute_wpm(int correct_chars, double seconds) {\n    if (seconds <= 0) return 0.0;\n    return (correct_chars / 5.0) / (seconds / 60.0);\n}'
  ],
  cpp: [
    '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> scores = {72, 85, 94, 102};\n    std::sort(scores.begin(), scores.end());\n    std::cout << "Max score: " << scores.back() << "\\n";\n    return 0;\n}'
  ],
  sql: [
    'SELECT user_id, AVG(net_wpm) AS avg_speed, MAX(net_wpm) AS top_speed\nFROM typing_sessions\nWHERE created_at >= NOW() - INTERVAL 30 DAY\nGROUP BY user_id\nHAVING COUNT(*) >= 5\nORDER BY top_speed DESC;',
    'CREATE TABLE IF NOT EXISTS typing_sessions (\n    id VARCHAR(64) PRIMARY KEY,\n    user_id VARCHAR(64) NOT NULL,\n    net_wpm INT NOT NULL,\n    accuracy DECIMAL(5, 2) NOT NULL,\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);'
  ],
  json: [
    '{\n  "appName": "KeyFlow",\n  "version": "1.0.0",\n  "settings": {\n    "theme": "dark",\n    "caret": "smooth",\n    "sound": true,\n    "defaultDuration": 60\n  }\n}'
  ]
};

export const NUMBER_SERIES = [
  '483920 92831 19402 73821 50192 84930 19284 57382 92014 38472',
  '1029 3847 5610 9283 7461 5029 1837 4650 2918 3746 5019 2837',
  '849201 394850 192847 502938 471920 384759 102938 475829 104928'
];

export const SYMBOL_SETS = [
  '!@#$ %^&* ()_+ -={ }[] |\\: ;"\' <>, .?/~ !@#$ %^&* ()_+',
  '{ [ ( ) ] } ! ? & * $ % ^ # @ ~ ` + = - _ | / \\ : ;',
  '($val = #42) => { return !status ? [1, 2, 3] : null; } & (count % 5 == 0)'
];

export const NUMBERS_AND_SYMBOLS = [
  '$49.99 + 15% = $57.49 | Tax #0482-B | (555) 019-2834',
  'Model-X99: 4,820 RPM @ 98.4°C (Limit: 120°C) [Ref: #9048-A]',
  'Account #849-20-194: Balance = $12,450.00 (Interest: +4.25%)',
  'Coord: (37.7749° N, 122.4194° W) -> Elev: +15.8m [ID: 98402]'
];

export const PUNCTUATION_DRILLS = [
  'Hello, world! Are you ready? Yes, indeed: let\'s begin, shall we?',
  '"Perfection is achieved," wrote the author, "not when there is nothing more to add, but when nothing is left to take away."',
  'Wait—did you hear that? First, check the console; second, verify the output (and don\'t forget the logs).'
];

// Helper to generate text based on Mode and Options
export function generateTestText(
  mode: TestMode,
  options?: {
    difficulty?: DifficultyLevel;
    codeLanguage?: CodeLanguage;
    customText?: string;
    weakKeys?: string[];
    wordCount?: number;
  }
): string {
  const diff = options?.difficulty || 'normal';
  const count = options?.wordCount || 50;

  switch (mode) {
    case 'normal_words': {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        words.push(COMMON_WORDS[randomIndex]);
      }
      return words.join(' ');
    }

    case 'random_words': {
      let pool = COMMON_WORDS;
      if (diff === 'easy') pool = EASY_WORDS;
      if (diff === 'hard') pool = HARD_WORDS;
      if (diff === 'expert') pool = EXPERT_WORDS;

      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        words.push(pool[randomIndex]);
      }
      return words.join(' ');
    }

    case 'sentences': {
      const sentencesList = NATURAL_SENTENCES[diff === 'expert' ? 'hard' : diff === 'hard' ? 'hard' : diff === 'easy' ? 'easy' : 'medium'];
      // Combine 3-4 random sentences
      const picked: string[] = [];
      for (let i = 0; i < 4; i++) {
        const idx = Math.floor(Math.random() * sentencesList.length);
        picked.push(sentencesList[idx]);
      }
      return picked.join(' ');
    }

    case 'paragraphs': {
      const idx = Math.floor(Math.random() * PARAGRAPHS.length);
      return PARAGRAPHS[idx];
    }

    case 'capital_letters': {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        words.push(COMMON_WORDS[randomIndex].toUpperCase());
      }
      return words.join(' ');
    }

    case 'lowercase_only': {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        words.push(COMMON_WORDS[randomIndex].toLowerCase());
      }
      return words.join(' ');
    }

    case 'mixed_case': {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        let word = COMMON_WORDS[randomIndex];
        const r = Math.random();
        if (r < 0.3) word = word.toUpperCase();
        else if (r < 0.6) word = word.charAt(0).toUpperCase() + word.slice(1);
        words.push(word);
      }
      return words.join(' ');
    }

    case 'numbers': {
      const idx = Math.floor(Math.random() * NUMBER_SERIES.length);
      return NUMBER_SERIES[idx];
    }

    case 'symbols': {
      const idx = Math.floor(Math.random() * SYMBOL_SETS.length);
      return SYMBOL_SETS[idx];
    }

    case 'numbers_symbols': {
      const idx = Math.floor(Math.random() * NUMBERS_AND_SYMBOLS.length);
      return NUMBERS_AND_SYMBOLS[idx];
    }

    case 'punctuation': {
      const idx = Math.floor(Math.random() * PUNCTUATION_DRILLS.length);
      return PUNCTUATION_DRILLS[idx];
    }

    case 'code': {
      const lang = options?.codeLanguage || 'typescript';
      const snippets = CODE_SNIPPETS[lang] || CODE_SNIPPETS.typescript;
      const idx = Math.floor(Math.random() * snippets.length);
      return snippets[idx];
    }

    case 'custom_text': {
      if (options?.customText && options.customText.trim().length > 0) {
        return options.customText.trim();
      }
      return 'Paste your custom text in settings or practice view to train on personalized articles and code.';
    }

    case 'weak_keys': {
      const targetKeys = (options?.weakKeys && options.weakKeys.length > 0) ? options.weakKeys : ['q', 'p', 'z', 'x', ';'];
      return generateWeakKeyExercise(targetKeys);
    }

    case 'accuracy_mode': {
      return 'Precision over velocity. Every single keystroke must be deliberate, measured, and perfectly accurate to maintain your streak without unnecessary backspacing.';
    }

    case 'speed_mode': {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * COMMON_WORDS.length);
        words.push(COMMON_WORDS[randomIndex]);
      }
      return words.join(' ');
    }

    case 'zen_mode': {
      return 'Focus entirely on the rhythmic cadence of your thoughts. There is no urgency, no timer, and no visual clutter. Just pure fluid flow between mind and keyboard.';
    }

    case 'daily_challenge': {
      const today = new Date().toISOString().slice(0, 10);
      const challenge = getDailyChallengeForDate(today);
      return challenge.text;
    }

    default:
      return COMMON_WORDS.slice(0, count).join(' ');
  }
}

// Generate targeted drill words for weak keys
export function generateWeakKeyExercise(weakKeys: string[]): string {
  const allWordPool = [...COMMON_WORDS, ...EASY_WORDS, ...HARD_WORDS, ...EXPERT_WORDS];
  const matchedWords: string[] = [];
  const lowerKeys = weakKeys.map(k => k.toLowerCase());

  for (const word of allWordPool) {
    const wordLower = word.toLowerCase();
    if (lowerKeys.some(k => wordLower.includes(k))) {
      matchedWords.push(word);
    }
  }

  // If we found matched words, pick 20-30 of them, or repeat
  if (matchedWords.length > 0) {
    const selected: string[] = [];
    for (let i = 0; i < 25; i++) {
      const idx = Math.floor(Math.random() * matchedWords.length);
      selected.push(matchedWords[idx]);
    }
    return selected.join(' ');
  }

  // Fallback synthetic drill
  const synthetic: string[] = [];
  for (let i = 0; i < 20; i++) {
    const k = lowerKeys[i % lowerKeys.length];
    synthetic.push(`${k}a${k} ${k}e${k} ${k}i${k} ${k}o${k} ${k}u${k}`);
  }
  return synthetic.join(' ');
}

// Deterministic daily challenge based on date
export function getDailyChallengeForDate(dateStr: string): DailyChallengeInfo {
  const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const challenges = [
    {
      title: 'Precision Flow Challenge',
      description: 'Achieve 98%+ accuracy across complex prose within 3 minutes.',
      text: 'Mastery in touch typing is not an accident of speed but the direct consequence of disciplined accuracy and relaxed muscle posture.',
      targetWpm: 65,
      targetAccuracy: 98,
      durationSeconds: 180,
    },
    {
      title: 'Rhythm Sprint Challenge',
      description: 'Push your pace with common English vocabulary while maintaining continuous flow.',
      text: 'The quick brown fox jumps over the lazy dog while swift fingers glide effortlessly across the keyboard with perfect composure.',
      targetWpm: 75,
      targetAccuracy: 96,
      durationSeconds: 180,
    },
    {
      title: 'Code & Syntax Trial',
      description: 'Type professional TypeScript syntax accurately without hesitation.',
      text: 'const calculateVelocity = (keys: number[], timeSeconds: number): number => Math.round((keys.length / 5) / (timeSeconds / 60));',
      targetWpm: 60,
      targetAccuracy: 97,
      durationSeconds: 180,
    },
    {
      title: 'Numbers & Symbols Gauntlet',
      description: 'Conquer tricky punctuation, numbers, and arithmetic symbols effortlessly.',
      text: 'Total invoice: $1,495.50 + 8.25% tax = $1,618.88 [Ref: #TX-9042] -> Approved by Admin on 2026-08-20!',
      targetWpm: 55,
      targetAccuracy: 96,
      durationSeconds: 180,
    }
  ];

  const selected = challenges[hash % challenges.length];

  return {
    date: dateStr,
    title: selected.title,
    description: selected.description,
    text: selected.text,
    targetWpm: selected.targetWpm,
    targetAccuracy: selected.targetAccuracy,
    durationSeconds: selected.durationSeconds,
    mode: 'daily_challenge',
    completed: false,
  };
}
