import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Exercise } from '../../constants/workouts';

interface ExerciseCardProps {
  exercise: Exercise;
  setsCompleted: boolean[];
  onSetTap: (setIndex: number) => void;
  accentColor?: string;
  motivationalText?: string;
  showGatewayReminder?: boolean;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  setsCompleted,
  onSetTap,
  accentColor = '#3B82F6',
  motivationalText,
  showGatewayReminder,
}) => {
  const handleSetTap = async (index: number) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSetTap(index);
  };

  const allDone = setsCompleted.every(Boolean);

  return (
    <View style={[styles.card, allDone && styles.cardDone]}>
      {showGatewayReminder && (
        <View style={[styles.gatewayBanner, { borderColor: accentColor }]}>
          <Text style={[styles.gatewayText, { color: accentColor }]}>
            ☿ Gateway Process: Breathwork + focused intention before this lift.
          </Text>
        </View>
      )}
      <View style={styles.header}>
        <Text style={[styles.name, allDone && styles.nameDone]}>{exercise.name}</Text>
        {allDone && <Text style={[styles.doneCheck, { color: accentColor }]}>✓</Text>}
      </View>
      <Text style={styles.detail}>
        {exercise.sets} sets × {exercise.reps} reps • Rest: {exercise.rest}
      </Text>
      <View style={styles.setRow}>
        {Array.from({ length: exercise.sets }).map((_, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.setButton,
              setsCompleted[i] ? { backgroundColor: accentColor } : styles.setButtonEmpty,
            ]}
            onPress={() => handleSetTap(i)}
            activeOpacity={0.7}
          >
            <Text style={[styles.setLabel, setsCompleted[i] && styles.setLabelDone]}>
              {i + 1}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {motivationalText && !allDone && (
        <Text style={styles.microText}>{motivationalText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111118',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  cardDone: {
    borderColor: '#22C55E',
    opacity: 0.8,
  },
  gatewayBanner: {
    borderLeftWidth: 3,
    paddingLeft: 10,
    marginBottom: 10,
  },
  gatewayText: {
    fontSize: 11,
    fontStyle: 'italic',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    color: '#F9FAFB',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  nameDone: {
    color: '#6B7280',
    textDecorationLine: 'line-through',
  },
  doneCheck: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  detail: {
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 12,
  },
  setRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  setButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  setButtonEmpty: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
  },
  setLabel: {
    color: '#9CA3AF',
    fontWeight: '600',
    fontSize: 14,
  },
  setLabelDone: {
    color: '#fff',
  },
  microText: {
    color: '#6B7280',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 8,
  },
});
