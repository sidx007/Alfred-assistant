import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatSecondsToMMSS } from '../../utils/timeUtils';

interface CountdownTimerProps {
  totalSeconds: number;
  remainingSeconds: number;
  accentColor?: string;
  urgent?: boolean; // triggers red pulsing border
  fontSize?: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  totalSeconds,
  remainingSeconds,
  accentColor = '#3B82F6',
  urgent = false,
  fontSize = 64,
}) => {
  const pct = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const isUrgent = urgent || pct < 0.25;

  return (
    <View style={[styles.container, isUrgent && styles.urgentBorder]}>
      <Text style={[styles.timer, { fontSize, color: isUrgent ? '#EF4444' : accentColor }]}>
        {formatSecondsToMMSS(remainingSeconds)}
      </Text>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${Math.round(pct * 100)}%` as `${number}%`, backgroundColor: isUrgent ? '#EF4444' : accentColor },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  urgentBorder: {
    borderColor: '#EF4444',
  },
  timer: {
    fontWeight: '700',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
  progressBar: {
    height: 4,
    backgroundColor: '#1F2937',
    borderRadius: 2,
    width: '100%',
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
