import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { PhaseHeader } from '../shared/PhaseHeader';
import { CountdownTimer } from '../shared/CountdownTimer';

const CRUCIBLE_SECONDS = 60 * 60; // 60 minutes

export const TransitionCrucible: React.FC = () => {
  const { todaySchedule } = useScheduleContext();
  const [remaining, setRemaining] = useState(CRUCIBLE_SECONDS);
  const [bathDone, setBathDone] = useState(false);
  const [breakfastDone, setBreakfastDone] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const isUrgent = remaining < 15 * 60;

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isUrgent) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 0.3, duration: 500, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        ])
      ).start();
    }
  }, [isUrgent]);

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  return (
    <SafeAreaView style={[styles.container, isUrgent && styles.urgentContainer]}>
      {isUrgent && (
        <Animated.View style={[styles.urgentBorder, { opacity: pulseAnim }]} pointerEvents="none" />
      )}

      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="The Crucible"
        accentColor="#EF4444"
      />

      <View style={styles.content}>
        <Text style={styles.parkinsonQuote}>
          "Work expands to fill the time available — compress the time, compress the resistance."
        </Text>
        <Text style={styles.aiMessage}>
          This hour determines your day. Move with the urgency of someone who has no time to waste — because you don't.
        </Text>

        <CountdownTimer
          totalSeconds={CRUCIBLE_SECONDS}
          remainingSeconds={remaining}
          accentColor="#EF4444"
          urgent={isUrgent}
        />

        <View style={styles.checklist}>
          <CheckTask
            label="Quick bath ✓"
            done={bathDone}
            onToggle={() => setBathDone((v) => !v)}
          />
          <CheckTask
            label="Breakfast finished ✓ (deadline: Phase 2)"
            done={breakfastDone}
            onToggle={() => setBreakfastDone((v) => !v)}
          />
        </View>

        {bathDone && breakfastDone && (
          <View style={styles.completeBanner}>
            <Text style={styles.completeText}>✓ Crucible complete. Reading block begins.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const CheckTask: React.FC<{ label: string; done: boolean; onToggle: () => void }> = ({
  label, done, onToggle,
}) => (
  <TouchableOpacity style={styles.taskRow} onPress={onToggle}>
    <View style={[styles.checkbox, done && styles.checkboxDone]}>
      {done && <Text style={styles.checkMark}>✓</Text>}
    </View>
    <Text style={[styles.taskLabel, done && styles.taskLabelDone]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  urgentContainer: { backgroundColor: '#0A0A0F' },
  urgentBorder: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    borderWidth: 4,
    borderColor: '#EF4444',
    borderRadius: 0,
    zIndex: 10,
    pointerEvents: 'none',
  },
  content: { flex: 1, padding: 20 },
  parkinsonQuote: {
    color: '#EF4444',
    fontSize: 15,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 22,
  },
  aiMessage: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  checklist: {
    marginTop: 24,
    gap: 16,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: '#EF4444',
  },
  checkMark: { color: '#fff', fontWeight: '700', fontSize: 14 },
  taskLabel: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '600',
  },
  taskLabelDone: {
    color: '#6B7280',
    textDecorationLine: 'line-through',
  },
  completeBanner: {
    backgroundColor: '#052E16',
    borderRadius: 10,
    padding: 16,
    marginTop: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  completeText: {
    color: '#22C55E',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 1,
  },
});
