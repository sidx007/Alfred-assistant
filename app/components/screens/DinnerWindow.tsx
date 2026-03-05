import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { PhaseHeader } from '../shared/PhaseHeader';
import { useScheduleContext } from '../../context/ScheduleContext';

const DINNER_SECONDS = 30 * 60; // 30 minutes

export const DinnerWindow: React.FC = () => {
  const { todaySchedule } = useScheduleContext();
  const [remaining, setRemaining] = useState(DINNER_SECONDS);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="Dinner"
        accentColor="#F59E0B"
      />
      <View style={styles.content}>
        <Text style={styles.title}>DINNER</Text>
        <Text style={styles.subtitle}>Sprint 2 complete. 30 minutes.</Text>
        <Text style={styles.timer}>{mm}:{ss}</Text>
        {remaining === 0 && (
          <Text style={styles.nextText}>Night debrief begins.</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: {
    color: '#F9FAFB',
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: 4,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 16,
    marginTop: 8,
    marginBottom: 40,
  },
  timer: {
    color: '#F59E0B',
    fontSize: 80,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: 4,
  },
  nextText: {
    color: '#4B5563',
    fontSize: 14,
    marginTop: 24,
    textAlign: 'center',
  },
});
