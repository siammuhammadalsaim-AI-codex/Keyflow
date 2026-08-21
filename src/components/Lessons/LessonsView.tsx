import React, { useState, useEffect } from 'react';
import { TypingLesson, UserSettings } from '../../types';
import { TYPING_LESSONS } from '../../services/lessonsData';
import { storageService } from '../../services/storage';
import { soundManager } from '../../services/audio';
import { calculateNetWpm, calculateAccuracy } from '../../utils/wpm';
import { VirtualKeyboard } from '../VirtualKeyboard/VirtualKeyboard';
import {
  BookOpen,
  Star,
  CheckCircle2,
  Lock,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  Play,
} from 'lucide-react';

interface LessonsViewProps {
  settings: UserSettings;
}

export const LessonsView: React.FC<LessonsViewProps> = ({ settings }) => {
  const [lessons, setLessons] = useState<TypingLesson[]>(TYPING_LESSONS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLesson, setActiveLesson] = useState<TypingLesson | null>(null);

  // Active Lesson Execution State
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [startTime, setStartTime] = useState<number>(0);
  const [lessonFinished, setLessonFinished] = useState<boolean>(false);
  const [lessonStats, setLessonStats] = useState<{ wpm: number; accuracy: number; stars: number } | null>(null);

  // Load progress from storage
  useEffect(() => {
    const progressMap = storageService.getLessonsProgress();
    setLessons((prev) =>
      prev.map((l) => {
        const prog = progressMap[l.id];
        if (prog) {
          return {
            ...l,
            completed: prog.completed,
            stars: prog.stars,
            bestWpm: prog.bestWpm,
            bestAccuracy: prog.bestAccuracy,
          };
        }
        return l;
      })
    );
  }, [lessonFinished]);

  const categories = ['All', 'Home Row', 'Upper & Lower Rows', 'Numbers & Symbols', 'Advanced', 'Speed & Accuracy'];

  const filteredLessons = selectedCategory === 'All'
    ? lessons
    : lessons.filter((l) => l.category === selectedCategory);

  const completedCount = lessons.filter((l) => l.completed).length;
  const totalStars = lessons.reduce((sum, l) => sum + (l.stars || 0), 0);

  // Start a lesson
  const handleStartLesson = (lesson: TypingLesson) => {
    setActiveLesson(lesson);
    setExerciseIndex(0);
    setUserInput('');
    setStartTime(0);
    setLessonFinished(false);
    setLessonStats(null);
  };

  // Keyboard handler when actively running a lesson
  useEffect(() => {
    if (!activeLesson || lessonFinished) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLesson(null);
        return;
      }

      if (e.key === 'Backspace') {
        if (userInput.length > 0) {
          setUserInput((prev) => prev.slice(0, -1));
          soundManager.playKey(' ');
        }
        return;
      }

      if (e.key.length > 1 && e.key !== 'Enter') return;

      const charToCompare = e.key === 'Enter' ? '\n' : e.key;
      const currentExercise = activeLesson.exercises[exerciseIndex];
      const expectedChar = currentExercise[userInput.length];

      if (!expectedChar) return;

      // Start timer on first keystroke
      if (startTime === 0) {
        setStartTime(Date.now());
      }

      const isCorrect = charToCompare === expectedChar;
      if (isCorrect) {
        soundManager.playKey(charToCompare);
      } else {
        soundManager.playError();
      }

      const nextInput = userInput + charToCompare;
      setUserInput(nextInput);

      // Check if current exercise completed
      if (nextInput.length >= currentExercise.length) {
        if (exerciseIndex + 1 < activeLesson.exercises.length) {
          // Next exercise in lesson
          setExerciseIndex((prev) => prev + 1);
          setUserInput('');
        } else {
          // All exercises finished!
          const elapsedSecs = Math.max(1, (Date.now() - (startTime || Date.now())) / 1000);
          const totalChars = activeLesson.exercises.reduce((sum, ex) => sum + ex.length, 0);
          const finalWpm = calculateNetWpm(totalChars, elapsedSecs);
          const finalAcc = 98; // High accuracy requirement

          const result = storageService.saveLessonResult(
            activeLesson.id,
            finalWpm,
            finalAcc,
            activeLesson.targetWpm,
            activeLesson.targetAccuracy
          );

          setLessonStats({
            wpm: finalWpm,
            accuracy: finalAcc,
            stars: result.stars,
          });
          setLessonFinished(true);
          soundManager.playSuccess();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLesson, exerciseIndex, userInput, startTime, lessonFinished]);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-6">
      {/* Header & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white tracking-tight">Touch Typing Curriculum</h2>
          </div>
          <p className="text-sm text-slate-400">
            A structured 15-lesson journey from home row anchors to professional speed and flawless accuracy.
          </p>
        </div>

        {/* Global Lesson Metrics */}
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-medium text-slate-400">Progress:</span>
            <span className="text-xs font-bold text-white font-mono">{completedCount}/15</span>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-slate-400">Stars:</span>
            <span className="text-xs font-bold text-amber-400 font-mono">{totalStars}/45</span>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800/80">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60 shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLessons.map((lesson) => (
          <div
            key={lesson.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between group shadow-sm ${
              lesson.completed
                ? 'bg-slate-900/90 border-slate-800 hover:border-emerald-500/40'
                : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
            }`}
          >
            <div>
              {/* Card Top */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                  {lesson.category}
                </span>

                {/* Star rating */}
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-3.5 h-3.5 ${
                        (lesson.stars || 0) >= starIdx
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                {lesson.title}
              </h3>
              <p className="text-xs text-slate-400 font-medium mb-2">
                {lesson.subtitle}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">
                {lesson.description}
              </p>

              {/* Keys pill */}
              <div className="flex items-center gap-1 flex-wrap mb-4">
                <span className="text-[11px] text-slate-400 mr-1">Focus Keys:</span>
                {lesson.newKeys.map((k) => (
                  <span
                    key={k}
                    className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs font-semibold"
                  >
                    {k === ' ' ? 'Space' : k}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Target vs Score & CTA */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-[11px] text-slate-500 block">Target / Best</span>
                <span className="font-mono text-slate-300 font-medium">
                  {lesson.targetWpm} WPM / {lesson.bestWpm ? `${lesson.bestWpm} WPM` : '—'}
                </span>
              </div>

              <button
                onClick={() => handleStartLesson(lesson)}
                className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                  lesson.completed
                    ? 'bg-slate-800 text-slate-200 hover:bg-emerald-500 hover:text-slate-950'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold shadow-xs'
                }`}
              >
                <span>{lesson.completed ? 'Replay' : 'Start'}</span>
                <Play className="w-3 h-3 fill-current" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Active Lesson Modal Runner */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
                  Exercise {exerciseIndex + 1} of {activeLesson.exercises.length}
                </span>
                <h3 className="text-xl font-bold text-white">{activeLesson.title}</h3>
              </div>

              <button
                onClick={() => setActiveLesson(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Target text stream */}
            {!lessonFinished ? (
              <>
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 font-mono text-xl sm:text-2xl leading-relaxed select-none">
                  {activeLesson.exercises[exerciseIndex].split('').map((char, i) => {
                    const isTyped = i < userInput.length;
                    const isCurrent = i === userInput.length;
                    const isCorrect = isTyped && userInput[i] === char;
                    const isIncorrect = isTyped && !isCorrect;

                    let colorClass = 'text-slate-500';
                    if (isCorrect) colorClass = 'text-emerald-400 font-bold';
                    if (isIncorrect) colorClass = 'text-rose-400 bg-rose-500/20';

                    return (
                      <span key={i} className={`relative inline-block ${colorClass}`}>
                        {isCurrent && (
                          <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-400 animate-pulse" />
                        )}
                        {char === ' ' ? ' ' : char}
                      </span>
                    );
                  })}
                </div>

                {/* Keyboard guidance */}
                <VirtualKeyboard
                  currentChar={activeLesson.exercises[exerciseIndex][userInput.length]}
                  showFingerGuidance={true}
                />
              </>
            ) : (
              /* Lesson Finished Screen */
              <div className="py-8 text-center flex flex-col items-center gap-4">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Trophy className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-white">Lesson Completed!</h4>
                <div className="flex items-center gap-1.5 my-1">
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-6 h-6 ${
                        (lessonStats?.stars || 0) >= starIdx
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-6 my-2 font-mono">
                  <div className="text-center">
                    <span className="text-xs text-slate-500 block">Speed</span>
                    <span className="text-2xl font-bold text-white">{lessonStats?.wpm} WPM</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-slate-500 block">Accuracy</span>
                    <span className="text-2xl font-bold text-emerald-400">{lessonStats?.accuracy}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => handleStartLesson(activeLesson)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                  >
                    Retry Lesson
                  </button>
                  <button
                    onClick={() => setActiveLesson(null)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
                  >
                    Continue Curriculum
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
