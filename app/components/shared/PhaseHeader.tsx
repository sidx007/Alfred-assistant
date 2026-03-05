import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface PhaseHeaderProps {
  date: string;
  sprintDay: number;
  phaseName: string;
  accentColor?: string;
}

export const PhaseHeader: React.FC<PhaseHeaderProps> = ({
  date,
  sprintDay,
  phaseName,
  accentColor = '#3B82F6',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.date}>{date}</Text>
      <Text style={[styles.phase, { color: accentColor }]}>{phaseName.toUpperCase()}</Text>
      <Text style={styles.sprint}>Day {sprintDay} of 13</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  date: {
    color: '#6B7280',
    fontSize: 13,
  },
  phase: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sprint: {
    color: '#6B7280',
    fontSize: 13,
  },
});
