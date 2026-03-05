import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { PhaseHeader } from '../shared/PhaseHeader';
import { useScheduleContext } from '../../context/ScheduleContext';

export const FreeBlock: React.FC = () => {
  const { todaySchedule } = useScheduleContext();
  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  const isRestDay = todaySchedule?.type === 'rest';

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName={isRestDay ? 'Rest Day' : 'Free Time'}
        accentColor="#6B7280"
      />
      <View style={styles.content}>
        <Text style={styles.title}>
          {isRestDay ? 'REST DAY' : 'FREE BLOCK'}
        </Text>
        <Text style={styles.subtitle}>
          {isRestDay
            ? 'Recovery is part of the mission. Sprint 1 begins at 9 AM.'
            : "Here's where you are now. Sprint 1 starts at 9."}
        </Text>
        <Text style={styles.nextUp}>
          Next phase: Sprint 1 at 9:00 AM
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: {
    color: '#F9FAFB',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 16,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
    maxWidth: 300,
  },
  nextUp: {
    color: '#374151',
    fontSize: 14,
  },
});
