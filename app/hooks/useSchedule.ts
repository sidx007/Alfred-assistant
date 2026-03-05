import { useScheduleContext } from '../context/ScheduleContext';
import { ScheduleEntry } from '../constants/schedule';
import { DailyLog } from '../services/appwrite';

export const useSchedule = (): {
  schedule: ScheduleEntry | null;
  dailyLog: DailyLog | null;
  updateLog: (updates: Partial<DailyLog>) => Promise<void>;
  refresh: () => Promise<void>;
} => {
  const { todaySchedule, dailyLog, updateDailyLog, refreshLog } = useScheduleContext();
  return {
    schedule: todaySchedule,
    dailyLog,
    updateLog: updateDailyLog,
    refresh: refreshLog,
  };
};
