export const formatSecondsToMMSS = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const formatSecondsToHHMMSS = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const isBetween = (now: Date, startH: number, startM: number, endH: number, endM: number): boolean => {
  const t = now.getHours() * 60 + now.getMinutes();
  const start = startH * 60 + startM;
  const end = endH * 60 + endM;
  return t >= start && t < end;
};

export const getTodayDateString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const getDaysBetween = (date1: string, date2: string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diff = d2.getTime() - d1.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const getExamCountdownText = (examName: string | null, examDate: string | null): string => {
  if (!examName || !examDate) return 'No upcoming exam';
  const today = getTodayDateString();
  const days = getDaysBetween(today, examDate);
  if (days === 0) return `${examName} — TODAY`;
  if (days === 1) return `${examName} — Tomorrow`;
  if (days < 0) return `${examName} — Completed`;
  return `${examName} — ${days} days`;
};
