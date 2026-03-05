import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { getPhase, Phase } from '../constants/phases';
import { getTodaySchedule, ScheduleEntry, DayType } from '../constants/schedule';

interface TimeContextValue {
  now: Date;
  phase: Phase;
  dayType: DayType | null;
  todaySchedule: ScheduleEntry | null;
}

const TimeContext = createContext<TimeContextValue>({
  now: new Date(),
  phase: 'free',
  dayType: null,
  todaySchedule: null,
});

export const TimeContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [now, setNow] = useState(new Date());
  const todaySchedule = useRef<ScheduleEntry | null>(getTodaySchedule());
  const dayType = todaySchedule.current?.type ?? null;

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const phase = dayType ? getPhase(now, dayType) : 'free';

  return (
    <TimeContext.Provider value={{ now, phase, dayType, todaySchedule: todaySchedule.current }}>
      {children}
    </TimeContext.Provider>
  );
};

export const useTimeContext = (): TimeContextValue => useContext(TimeContext);
