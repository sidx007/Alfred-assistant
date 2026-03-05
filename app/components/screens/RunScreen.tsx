import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { PhaseHeader } from '../shared/PhaseHeader';
import { RUN_TARGETS } from '../../constants/workouts';
import { saveRunRecord } from '../../services/appwrite';
import { generateRunFeedback } from '../../services/aiService';
import { formatSecondsToMMSS } from '../../utils/timeUtils';
import * as Haptics from 'expo-haptics';

export const RunScreen: React.FC = () => {
  const { todaySchedule, updateDailyLog } = useScheduleContext();
  const runType = todaySchedule?.run_type ?? 'speed_1700';
  const target = RUN_TARGETS[runType];

  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalTime, setFinalTime] = useState('');
  const [aiFeedback, setAIFeedback] = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleGo = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setRunning(true);
    timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
  };

  const handleStop = async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setFinished(true);
    setFinalTime(formatSecondsToMMSS(elapsed));
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const pbSeconds = target.targetSeconds;
    const beatPB = elapsed < pbSeconds;

    // Log run
    await updateDailyLog({ run_time_seconds: elapsed, workout_completed: true });
    await saveRunRecord({
      date: todaySchedule?.date ?? '',
      distance: runType === 'speed_1700' ? '1700m' : '5000m',
      time_seconds: elapsed,
      pb_at_time: pbSeconds,
      beat_pb: beatPB,
    });

    // AI feedback
    try {
      const feedback = await generateRunFeedback({
        distance: target.distance,
        timeTaken: formatSecondsToMMSS(elapsed),
        personalBest: target.target,
        beatPB,
        nextRunDate: 'next week',
      });
      setAIFeedback(feedback);
    } catch {
      setAIFeedback(beatPB ? `New PB: ${formatSecondsToMMSS(elapsed)}. Logged.` : 'Not your day. Next run is the target.');
    }
  };

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="Run"
        accentColor="#3B82F6"
      />

      <View style={styles.content}>
        <Text style={styles.runLabel}>{target.distance}</Text>
        <Text style={styles.runTarget}>{target.label}</Text>
        <Text style={styles.pbLabel}>Target: {target.target}</Text>

        <View style={styles.gatewayBanner}>
          <Text style={styles.gatewayText}>
            ☿ Gateway Process: Breathwork before you run. Set your intention. The run is a meditation.
          </Text>
        </View>

        <Text style={styles.timer}>{formatSecondsToMMSS(elapsed)}</Text>

        {!running && !finished && (
          <TouchableOpacity style={styles.goBtn} onPress={handleGo}>
            <Text style={styles.goBtnText}>GO</Text>
          </TouchableOpacity>
        )}

        {running && (
          <TouchableOpacity style={[styles.goBtn, styles.stopBtn]} onPress={handleStop}>
            <Text style={styles.goBtnText}>STOP</Text>
          </TouchableOpacity>
        )}

        {finished && (
          <View style={styles.resultContainer}>
            <Text style={styles.finalTime}>Time: {finalTime}</Text>
            <Text style={styles.targetTime}>Target: {target.target}</Text>
            {elapsed < target.targetSeconds ? (
              <Text style={styles.beatPB}>✓ PB BEATEN</Text>
            ) : (
              <Text style={styles.notBeaten}>Target not beaten</Text>
            )}
            {aiFeedback ? (
              <Text style={styles.aiFeedback}>{aiFeedback}</Text>
            ) : null}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  runLabel: {
    color: '#F9FAFB',
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: 2,
  },
  runTarget: {
    color: '#3B82F6',
    fontSize: 16,
    letterSpacing: 1,
    marginTop: 4,
  },
  pbLabel: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 24,
  },
  gatewayBanner: {
    backgroundColor: '#111118',
    borderRadius: 8,
    padding: 12,
    marginBottom: 32,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
    maxWidth: 320,
  },
  gatewayText: {
    color: '#9CA3AF',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  timer: {
    color: '#F9FAFB',
    fontSize: 72,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: 4,
    marginBottom: 32,
  },
  goBtn: {
    backgroundColor: '#3B82F6',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopBtn: {
    backgroundColor: '#EF4444',
  },
  goBtnText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 2,
  },
  resultContainer: {
    alignItems: 'center',
    gap: 8,
  },
  finalTime: {
    color: '#F9FAFB',
    fontSize: 28,
    fontWeight: '700',
  },
  targetTime: {
    color: '#6B7280',
    fontSize: 16,
  },
  beatPB: {
    color: '#22C55E',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
  },
  notBeaten: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  aiFeedback: {
    color: '#9CA3AF',
    fontSize: 15,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 12,
    maxWidth: 300,
    lineHeight: 22,
  },
});
