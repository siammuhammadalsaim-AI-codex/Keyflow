import React, { useState } from 'react';
import {
  KEYBOARD_ROWS,
  KeyDefinition,
  findKeyForChar,
  FINGER_COLORS,
  FINGER_NAMES,
  Finger,
} from '../../utils/keyboardLayout';
import { Eye, EyeOff, Hand, Layers, Sparkles } from 'lucide-react';

interface VirtualKeyboardProps {
  currentChar?: string;
  activePressedKey?: string | null;
  errorKey?: string | null;
  showFingerGuidance?: boolean;
  onToggleFingerGuidance?: () => void;
  keyAccuracyMap?: Record<string, number>; // optional heatmap char -> accuracy %
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  currentChar,
  activePressedKey,
  errorKey,
  showFingerGuidance = true,
  onToggleFingerGuidance,
  keyAccuracyMap,
}) => {
  const [heatmapMode, setHeatmapMode] = useState(false);

  // Find which key is required for current character
  const targetKeyInfo = currentChar ? findKeyForChar(currentChar) : null;
  const targetKeyId = targetKeyInfo?.key.id;
  const requiresShift = targetKeyInfo?.requiresShift ?? false;
  const targetFinger = targetKeyInfo?.key.finger;

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800/80 rounded-2xl p-3 sm:p-5 backdrop-blur-sm shadow-inner transition-all">
      {/* Keyboard Header Controls */}
      <div className="flex items-center justify-between gap-3 mb-3 text-xs">
        {/* Active Finger Placement Hint */}
        <div className="flex items-center gap-2">
          {targetFinger ? (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-medium text-slate-400">Finger:</span>
              <span className="font-semibold text-emerald-400">
                {FINGER_NAMES[targetFinger]}
              </span>
              {requiresShift && (
                <span className="px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 text-[10px] font-mono border border-sky-500/30">
                  Hold Shift
                </span>
              )}
            </div>
          ) : (
            <span className="text-slate-400 font-medium">Virtual Keyboard Trainer</span>
          )}
        </div>

        {/* Action toggles */}
        <div className="flex items-center gap-2">
          {keyAccuracyMap && Object.keys(keyAccuracyMap).length > 0 && (
            <button
              onClick={() => setHeatmapMode(!heatmapMode)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                heatmapMode
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Accuracy Heatmap</span>
            </button>
          )}

          {onToggleFingerGuidance && (
            <button
              onClick={onToggleFingerGuidance}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                showFingerGuidance
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Hand className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Finger Colors</span>
            </button>
          )}
        </div>
      </div>

      {/* The Keyboard Matrix */}
      <div className="flex flex-col gap-1.5 sm:gap-2 max-w-4xl mx-auto select-none">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-1 sm:gap-1.5 w-full">
            {row.map((k) => {
              const isTarget = k.id === targetKeyId;
              const isShiftNeeded =
                requiresShift && (k.id === 'ShiftLeft' || k.id === 'ShiftRight');
              const isPressed = activePressedKey === k.code || activePressedKey === k.id;
              const isError = errorKey === k.code || errorKey === k.id || (errorKey === k.char);

              // Heatmap accuracy calculation if enabled
              const keyCharLower = k.char.toLowerCase();
              const accuracy = keyAccuracyMap ? keyAccuracyMap[keyCharLower] : undefined;

              // Finger styling
              const fingerTheme = FINGER_COLORS[k.finger];

              // Base width
              const widthClass = k.width || 'w-8 sm:w-12';

              let keyStyle = 'bg-slate-950/90 text-slate-300 border-slate-800/90 shadow-sm';

              if (isPressed) {
                keyStyle = 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 scale-[0.96] shadow-inner';
              } else if (isError) {
                keyStyle = 'bg-rose-500/30 text-rose-300 border-rose-500 animate-pulse';
              } else if (isTarget || isShiftNeeded) {
                keyStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500 font-bold ring-2 ring-emerald-500/30 shadow-md shadow-emerald-500/10';
              } else if (heatmapMode && accuracy !== undefined) {
                if (accuracy >= 95) {
                  keyStyle = 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40';
                } else if (accuracy >= 85) {
                  keyStyle = 'bg-sky-950/60 text-sky-300 border-sky-500/40';
                } else if (accuracy >= 70) {
                  keyStyle = 'bg-amber-950/60 text-amber-300 border-amber-500/40';
                } else {
                  keyStyle = 'bg-rose-950/60 text-rose-300 border-rose-500/50';
                }
              } else if (showFingerGuidance && !k.isSpecial) {
                keyStyle = `${fingerTheme.darkBg} ${fingerTheme.text} ${fingerTheme.border}`;
              }

              return (
                <div
                  key={k.id}
                  className={`relative flex flex-col items-center justify-center h-9 sm:h-12 ${widthClass} rounded-lg sm:rounded-xl border font-mono text-[11px] sm:text-xs transition-all duration-75 ${keyStyle}`}
                >
                  {/* Shift label if present */}
                  {k.shiftChar && (
                    <span className="text-[9px] sm:text-[10px] opacity-60 leading-none">
                      {k.shiftChar}
                    </span>
                  )}

                  {/* Main Key Char */}
                  <span className="font-semibold leading-tight">{k.char}</span>

                  {/* Heatmap accuracy badge */}
                  {heatmapMode && accuracy !== undefined && (
                    <span className="text-[8px] sm:text-[9px] font-sans opacity-80 mt-0.5">
                      {accuracy}%
                    </span>
                  )}

                  {/* Tactile home-row ridges for F and J */}
                  {(k.id === 'KeyF' || k.id === 'KeyJ') && (
                    <div className="absolute bottom-1 w-2.5 sm:w-3.5 h-0.5 bg-slate-400/80 rounded-full" />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
