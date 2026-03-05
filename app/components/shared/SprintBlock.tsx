import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';

interface SprintBlockProps {
  blockNumber: number; // 1–5
  coverage: string;    // e.g. "Top 20% concepts"
  isActive: boolean;
  isCompleted: boolean;
  timerSeconds: number;
  onStart: () => void;
  onMarkDone: () => void;
  accentColor?: string;
  checklistState: {
    conceptsArranged: boolean;
    pyqChecked: boolean;
    cloVerified: boolean;
  };
  onChecklistToggle: (key: 'conceptsArranged' | 'pyqChecked' | 'cloVerified') => void;
}

export const SprintBlock: React.FC<SprintBlockProps> = ({
  blockNumber,
  coverage,
  isActive,
  isCompleted,
  timerSeconds,
  onStart,
  onMarkDone,
  accentColor = '#F59E0B',
  checklistState,
  onChecklistToggle,
}) => {
  const handleCheckToggle = async (key: 'conceptsArranged' | 'pyqChecked' | 'cloVerified') => {
    await Haptics.selectionAsync();
    onChecklistToggle(key);
  };

  if (isCompleted) {
    return (
      <View style={[styles.block, styles.blockCompleted]}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockNumberDone}>Block {blockNumber}</Text>
          <Text style={[styles.checkmark, { color: '#22C55E' }]}>✓ LOCKED</Text>
        </View>
        <Text style={styles.coverageDone}>{coverage}</Text>
      </View>
    );
  }

  const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const ss = String(timerSeconds % 60).padStart(2, '0');

  return (
    <View style={[styles.block, isActive && { borderColor: accentColor }]}>
      <View style={styles.blockHeader}>
        <Text style={[styles.blockNumber, { color: accentColor }]}>Block {blockNumber}</Text>
        <Text style={styles.coverageLabel}>{coverage}</Text>
      </View>

      {isActive && (
        <>
          <Text style={[styles.timer, { color: accentColor }]}>{mm}:{ss}</Text>

          <View style={styles.checklist}>
            <CheckItem
              label="Concepts arranged by priority"
              checked={checklistState.conceptsArranged}
              onToggle={() => handleCheckToggle('conceptsArranged')}
              color={accentColor}
            />
            <CheckItem
              label="PYQ checked ✓"
              checked={checklistState.pyqChecked}
              onToggle={() => handleCheckToggle('pyqChecked')}
              color={accentColor}
            />
            <CheckItem
              label="CLO verified ✓"
              checked={checklistState.cloVerified}
              onToggle={() => handleCheckToggle('cloVerified')}
              color={accentColor}
            />
          </View>

          <View style={styles.pyqBanner}>
            <Text style={styles.pyqText}>📌 Always check PYQs before moving to next block.</Text>
          </View>

          <TouchableOpacity
            style={[styles.doneBtn, { backgroundColor: accentColor }]}
            onPress={onMarkDone}
          >
            <Text style={styles.doneBtnText}>MARK DONE</Text>
          </TouchableOpacity>
        </>
      )}

      {!isActive && (
        <TouchableOpacity
          style={[styles.startBtn, { borderColor: accentColor }]}
          onPress={onStart}
        >
          <Text style={[styles.startBtnText, { color: accentColor }]}>START BLOCK</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const CheckItem: React.FC<{
  label: string;
  checked: boolean;
  onToggle: () => void;
  color: string;
}> = ({ label, checked, onToggle, color }) => (
  <TouchableOpacity style={styles.checkRow} onPress={onToggle}>
    <View style={[styles.checkbox, checked && { backgroundColor: color, borderColor: color }]}>
      {checked && <Text style={styles.checkboxMark}>✓</Text>}
    </View>
    <Text style={[styles.checkLabel, checked && styles.checkLabelDone]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  block: {
    backgroundColor: '#111118',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  blockCompleted: {
    borderColor: '#22C55E',
    opacity: 0.6,
  },
  blockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  blockNumber: {
    fontSize: 16,
    fontWeight: '700',
  },
  blockNumberDone: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
  },
  coverageLabel: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  coverageDone: {
    color: '#4B5563',
    fontSize: 13,
  },
  checkmark: {
    fontSize: 13,
    fontWeight: '700',
  },
  timer: {
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
    marginVertical: 12,
  },
  checklist: {
    gap: 10,
    marginBottom: 12,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxMark: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  checkLabel: {
    color: '#D1D5DB',
    fontSize: 13,
  },
  checkLabelDone: {
    color: '#6B7280',
    textDecorationLine: 'line-through',
  },
  pyqBanner: {
    backgroundColor: '#1F2937',
    borderRadius: 6,
    padding: 8,
    marginBottom: 12,
  },
  pyqText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  startBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  startBtnText: {
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 1,
  },
  doneBtn: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  doneBtnText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 1,
  },
});
