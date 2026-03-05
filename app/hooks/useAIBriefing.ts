import { useEffect, useState } from 'react';
import { useAIContext } from '../context/AIContext';
import { useScheduleContext } from '../context/ScheduleContext';
import { useSchedule } from './useSchedule';
import { WORKOUTS } from '../constants/workouts';
import { getTodayDateString, getExamCountdownText } from '../utils/timeUtils';

export const useAIBriefing = (): {
  briefingText: string | null;
  isLoading: boolean;
  refresh: () => Promise<void>;
} => {
  const { briefingText, isGeneratingBriefing, generateBriefing } = useAIContext();
  const { todaySchedule, dailyLog, updateDailyLog } = useScheduleContext();
  const [hasGenerated, setHasGenerated] = useState(false);

  const doGenerate = async () => {
    if (!todaySchedule) return;

    const workoutName = todaySchedule.workout_id
      ? WORKOUTS[todaySchedule.workout_id]?.name ?? null
      : null;

    const examContext = todaySchedule.exam_name
      ? `${todaySchedule.exam_name} — TODAY`
      : 'No exam today';

    const params = {
      date: `${todaySchedule.day}, ${todaySchedule.date}`,
      sprintDay: todaySchedule.sprint_day,
      dayType: todaySchedule.type,
      workoutName,
      subjectName: todaySchedule.subject_sprint_1,
      examContext,
    };

    const text = await generateBriefing(params);

    // Cache to Appwrite
    if (text) {
      await updateDailyLog({ ai_briefing_text: text });
    }
  };

  useEffect(() => {
    if (!hasGenerated) {
      // Use cached version from Appwrite if available
      if (dailyLog?.ai_briefing_text) {
        setHasGenerated(true);
        return;
      }
      setHasGenerated(true);
      doGenerate();
    }
  }, [todaySchedule, dailyLog]);

  const displayText = briefingText ?? dailyLog?.ai_briefing_text ?? null;

  return {
    briefingText: displayText,
    isLoading: isGeneratingBriefing,
    refresh: doGenerate,
  };
};
