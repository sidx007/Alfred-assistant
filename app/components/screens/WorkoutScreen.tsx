import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { ExerciseCard } from '../shared/ExerciseCard';
import { PhaseHeader } from '../shared/PhaseHeader';
import { WORKOUTS, MOTIVATIONAL_MICRO } from '../../constants/workouts';
import * as Haptics from 'expo-haptics';

export const WorkoutScreen: React.FC = () => {
  const { todaySchedule, updateDailyLog } = useScheduleContext();
  const workoutId = todaySchedule?.workout_id ?? 'upper_a';
  const workout = WORKOUTS[workoutId];

  const [setsState, setSetsState] = useState<boolean[][]>(
    workout.exercises.map((ex) => Array(ex.sets).fill(false))
  );
  const [workoutDone, setWorkoutDone] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets, 0);
  const completedSets = setsState.reduce((sum, sets) => sum + sets.filter(Boolean).length, 0);
  const progress = totalSets > 0 ? completedSets / totalSets : 0;

  const handleSetTap = (exIndex: number, setIndex: number) => {
    setSetsState((prev) => {
      const next = prev.map((sets) => [...sets]);
      next[exIndex][setIndex] = !next[exIndex][setIndex];
      return next;
    });
  };

  const handleWorkoutDone = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setWorkoutDone(true);
    if (timerRef.current) clearInterval(timerRef.current);
    const setsJson = JSON.stringify(
      workout.exercises.map((ex, i) => ({
        exercise: ex.name,
        sets_done: setsState[i].filter(Boolean).length,
      }))
    );
    await updateDailyLog({
      workout_completed: true,
      workout_sets_json: setsJson,
    });
    Alert.alert('WORKOUT COMPLETE', `Time: ${Math.floor(elapsedSeconds / 60)} min. Logged.`, [{ text: 'PROCEED' }]);
  };

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  const mm = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const ss = String(elapsedSeconds % 60).padStart(2, '0');

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="Workout"
        accentColor="#3B82F6"
      />

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` as `${number}%` }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.workoutName}>{workout.name}</Text>
          <Text style={styles.workoutSub}>{workout.subtitle}</Text>
          <Text style={styles.timer}>{mm}:{ss}</Text>
          <Text style={styles.progressText}>{completedSets}/{totalSets} sets complete</Text>
        </View>

        {workout.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.name}
            exercise={ex}
            setsCompleted={setsState[i]}
            onSetTap={(setIndex) => handleSetTap(i, setIndex)}
            accentColor="#3B82F6"
            motivationalText={MOTIVATIONAL_MICRO[i % MOTIVATIONAL_MICRO.length]}
            showGatewayReminder={i === 1} // Show before first compound lift
          />
        ))}

        {!workoutDone && (
          <TouchableOpacity style={styles.doneBtn} onPress={handleWorkoutDone}>
            <Text style={styles.doneBtnText}>WORKOUT DONE</Text>
          </TouchableOpacity>
        )}

        {workoutDone && (
          <View style={styles.completedBanner}>
            <Text style={styles.completedText}>✓ WORKOUT LOGGED</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  progressBar: {
    height: 3,
    backgroundColor: '#1F2937',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
  },
  scroll: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 20, alignItems: 'center' },
  workoutName: {
    color: '#F9FAFB',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 2,
  },
  workoutSub: {
    color: '#3B82F6',
    fontSize: 14,
    marginTop: 4,
    letterSpacing: 1,
  },
  timer: {
    color: '#6B7280',
    fontSize: 20,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
    marginTop: 8,
  },
  progressText: {
    color: '#4B5563',
    fontSize: 12,
    marginTop: 4,
  },
  doneBtn: {
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  doneBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 2,
  },
  completedBanner: {
    backgroundColor: '#052E16',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  completedText: {
    color: '#22C55E',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 2,
  },
});
