/**
 * Standard WPM and Accuracy Calculation Utilities
 * 
 * Standard Typing Formula:
 * 1 Word = 5 Characters (standard industry normalization)
 * Raw WPM = (Total characters typed / 5) / (Elapsed time in minutes)
 * Net WPM = (Correct characters typed / 5) / (Elapsed time in minutes)
 * Accuracy = (Correct characters typed / Total characters typed) * 100
 */

export function calculateRawWpm(totalChars: number, timeSeconds: number): number {
  if (timeSeconds <= 0 || totalChars <= 0) return 0;
  const minutes = timeSeconds / 60;
  const rawWpm = (totalChars / 5) / minutes;
  return Math.max(0, Math.round(rawWpm));
}

export function calculateNetWpm(correctChars: number, timeSeconds: number): number {
  if (timeSeconds <= 0 || correctChars <= 0) return 0;
  const minutes = timeSeconds / 60;
  const netWpm = (correctChars / 5) / minutes;
  return Math.max(0, Math.round(netWpm));
}

export function calculateAccuracy(correctChars: number, totalChars: number): number {
  if (totalChars <= 0) return 100;
  const accuracy = (correctChars / totalChars) * 100;
  return Math.min(100, Math.max(0, Math.round(accuracy * 10) / 10));
}

export function calculateCpm(totalChars: number, timeSeconds: number): number {
  if (timeSeconds <= 0 || totalChars <= 0) return 0;
  const minutes = timeSeconds / 60;
  return Math.round(totalChars / minutes);
}

export function calculateConsistency(wpmSamples: number[]): number {
  if (wpmSamples.length < 2) return 100;
  
  // Calculate standard deviation and coefficient of variation
  const mean = wpmSamples.reduce((a, b) => a + b, 0) / wpmSamples.length;
  if (mean === 0) return 100;

  const variance = wpmSamples.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / wpmSamples.length;
  const stdDev = Math.sqrt(variance);
  
  // Coefficient of variation (lower is more consistent)
  const cov = stdDev / mean;
  
  // Map CoV (0 to ~0.5) to Consistency (100% to 0%)
  const consistency = Math.max(0, Math.min(100, 100 - (cov * 100)));
  return Math.round(consistency);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  if (mins === 0) {
    return `${secs}s`;
  }
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function formatFullTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) {
    return `${hrs}h ${mins}m`;
  }
  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}
