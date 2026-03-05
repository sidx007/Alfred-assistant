export type DayType = 'gym' | 'run' | 'rest';
export type WorkoutId = 'upper_a' | 'lower_a' | 'upper_b' | 'lower_b' | null;
export type RunType = 'speed_1700' | 'endurance_5k' | null;

export interface ScheduleEntry {
  date: string;
  day: string;
  type: DayType;
  workout_id: WorkoutId;
  exam_name: string | null;
  subject_sprint_1: string;
  subject_sprint_2: string;
  run_type: RunType;
  sprint_day: number; // Day 1-13 of the sprint
}

export const MARCH_SCHEDULE: ScheduleEntry[] = [
  {
    date: '2026-03-06',
    day: 'Thursday',
    type: 'gym',
    workout_id: 'upper_a',
    exam_name: null,
    subject_sprint_1: 'Operating Systems',
    subject_sprint_2: 'Computer Networks',
    run_type: null,
    sprint_day: 1,
  },
  {
    date: '2026-03-07',
    day: 'Friday',
    type: 'gym',
    workout_id: 'lower_a',
    exam_name: null,
    subject_sprint_1: 'Computer Networks',
    subject_sprint_2: 'DBMS',
    run_type: null,
    sprint_day: 2,
  },
  {
    date: '2026-03-08',
    day: 'Saturday',
    type: 'run',
    workout_id: null,
    exam_name: null,
    subject_sprint_1: 'DBMS',
    subject_sprint_2: 'Algorithms',
    run_type: 'speed_1700',
    sprint_day: 3,
  },
  {
    date: '2026-03-09',
    day: 'Sunday',
    type: 'gym',
    workout_id: 'upper_b',
    exam_name: 'Microprocessor',
    subject_sprint_1: 'Microprocessor',
    subject_sprint_2: 'Microprocessor',
    run_type: null,
    sprint_day: 4,
  },
  {
    date: '2026-03-10',
    day: 'Monday',
    type: 'gym',
    workout_id: 'lower_b',
    exam_name: null,
    subject_sprint_1: 'Optimization Techniques',
    subject_sprint_2: 'Parallel & Distributed Computing',
    run_type: null,
    sprint_day: 5,
  },
  {
    date: '2026-03-11',
    day: 'Tuesday',
    type: 'run',
    workout_id: null,
    exam_name: null,
    subject_sprint_1: 'Parallel & Distributed Computing',
    subject_sprint_2: 'GPU Computing',
    run_type: 'endurance_5k',
    sprint_day: 6,
  },
  {
    date: '2026-03-12',
    day: 'Wednesday',
    type: 'rest',
    workout_id: null,
    exam_name: 'Optimization Techniques',
    subject_sprint_1: 'Optimization Techniques',
    subject_sprint_2: 'Optimization Techniques',
    run_type: null,
    sprint_day: 7,
  },
  {
    date: '2026-03-13',
    day: 'Thursday',
    type: 'gym',
    workout_id: 'upper_a',
    exam_name: null,
    subject_sprint_1: 'GPU Computing',
    subject_sprint_2: 'Theory of Computation',
    run_type: null,
    sprint_day: 8,
  },
  {
    date: '2026-03-14',
    day: 'Friday',
    type: 'gym',
    workout_id: 'lower_a',
    exam_name: 'Parallel & Distributed Computing',
    subject_sprint_1: 'Parallel & Distributed Computing',
    subject_sprint_2: 'GPU Computing',
    run_type: null,
    sprint_day: 9,
  },
  {
    date: '2026-03-15',
    day: 'Saturday',
    type: 'run',
    workout_id: null,
    exam_name: null,
    subject_sprint_1: 'GPU Computing',
    subject_sprint_2: 'Theory of Computation',
    run_type: 'speed_1700',
    sprint_day: 10,
  },
  {
    date: '2026-03-16',
    day: 'Sunday',
    type: 'gym',
    workout_id: 'upper_b',
    exam_name: 'GPU Computing',
    subject_sprint_1: 'GPU Computing',
    subject_sprint_2: 'Theory of Computation',
    run_type: null,
    sprint_day: 11,
  },
  {
    date: '2026-03-17',
    day: 'Monday',
    type: 'gym',
    workout_id: 'lower_b',
    exam_name: null,
    subject_sprint_1: 'Theory of Computation',
    subject_sprint_2: 'Theory of Computation',
    run_type: null,
    sprint_day: 12,
  },
  {
    date: '2026-03-18',
    day: 'Tuesday',
    type: 'run',
    workout_id: null,
    exam_name: 'Theory of Computation',
    subject_sprint_1: 'Theory of Computation',
    subject_sprint_2: 'Theory of Computation',
    run_type: 'endurance_5k',
    sprint_day: 13,
  },
];

export const getTodaySchedule = (): ScheduleEntry | null => {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  return MARCH_SCHEDULE.find((s) => s.date === dateStr) ?? null;
};
