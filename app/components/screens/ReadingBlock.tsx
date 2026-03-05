import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { PhaseHeader } from '../shared/PhaseHeader';

const READING_SECONDS = 30 * 60; // 30 minutes

const READING_OPTIONS = [
  { id: 'odyssey', label: 'Continue: The Odyssey', icon: '📖' },
  { id: 'alexander', label: 'Watch: Alexander the Great Documentary', icon: '🎬' },
  { id: 'napoleon', label: 'Watch: Napoleon Documentary', icon: '⚔️' },
];

export const ReadingBlock: React.FC = () => {
  const { todaySchedule, updateDailyLog } = useScheduleContext();
  const [selected, setSelected] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(READING_SECONDS);
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleStart = () => {
    if (!selected) return;
    setStarted(true);
    timerRef.current = setInterval(() => {
      setRemaining((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current!);
          handleDone();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  const handleDone = async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setDone(true);
    await updateDailyLog({ reading_done: true });
  };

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
        phaseName="The Great Man Hour"
        accentColor="#F59E0B"
      />

      <View style={styles.content}>
        <Text style={styles.title}>30 Minutes — Study a Great Man</Text>

        {!started ? (
          <>
            <View style={styles.options}>
              {READING_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.id}
                  style={[styles.optionCard, selected === opt.id && styles.optionSelected]}
                  onPress={() => setSelected(opt.id)}
                >
                  <Text style={styles.optionIcon}>{opt.icon}</Text>
                  <Text style={[styles.optionLabel, selected === opt.id && styles.optionLabelSelected]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.startBtn, !selected && styles.startBtnDisabled]}
              onPress={handleStart}
              disabled={!selected}
            >
              <Text style={styles.startBtnText}>BEGIN</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={[styles.timer, done && styles.timerDone]}>{done ? '✓ COMPLETE' : `${mm}:${ss}`}</Text>

            <Text style={styles.notesLabel}>Key Takeaways</Text>
            <TextInput
              style={styles.notesInput}
              value={notes}
              onChangeText={setNotes}
              placeholder="Write what resonated..."
              placeholderTextColor="#4B5563"
              multiline
              numberOfLines={6}
              editable={!done}
            />

            {!done && (
              <TouchableOpacity style={styles.doneBtn} onPress={handleDone}>
                <Text style={styles.doneBtnText}>SAVE & DONE</Text>
              </TouchableOpacity>
            )}

            {done && (
              <View style={styles.savedBanner}>
                <Text style={styles.savedText}>Notes saved. Wind down until Sprint 1.</Text>
              </View>
            )}
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  content: { flex: 1, padding: 20 },
  title: {
    color: '#F59E0B',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: 0.5,
  },
  options: { gap: 12, marginBottom: 24 },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111118',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    gap: 12,
  },
  optionSelected: { borderColor: '#F59E0B' },
  optionIcon: { fontSize: 20 },
  optionLabel: { color: '#9CA3AF', fontSize: 15, flex: 1 },
  optionLabelSelected: { color: '#F9FAFB', fontWeight: '600' },
  startBtn: {
    backgroundColor: '#F59E0B',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  startBtnDisabled: { backgroundColor: '#374151' },
  startBtnText: { color: '#000', fontWeight: '800', fontSize: 16, letterSpacing: 2 },
  timer: {
    color: '#F59E0B',
    fontSize: 72,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 4,
    fontVariant: ['tabular-nums'],
    marginBottom: 32,
  },
  timerDone: { color: '#22C55E', fontSize: 40 },
  notesLabel: { color: '#6B7280', fontSize: 13, marginBottom: 8, letterSpacing: 1 },
  notesInput: {
    backgroundColor: '#111118',
    borderRadius: 10,
    padding: 14,
    color: '#F9FAFB',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#1F2937',
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  doneBtn: {
    backgroundColor: '#F59E0B',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  doneBtnText: { color: '#000', fontWeight: '800', fontSize: 14, letterSpacing: 2 },
  savedBanner: {
    backgroundColor: '#052E16',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  savedText: { color: '#22C55E', fontWeight: '600', fontSize: 14 },
});
