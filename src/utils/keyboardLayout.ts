export type Finger =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface KeyDefinition {
  id: string;
  char: string;
  shiftChar?: string;
  code: string;
  finger: Finger;
  width?: string; // 'w-10' | 'w-14' | 'w-16' | 'w-20' | 'w-24' | 'flex-1'
  isSpecial?: boolean;
}

export const FINGER_NAMES: Record<Finger, string> = {
  'left-pinky': 'Left Pinky',
  'left-ring': 'Left Ring',
  'left-middle': 'Left Middle',
  'left-index': 'Left Index',
  'thumb': 'Thumb (Space)',
  'right-index': 'Right Index',
  'right-middle': 'Right Middle',
  'right-ring': 'Right Ring',
  'right-pinky': 'Right Pinky',
};

export const FINGER_COLORS: Record<Finger, { bg: string; text: string; border: string; darkBg: string }> = {
  'left-pinky': {
    bg: 'bg-rose-500/15',
    text: 'text-rose-400',
    border: 'border-rose-500/30',
    darkBg: 'bg-rose-950/40',
  },
  'left-ring': {
    bg: 'bg-amber-500/15',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
    darkBg: 'bg-amber-950/40',
  },
  'left-middle': {
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    darkBg: 'bg-emerald-950/40',
  },
  'left-index': {
    bg: 'bg-sky-500/15',
    text: 'text-sky-400',
    border: 'border-sky-500/30',
    darkBg: 'bg-sky-950/40',
  },
  'thumb': {
    bg: 'bg-indigo-500/15',
    text: 'text-indigo-400',
    border: 'border-indigo-500/30',
    darkBg: 'bg-indigo-950/40',
  },
  'right-index': {
    bg: 'bg-cyan-500/15',
    text: 'text-cyan-400',
    border: 'border-cyan-500/30',
    darkBg: 'bg-cyan-950/40',
  },
  'right-middle': {
    bg: 'bg-teal-500/15',
    text: 'text-teal-400',
    border: 'border-teal-500/30',
    darkBg: 'bg-teal-950/40',
  },
  'right-ring': {
    bg: 'bg-amber-500/15',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
    darkBg: 'bg-amber-950/40',
  },
  'right-pinky': {
    bg: 'bg-purple-500/15',
    text: 'text-purple-400',
    border: 'border-purple-500/30',
    darkBg: 'bg-purple-950/40',
  },
};

