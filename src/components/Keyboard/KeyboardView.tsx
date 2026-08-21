import React, { useState, useEffect } from 'react';
import { VirtualKeyboard } from '../VirtualKeyboard/VirtualKeyboard';
import { storageService } from '../../services/storage';
import { soundManager } from '../../services/audio';
import {
  Keyboard as KeyboardIcon,
  Hand,
  Layers,
  Sparkles,
  Info,
  CheckCircle,
} from 'lucide-react';
import { FINGER_NAMES, FINGER_COLORS, Finger } from '../../utils/keyboardLayout';

export const KeyboardView: React.FC = () => {
  const [keyAccuracyMap, setKeyAccuracyMap] = useState<Record<string, number>>({});
  const [testInput, setTestInput] = useState('');
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [showGuidance, setShowGuidance] = useState(true);

  useEffect(() => {
    const loadAccuracy = async () => {
      const weakList = await storageService.getWeakKeysAnalysis();
      const map: Record<string, number> = {};
      weakList.forEach((item) => {
        map[item.char.toLowerCase()] = item.accuracy;
      });
      setKeyAccuracyMap(map);
    };
    loadAccuracy();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setActiveKey(e.code);
    soundManager.playKey(e.key);
    setTimeout(() => setActiveKey(null), 150);
  };

  const fingerList: Finger[] = [
    'left-pinky',
    'left-ring',
    'left-middle',
    'left-index',
    'thumb',
    'right-index',
    'right-middle',
    'right-ring',
    'right-pinky',
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <KeyboardIcon className="w-5 h-5 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white tracking-tight">Interactive Keyboard & Touch Typing Guide</h2>
        </div>
        <p className="text-sm text-slate-400">
          Master anatomical finger placement and analyze individual key response heatmaps.
        </p>
      </div>

      {/* Main Virtual Keyboard Component */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-md">
        <VirtualKeyboard
          currentChar={testInput.slice(-1) || 'f'}
          activePressedKey={activeKey}
          showFingerGuidance={showGuidance}
          onToggleFingerGuidance={() => setShowGuidance(!showGuidance)}
          keyAccuracyMap={keyAccuracyMap}
        />

        {/* Live Interactive Test Pad */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3">
          <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
            Live Keyboard Test Box:
          </span>
          <input
            type="text"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type anything here to test physical vs virtual key responses..."
            className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          {testInput && (
            <button
              onClick={() => setTestInput('')}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl whitespace-nowrap"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Finger Assignment Reference Guide */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <Hand className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white">Touch Typing Finger Assignments</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {fingerList.map((finger) => {
            const theme = FINGER_COLORS[finger];
            const fingerName = FINGER_NAMES[finger];

            const keyAssignments: Record<Finger, string> = {
              'left-pinky': '` ~ 1 ! Q A Z Tab Caps Shift Ctrl',
              'left-ring': '2 @ W S X',
              'left-middle': '3 # E D C',
              'left-index': '4 $ 5 % R T F G V B',
              'thumb': 'Spacebar (Left / Right Thumb)',
              'right-index': '6 ^ 7 & Y U H J N M',
              'right-middle': '8 * I K , <',
              'right-ring': '9 ( O L . >',
              'right-pinky': '0 ) - _ = + P [ ] { } ; : \' " / ? Enter Backspace Shift',
            };

            return (
              <div
                key={finger}
                className={`p-3.5 rounded-2xl border ${theme.darkBg} ${theme.border} flex flex-col justify-between`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${theme.bg} ${theme.border} border`} />
                  <span className={`text-xs font-bold ${theme.text}`}>{fingerName}</span>
                </div>
                <span className="font-mono text-xs text-slate-300 tracking-wide">
                  {keyAssignments[finger]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
