import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { PhaseHeader } from '../shared/PhaseHeader';
import { useScheduleContext } from '../../context/ScheduleContext';

const NAP_SECONDS = 60 * 60; // 60 minutes

export const PowerNap: React.FC = () => {
  const { todaySchedule } = useScheduleContext();
  const [remaining, setRemaining] = useState(NAP_SECONDS);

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
        phaseName="System Reboot"
        accentColor="#6B7280"
      />
      <View style={styles.content}>
        <Text style={styles.title}>SYSTEM REBOOT</Text>
        <Text style={styles.subtitle}>Close all devices. Power nap. 60 minutes.</Text>
        <Text style={styles.timer}>{remaining > 0 ? `${mm}:${ss}` : '00:00'}</Text>
        <Text style={styles.instructionText}>
          ALL DEVICES GO DARK.{'\n'}Sleep is the compound interest of recovery.
        </Text>
        {remaining === 0 && (
          <Text style={styles.wakeText}>SYSTEM REBOOTED. Sprint 2 begins.</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: {
    color: '#F9FAFB',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 8,
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  timer: {
    color: '#374151',
    fontSize: 64,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: 4,
    marginBottom: 32,
  },
  instructionText: {
    color: '#374151',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 26,
    letterSpacing: 1,
  },
  wakeText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 32,
    textAlign: 'center',
  },
});
