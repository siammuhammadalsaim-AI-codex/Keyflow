import React, { useEffect, useRef } from 'react';
import { CaretStyle, UserSettings } from '../../types';

interface TypingTextDisplayProps {
  targetText: string;
  userInput: string;
  isFocused: boolean;
  onFocus: () => void;
  settings: UserSettings;
  caretStyle: CaretStyle;
  testActive: boolean;
  onHiddenInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TypingTextDisplay: React.FC<TypingTextDisplayProps> = ({
  targetText,
  userInput,
  isFocused,
  onFocus,
  settings,
  caretStyle,
  testActive,
  onHiddenInputChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to keep active character in view
  useEffect(() => {
    if (settings.autoScroll && activeCharRef.current && containerRef.current) {
      const container = containerRef.current;
      const charEl = activeCharRef.current;

      const containerRect = container.getBoundingClientRect();
      const charRect = charEl.getBoundingClientRect();

      // If the character moves below the middle of the container, scroll down smoothly
      const relativeTop = charRect.top - containerRect.top;
      if (relativeTop > containerRect.height * 0.55 || relativeTop < containerRect.height * 0.15) {
        container.scrollTo({
          top: container.scrollTop + (relativeTop - containerRect.height * 0.35),
          behavior: settings.reducedMotion ? 'auto' : 'smooth',
        });
      }
    }
  }, [userInput.length, settings.autoScroll, settings.reducedMotion]);

  // Keep hidden mobile input in sync and focused
  const handleContainerClick = () => {
    onFocus();
    if (hiddenInputRef.current) {
      hiddenInputRef.current.focus();
    }
  };

  const currentIndex = userInput.length;

  // Text size classes
  const textSizeMap = {
    sm: 'text-base sm:text-lg leading-relaxed',
    md: 'text-lg sm:text-xl leading-relaxed',
    lg: 'text-xl sm:text-2xl leading-relaxed',
    xl: 'text-2xl sm:text-3xl leading-relaxed',
    '2xl': 'text-3xl sm:text-4xl leading-loose',
  };

  const textClasses = textSizeMap[settings.typingTextSize || 'lg'];

  // Caret appearance helper
  const getCaretClass = () => {
    if (!isFocused) return 'opacity-0';
    switch (caretStyle) {
      case 'block':
        return 'bg-emerald-400/50 w-2.5 sm:w-3.5 h-[1.15em] -ml-0.5 rounded-xs animate-pulse';
      case 'underline':
        return 'border-b-2 border-emerald-400 w-2.5 sm:w-3.5 h-[1.2em] -ml-0.5 animate-caret-blink';
      case 'glow':
        return 'bg-emerald-400 w-1 sm:w-1.5 h-[1.2em] shadow-[0_0_8px_#10b981] animate-smooth-blink rounded-full';
      case 'line':
        return 'bg-emerald-400 w-0.5 sm:w-1 h-[1.2em] animate-caret-blink rounded-full';
      case 'smooth':
      default:
        return 'bg-emerald-400 w-0.5 sm:w-1 h-[1.2em] animate-smooth-blink rounded-full transition-all duration-75';
    }
  };

  return (
    <div
      id="typing-text-container"
      ref={containerRef}
      onClick={handleContainerClick}
      className={`relative w-full min-h-[180px] max-h-[320px] overflow-y-auto overflow-x-hidden p-6 sm:p-8 rounded-2xl border transition-all duration-200 cursor-text select-none ${
        isFocused
          ? 'bg-slate-900/90 border-slate-700/80 shadow-lg shadow-black/20 ring-1 ring-emerald-500/20'
          : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
      }`}
    >
      {/* Hidden input for mobile keyboard support and accessibility */}
      <input
        ref={hiddenInputRef}
        type="text"
        value={userInput}
        onChange={onHiddenInputChange}
        className="sr-only"
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
        tabIndex={0}
      />

      {/* Focus hint when not active */}
      {!isFocused && !testActive && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs rounded-2xl pointer-events-none">
          <div className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-sm font-medium text-slate-300 shadow-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Click or press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-400 font-mono text-xs border border-slate-700">Tab</kbd> / any key to start</span>
          </div>
        </div>
      )}

      {/* The Character Stream */}
      <div className={`font-mono ${textClasses} tracking-normal break-words whitespace-pre-wrap`}>
        {targetText.split('').map((char, index) => {
          const isTyped = index < currentIndex;
          const isCurrent = index === currentIndex;
          const userChar = isTyped ? userInput[index] : null;
          const isCorrect = isTyped && userChar === char;
          const isIncorrect = isTyped && !isCorrect;

          let charClass = 'text-slate-400 transition-colors';
          if (isCorrect) {
            charClass = 'text-emerald-400 font-semibold';
          } else if (isIncorrect) {
            charClass = 'text-rose-400 bg-rose-500/20 rounded-xs border-b border-rose-500/60';
          }

          return (
            <span
              key={index}
              ref={isCurrent ? activeCharRef : null}
              className={`relative inline-block ${charClass}`}
            >
              {/* Caret before current active character */}
              {isCurrent && (
                <span
                  className={`absolute left-0 top-[0.1em] z-20 pointer-events-none ${getCaretClass()}`}
                />
              )}

              {/* Render space or newline visible representation if mistyped */}
              {char === ' ' ? (
                isIncorrect ? (
                  <span className="opacity-80 underline decoration-rose-500">_</span>
                ) : (
                  ' '
                )
              ) : char === '\n' ? (
                <span>
                  ↵<br />
                </span>
              ) : (
                char
              )}
            </span>
          );
        })}

        {/* Caret if user reached the end of text */}
        {currentIndex >= targetText.length && (
          <span
            ref={activeCharRef}
            className={`inline-block align-middle ${getCaretClass()}`}
          />
        )}
      </div>
    </div>
  );
};
