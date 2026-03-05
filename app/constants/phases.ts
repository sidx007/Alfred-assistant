import { DayType } from './schedule';

export type Phase =
  | 'morning_briefing'
  | 'workout'
  | 'run'
  | 'crucible'
  | 'reading'
  | 'sprint_1'
  | 'lunch'
  | 'nap'
  | 'sprint_2'
  | 'dinner'
  | 'night_debrief'
  | 'free';

export const PHASE_COLORS: Record<Phase, { accent: string; bg: string }> = {
  morning_briefing: { accent: '#3B82F6', bg: '#0A0A0F' },
  workout: { accent: '#3B82F6', bg: '#0A0A0F' },
  run: { accent: '#3B82F6', bg: '#0A0A0F' },
  crucible: { accent: '#EF4444', bg: '#0A0A0F' },
  reading: { accent: '#F59E0B', bg: '#0A0A0F' },
  sprint_1: { accent: '#F59E0B', bg: '#0A0A0F' },
  lunch: { accent: '#F59E0B', bg: '#0A0A0F' },
  nap: { accent: '#6B7280', bg: '#000000' },
  sprint_2: { accent: '#F59E0B', bg: '#0A0A0F' },
  dinner: { accent: '#F59E0B', bg: '#0A0A0F' },
  night_debrief: { accent: '#991B1B', bg: '#0A0A0F' },
  free: { accent: '#6B7280', bg: '#0A0A0F' },
};

export const getPhase = (now: Date, dayType: DayType): Phase => {
  const h = now.getHours();
  const m = now.getMinutes();
  const t = h * 60 + m;

  if (dayType === 'rest') {
    if (t >= 9 * 60 && t < 14 * 60) return 'sprint_1';
    if (t >= 14 * 60 && t < 14 * 60 + 30) return 'lunch';
    if (t >= 14 * 60 + 30 && t < 15 * 60 + 30) return 'nap';
    if (t >= 15 * 60 + 30 && t < 20 * 60 + 30) return 'sprint_2';
    if (t >= 20 * 60 + 30 && t < 21 * 60) return 'dinner';
    if (t >= 21 * 60) return 'night_debrief';
    return 'free';
  }

  if (dayType === 'gym') {
    if (t >= 5 * 60 && t < 5 * 60 + 30) return 'morning_briefing';
    if (t >= 5 * 60 + 30 && t < 7 * 60) return 'workout';
    if (t >= 7 * 60 && t < 8 * 60) return 'crucible';
    if (t >= 8 * 60 && t < 9 * 60) return 'reading';
  }

  if (dayType === 'run') {
    if (t >= 6 * 60 && t < 6 * 60 + 30) return 'morning_briefing';
    if (t >= 6 * 60 + 30 && t < 7 * 60 + 15) return 'run';
    if (t >= 7 * 60 + 15 && t < 8 * 60 + 15) return 'crucible';
    if (t >= 8 * 60 + 15 && t < 9 * 60 + 15) return 'reading';
  }

  // Shared phases for gym and run days
  if (t >= 9 * 60 && t < 13 * 60 + 50) return 'sprint_1';
  if (t >= 13 * 60 + 50 && t < 14 * 60 + 30) return 'lunch';
  if (t >= 14 * 60 + 30 && t < 15 * 60 + 30) return 'nap';
  if (t >= 15 * 60 + 30 && t < 20 * 60 + 30) return 'sprint_2';
  if (t >= 20 * 60 + 30 && t < 21 * 60) return 'dinner';
  if (t >= 21 * 60) return 'night_debrief';

  return 'free';
};