export const KEYBOARD_ROWS: KeyDefinition[][] = [
  // Row 1: Number row
  [
    { id: 'Backquote', char: '`', shiftChar: '~', code: 'Backquote', finger: 'left-pinky' },
    { id: 'Digit1', char: '1', shiftChar: '!', code: 'Digit1', finger: 'left-pinky' },
    { id: 'Digit2', char: '2', shiftChar: '@', code: 'Digit2', finger: 'left-ring' },
    { id: 'Digit3', char: '3', shiftChar: '#', code: 'Digit3', finger: 'left-middle' },
    { id: 'Digit4', char: '4', shiftChar: '$', code: 'Digit4', finger: 'left-index' },
    { id: 'Digit5', char: '5', shiftChar: '%', code: 'Digit5', finger: 'left-index' },
    { id: 'Digit6', char: '6', shiftChar: '^', code: 'Digit6', finger: 'right-index' },
    { id: 'Digit7', char: '7', shiftChar: '&', code: 'Digit7', finger: 'right-index' },
    { id: 'Digit8', char: '8', shiftChar: '*', code: 'Digit8', finger: 'right-middle' },
    { id: 'Digit9', char: '9', shiftChar: '(', code: 'Digit9', finger: 'right-ring' },
    { id: 'Digit0', char: '0', shiftChar: ')', code: 'Digit0', finger: 'right-pinky' },
    { id: 'Minus', char: '-', shiftChar: '_', code: 'Minus', finger: 'right-pinky' },
    { id: 'Equal', char: '=', shiftChar: '+', code: 'Equal', finger: 'right-pinky' },
    { id: 'Backspace', char: 'Backspace', code: 'Backspace', finger: 'right-pinky', width: 'w-16 sm:w-20', isSpecial: true },
  ],
  // Row 2: Top row
  [
    { id: 'Tab', char: 'Tab', code: 'Tab', finger: 'left-pinky', width: 'w-12 sm:w-16', isSpecial: true },
    { id: 'KeyQ', char: 'q', shiftChar: 'Q', code: 'KeyQ', finger: 'left-pinky' },
    { id: 'KeyW', char: 'w', shiftChar: 'W', code: 'KeyW', finger: 'left-ring' },
    { id: 'KeyE', char: 'e', shiftChar: 'E', code: 'KeyE', finger: 'left-middle' },
    { id: 'KeyR', char: 'r', shiftChar: 'R', code: 'KeyR', finger: 'left-index' },
    { id: 'KeyT', char: 't', shiftChar: 'T', code: 'KeyT', finger: 'left-index' },
    { id: 'KeyY', char: 'y', shiftChar: 'Y', code: 'KeyY', finger: 'right-index' },
    { id: 'KeyU', char: 'u', shiftChar: 'U', code: 'KeyU', finger: 'right-index' },
    { id: 'KeyI', char: 'i', shiftChar: 'I', code: 'KeyI', finger: 'right-middle' },
    { id: 'KeyO', char: 'o', shiftChar: 'O', code: 'KeyO', finger: 'right-ring' },
    { id: 'KeyP', char: 'p', shiftChar: 'P', code: 'KeyP', finger: 'right-pinky' },
    { id: 'BracketLeft', char: '[', shiftChar: '{', code: 'BracketLeft', finger: 'right-pinky' },
    { id: 'BracketRight', char: ']', shiftChar: '}', code: 'BracketRight', finger: 'right-pinky' },
    { id: 'Backslash', char: '\\', shiftChar: '|', code: 'Backslash', finger: 'right-pinky', width: 'w-10 sm:w-14' },
  ],
  // Row 3: Home row
  [
    { id: 'CapsLock', char: 'Caps', code: 'CapsLock', finger: 'left-pinky', width: 'w-14 sm:w-18', isSpecial: true },
    { id: 'KeyA', char: 'a', shiftChar: 'A', code: 'KeyA', finger: 'left-pinky' },
    { id: 'KeyS', char: 's', shiftChar: 'S', code: 'KeyS', finger: 'left-ring' },
    { id: 'KeyD', char: 'd', shiftChar: 'D', code: 'KeyD', finger: 'left-middle' },
    { id: 'KeyF', char: 'f', shiftChar: 'F', code: 'KeyF', finger: 'left-index' },
    { id: 'KeyG', char: 'g', shiftChar: 'G', code: 'KeyG', finger: 'left-index' },
    { id: 'KeyH', char: 'h', shiftChar: 'H', code: 'KeyH', finger: 'right-index' },
    { id: 'KeyJ', char: 'j', shiftChar: 'J', code: 'KeyJ', finger: 'right-index' },
    { id: 'KeyK', char: 'k', shiftChar: 'K', code: 'KeyK', finger: 'right-middle' },
    { id: 'KeyL', char: 'l', shiftChar: 'L', code: 'KeyL', finger: 'right-ring' },
    { id: 'Semicolon', char: ';', shiftChar: ':', code: 'Semicolon', finger: 'right-pinky' },
    { id: 'Quote', char: '\'', shiftChar: '"', code: 'Quote', finger: 'right-pinky' },
    { id: 'Enter', char: 'Enter', code: 'Enter', finger: 'right-pinky', width: 'w-16 sm:w-22', isSpecial: true },
  ],
  // Row 4: Bottom row
  [
    { id: 'ShiftLeft', char: 'Shift', code: 'ShiftLeft', finger: 'left-pinky', width: 'w-16 sm:w-22', isSpecial: true },
    { id: 'KeyZ', char: 'z', shiftChar: 'Z', code: 'KeyZ', finger: 'left-pinky' },
    { id: 'KeyX', char: 'x', shiftChar: 'X', code: 'KeyX', finger: 'left-ring' },
    { id: 'KeyC', char: 'c', shiftChar: 'C', code: 'KeyC', finger: 'left-middle' },
    { id: 'KeyV', char: 'v', shiftChar: 'V', code: 'KeyV', finger: 'left-index' },
    { id: 'KeyB', char: 'b', shiftChar: 'B', code: 'KeyB', finger: 'left-index' },
    { id: 'KeyN', char: 'n', shiftChar: 'N', code: 'KeyN', finger: 'right-index' },
    { id: 'KeyM', char: 'm', shiftChar: 'M', code: 'KeyM', finger: 'right-middle' },
    { id: 'Comma', char: ',', shiftChar: '<', code: 'Comma', finger: 'right-middle' },
    { id: 'Period', char: '.', shiftChar: '>', code: 'Period', finger: 'right-ring' },
    { id: 'Slash', char: '/', shiftChar: '?', code: 'Slash', finger: 'right-pinky' },
    { id: 'ShiftRight', char: 'Shift', code: 'ShiftRight', finger: 'right-pinky', width: 'w-16 sm:w-22', isSpecial: true },
  ],
  // Row 5: Space row
  [
    { id: 'ControlLeft', char: 'Ctrl', code: 'ControlLeft', finger: 'left-pinky', width: 'w-12 sm:w-14', isSpecial: true },
    { id: 'AltLeft', char: 'Alt', code: 'AltLeft', finger: 'thumb', width: 'w-10 sm:w-12', isSpecial: true },
    { id: 'Space', char: 'Space', code: 'Space', finger: 'thumb', width: 'flex-1 max-w-sm sm:max-w-md' },
    { id: 'AltRight', char: 'Alt', code: 'AltRight', finger: 'thumb', width: 'w-10 sm:w-12', isSpecial: true },
    { id: 'ControlRight', char: 'Ctrl', code: 'ControlRight', finger: 'right-pinky', width: 'w-12 sm:w-14', isSpecial: true },
  ],
];

// Helper to find which key corresponds to a given character
export function findKeyForChar(char: string): { key: KeyDefinition; requiresShift: boolean } | null {
  if (!char) return null;
  
  if (char === ' ' || char === '\n') {
    return {
      key: { id: 'Space', char: 'Space', code: 'Space', finger: 'thumb', width: 'flex-1' },
      requiresShift: false,
    };
  }

  for (const row of KEYBOARD_ROWS) {
    for (const k of row) {
      if (k.char.toLowerCase() === char.toLowerCase()) {
        const isUpper = char !== char.toLowerCase() && char === char.toUpperCase();
        return {
          key: k,
          requiresShift: isUpper,
        };
      }
      if (k.shiftChar === char) {
        return {
          key: k,
          requiresShift: true,
        };
      }
    }
  }

  return null;
}
