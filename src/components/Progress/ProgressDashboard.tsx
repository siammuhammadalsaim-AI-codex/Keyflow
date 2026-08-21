import React, { useState, useEffect } from 'react';
import {
  TestResult,
  PersonalBests,
  UserStreak,
  UserGoals,
  UserSettings,
} from '../../types';
import { storageService } from '../../services/storage';
import { formatTime, formatFullTime } from '../../utils/wpm';
import {
  TrendingUp,
  Zap,
  Target,
  Clock,
  Flame,
  Award,
  AlertTriangle,
  Calendar,
  Filter,
  BarChart3,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Play,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface ProgressDashboardProps {
  personalBests?: PersonalBests;
  streak: UserStreak;
  onStartTestWithMode?: (mode: string) => void;
  onOpenTest: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  personalBests,
  streak,
  onStartTestWithMode,
  onOpenTest,
}) => {
  const [results, setResults] = useState<TestResult[]>([]);
  const [weakKeys, setWeakKeys] = useState<{ char: string; accuracy: number; totalAttempts: number; errors: number }[]>([]);
  const [goals, setGoals] = useState<UserGoals>(storageService.getGoals());
  const [timeFilter, setTimeFilter] = useState<'last7' | 'last30' | 'all'>('last30');
  const [historyFilterMode, setHistoryFilterMode] = useState<string>('all');
  const [chartMetric, setChartMetric] = useState<'wpm' | 'accuracy'>('wpm');

  useEffect(() => {
    const loadData = async () => {
      const allResults = await storageService.getAllTestResults();
      const keys = await storageService.getWeakKeysAnalysis();
      setResults(allResults);
      setWeakKeys(keys);
    };
    loadData();
  }, []);

  // Filter results for chart
  const filteredResults = React.useMemo(() => {
    let list = [...results].reverse(); // Oldest to newest for charts
    if (timeFilter === 'last7') {
      list = list.slice(-7);
    } else if (timeFilter === 'last30') {
      list = list.slice(-30);
    }
    return list;
  }, [results, timeFilter]);

  // Chart data mapping
  const chartData = filteredResults.map((r, i) => ({
    session: `#${i + 1}`,
    date: r.date ? r.date.slice(5) : '',
    netWpm: r.netWpm,
    rawWpm: r.rawWpm,
    accuracy: r.accuracy,
    errors: r.charactersIncorrect,
  }));

  // Summary statistics calculations
  const totalTests = results.length;
  const avgWpm = totalTests > 0 ? Math.round(results.reduce((s, r) => s + r.netWpm, 0) / totalTests) : 0;
  const avgAccuracy = totalTests > 0 ? Math.round((results.reduce((s, r) => s + r.accuracy, 0) / totalTests) * 10) / 10 : 0;
  const totalTypingTimeSecs = results.reduce((s, r) => s + r.elapsedSeconds, 0);
  const totalWordsTyped = Math.round(results.reduce((s, r) => s + (r.charactersTotal / 5), 0));

  // Goal progress
  const wpmGoalProgress = Math.min(100, Math.round((avgWpm / (goals.targetWpm || 80)) * 100));
  const accGoalProgress = Math.min(100, Math.round((avgAccuracy / (goals.targetAccuracy || 98)) * 100));

  const handleUpdateTargetWpm = (val: number) => {
    const updated = { ...goals, targetWpm: val };
    setGoals(updated);
    storageService.saveGoals(updated);
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-6 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h2 className="text-2xl font-bold text-white tracking-tight">Performance Analytics</h2>
          </div>
          <p className="text-sm text-slate-400">
            Track speed trends, accuracy consistency, personal records, and key error distributions.
          </p>
        </div>

        {/* Quick streak banner */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
            <div>
              <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider block">
                Daily Streak
              </span>
              <span className="text-sm font-bold text-white font-mono">
                {streak.currentStreak} Days <span className="text-slate-500 font-normal">(Best: {streak.longestStreak})</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-medium">Best Speed</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-white">
              {personalBests?.overallWpm ?? 0}
            </span>
            <span className="text-xs font-bold text-emerald-400 font-mono">WPM</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Avg: {avgWpm} WPM</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-medium">Best Accuracy</span>
            <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-white">
              {personalBests?.overallAccuracy || avgAccuracy}%
            </span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Avg: {avgAccuracy}%</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-medium">Total Tests</span>
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-white">
              {totalTests}
            </span>
            <span className="text-xs text-slate-400">tests</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">{totalWordsTyped} words typed</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-medium">Typing Time</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
              {formatFullTime(totalTypingTimeSecs)}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Total practice duration</span>
        </div>
      </div>

      {/* Interactive Performance Graph */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-md flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Performance Trajectory</h3>
              <p className="text-xs text-slate-400">Speed and accuracy progression across sessions</p>
            </div>
          </div>

          {/* Metric Selector & Time Filter */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setChartMetric('wpm')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  chartMetric === 'wpm'
                    ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                WPM Speed
              </button>
              <button
                onClick={() => setChartMetric('accuracy')}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  chartMetric === 'accuracy'
                    ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Accuracy %
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              {(['last7', 'last30', 'all'] as const).map((filterKey) => (
                <button
                  key={filterKey}
                  onClick={() => setTimeFilter(filterKey)}
                  className={`px-2.5 py-1 rounded-lg font-medium capitalize transition-all ${
                    timeFilter === filterKey
                      ? 'bg-slate-800 text-emerald-400 font-semibold border border-slate-700/60'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filterKey === 'last7' ? '7 Tests' : filterKey === 'last30' ? '30 Tests' : 'All'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart Area */}
        <div className="w-full h-64 sm:h-72 mt-2">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              {chartMetric === 'wpm' ? (
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="rawGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="session" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={['dataMin - 5', 'dataMax + 10']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#f8fafc',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="netWpm"
                    name="Net WPM"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#wpmGradient)"
                  />
                  <Line
                    type="monotone"
                    dataKey="rawWpm"
                    name="Raw WPM"
                    stroke="#38bdf8"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                </AreaChart>
              ) : (
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="session" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[70, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#f8fafc',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    name="Accuracy %"
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                    dot={{ fill: '#38bdf8', r: 3 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-3 border border-dashed border-slate-800 rounded-2xl">
              <TrendingUp className="w-8 h-8 opacity-40 text-slate-400" />
              <p className="text-sm font-medium text-slate-400">No typing sessions recorded yet.</p>
              <button
                onClick={onOpenTest}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl transition-all"
              >
                Complete Your First Test
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Two Columns: Goal Tracker & Weak Key Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Goal Tracker Card */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Target Goal</h3>
              </div>

              {/* Target WPM selector buttons */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                {[60, 80, 100, 120].map((wpm) => (
                  <button
                    key={wpm}
                    onClick={() => handleUpdateTargetWpm(wpm)}
                    className={`px-2 py-0.5 rounded-lg transition-all ${
                      goals.targetWpm === wpm
                        ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {wpm}
                  </button>
                ))}
              </div>
            </div>

            {/* WPM Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Speed Goal: {goals.targetWpm} WPM</span>
                <span className="font-mono text-emerald-400 font-bold">{wpmGoalProgress}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300"
                  style={{ width: `${wpmGoalProgress}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Current Average: {avgWpm} WPM</span>
            </div>

            {/* Accuracy Goal Progress Bar */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Accuracy Goal: {goals.targetAccuracy}%</span>
                <span className="font-mono text-sky-400 font-bold">{accGoalProgress}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full transition-all duration-300"
                  style={{ width: `${accGoalProgress}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 mt-1 block">Current Average: {avgAccuracy}%</span>
            </div>
          </div>
        </div>

        {/* Weak Key Analysis Card */}
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Weak Key Accuracy</h3>
                <p className="text-xs text-slate-400">Keys with lowest accuracy over recent tests</p>
              </div>
            </div>

            {weakKeys.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 mt-3">
                {weakKeys.slice(0, 6).map((k) => (
                  <div
                    key={k.char}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800"
                  >
                    <span className="font-mono font-bold text-sm text-amber-300 px-2 py-0.5 rounded bg-slate-900 border border-amber-500/30">
                      {k.char === ' ' ? 'Space' : k.char}
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-slate-200 block">{k.accuracy}%</span>
                      <span className="text-[10px] text-slate-500">{k.errors} errors</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-slate-500">
                Complete more tests to generate detailed weak key profiles.
              </div>
            )}
          </div>

          {weakKeys.length > 0 && onStartTestWithMode && (
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-end">
              <button
                onClick={() => onStartTestWithMode('weak_keys')}
                className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Drill Weak Keys</span>
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Personal Records Showcase */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Award className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-white">Personal Records by Duration</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 text-center">
          {[
            { label: '15 sec', val: personalBests?.duration15s ?? 0 },
            { label: '30 sec', val: personalBests?.duration30s ?? 0 },
            { label: '1 min', val: personalBests?.duration60s ?? 0 },
            { label: '2 min', val: personalBests?.duration120s ?? 0 },
            { label: '3 min', val: personalBests?.duration180s ?? 0 },
            { label: '5 min', val: personalBests?.duration300s ?? 0 },
            { label: '10 min', val: personalBests?.duration600s ?? 0 },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80">
              <span className="text-[11px] text-slate-500 block mb-1 font-medium">{item.label}</span>
              <span className="font-mono text-xl font-bold text-white block">
                {item.val > 0 ? `${item.val}` : '—'}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">WPM</span>
            </div>
          ))}
        </div>
      </div>

      {/* Session History Table */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">Recent Session Logs</h3>
          </div>

          <span className="text-xs text-slate-500 font-mono">
            Showing {Math.min(20, results.length)} of {results.length} tests
          </span>
        </div>

        {results.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 uppercase tracking-wider font-semibold">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Mode</th>
                  <th className="py-2.5 px-3">Duration</th>
                  <th className="py-2.5 px-3 font-mono">Net WPM</th>
                  <th className="py-2.5 px-3 font-mono">Raw WPM</th>
                  <th className="py-2.5 px-3 font-mono">Accuracy</th>
                  <th className="py-2.5 px-3 font-mono">Errors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {results.slice(0, 15).map((test) => (
                  <tr key={test.id} className="hover:bg-slate-950/60 transition-colors">
                    <td className="py-3 px-3 text-slate-400 font-sans">{test.date}</td>
                    <td className="py-3 px-3 text-slate-300 capitalize font-sans">{test.mode.replace('_', ' ')}</td>
                    <td className="py-3 px-3 text-slate-400">{formatTime(test.elapsedSeconds)}</td>
                    <td className="py-3 px-3 font-bold text-emerald-400">{test.netWpm}</td>
                    <td className="py-3 px-3 text-slate-400">{test.rawWpm}</td>
                    <td className="py-3 px-3 text-sky-400">{test.accuracy}%</td>
                    <td className="py-3 px-3 text-rose-400">{test.charactersIncorrect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-500">
            No session history yet. Start practicing to populate your activity logs!
          </div>
        )}
      </div>
    </div>
  );
};
