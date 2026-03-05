import React, { createContext, useContext, useEffect, useState } from 'react';
import { ScheduleEntry, getTodaySchedule } from '../constants/schedule';
import { getDailyLog, DailyLog, createOrUpdateDailyLog } from '../services/appwrite';
import { getTodayDateString } from '../utils/timeUtils';

interface ScheduleContextValue {
  todaySchedule: ScheduleEntry | null;
  dailyLog: DailyLog | null;
  updateDailyLog: (updates: Partial<DailyLog>) => Promise<void>;
  refreshLog: () => Promise<void>;
}

const ScheduleContext = createContext<ScheduleContextValue>({
  todaySchedule: null,
  dailyLog: null,
  updateDailyLog: async () => {},
  refreshLog: async () => {},
});

export const ScheduleContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todaySchedule] = useState<ScheduleEntry | null>(getTodaySchedule);
  const [dailyLog, setDailyLog] = useState<DailyLog | null>(null);

  const refreshLog = async () => {
    const date = getTodayDateString();
    const log = await getDailyLog(date);
    setDailyLog(log);
  };

  const updateDailyLog = async (updates: Partial<DailyLog>) => {
    const date = getTodayDateString();
    const updatedLog: Partial<DailyLog> & { date: string } = { ...updates, date };
    await createOrUpdateDailyLog(updatedLog);
    await refreshLog();
  };

  useEffect(() => {
    refreshLog();
  }, []);

  return (
    <ScheduleContext.Provider value={{ todaySchedule, dailyLog, updateDailyLog, refreshLog }}>
      {children}
    </ScheduleContext.Provider>
  );
};

export const useScheduleContext = (): ScheduleContextValue => useContext(ScheduleContext);
