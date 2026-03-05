import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { useAIContext } from '../../context/AIContext';
import { PhaseHeader } from '../shared/PhaseHeader';
import { SprintBlock } from '../shared/SprintBlock';
import { ChatScreen } from '../shared/ChatScreen';

const SPRINT_BLOCKS = [
  { blockNumber: 1, coverage: 'Top 20% concepts', duration: 60 * 60 },
  { blockNumber: 2, coverage: 'Top 40% concepts', duration: 60 * 60 },
  { blockNumber: 3, coverage: 'Top 60% concepts', duration: 60 * 60 },
  { blockNumber: 4, coverage: 'Top 80% concepts', duration: 60 * 60 },
  { blockNumber: 5, coverage: 'Top 100% concepts', duration: 60 * 60 },
];

type SprintNum = 1 | 2;

interface StudySprintProps {
  sprintNumber?: SprintNum;
}

type ChecklistKey = 'conceptsArranged' | 'pyqChecked' | 'cloVerified';

interface BlockState {
  started: boolean;
  completed: boolean;
  timerSeconds: number;
  checklist: { conceptsArranged: boolean; pyqChecked: boolean; cloVerified: boolean };
}

export const StudySprint: React.FC<StudySprintProps> = ({ sprintNumber = 1 }) => {
  const { todaySchedule, updateDailyLog } = useScheduleContext();
  const { chatMessages, isChatLoading, sendMessage } = useAIContext();
  const [mode, setMode] = useState<'full' | 'half' | null>(null);
  const [blockStates, setBlockStates] = useState<BlockState[]>(
    SPRINT_BLOCKS.map(() => ({
      started: false,
      completed: false,
      timerSeconds: 60 * 60,
      checklist: { conceptsArranged: false, pyqChecked: false, cloVerified: false },
    }))
  );
  const [activeBlock, setActiveBlock] = useState<number | null>(null);
  const [showChat, setShowChat] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const subject = sprintNumber === 1
    ? todaySchedule?.subject_sprint_1 ?? 'Subject'
    : todaySchedule?.subject_sprint_2 ?? 'Subject';

  const accentColor = '#F59E0B';

  const maxBlocks = mode === 'half' ? 2 : 5;
  const visibleBlocks = SPRINT_BLOCKS.slice(0, maxBlocks);

  const handleStart = (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setActiveBlock(index);
    setBlockStates((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], started: true };
      return next;
    });
    timerRef.current = setInterval(() => {
      setBlockStates((prev) => {
        const next = [...prev];
        if (next[index].timerSeconds > 0) {
          next[index] = { ...next[index], timerSeconds: next[index].timerSeconds - 1 };
        }
        return next;
      });
    }, 1000);
  };

  const handleMarkDone = async (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setBlockStates((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], completed: true };
      return next;
    });
    setActiveBlock(null);

    const completedCount = blockStates.filter((b) => b.completed).length + 1;
    const allDone = completedCount >= maxBlocks;

    if (sprintNumber === 1) {
      await updateDailyLog({
        sprint_1_blocks_done: completedCount,
        sprint_1_completed: allDone,
      });
    } else {
      await updateDailyLog({
        sprint_2_blocks_done: completedCount,
        sprint_2_completed: allDone,
      });
    }
  };

  const handleChecklistToggle = (blockIndex: number, key: ChecklistKey) => {
    setBlockStates((prev) => {
      const next = [...prev];
      next[blockIndex] = {
        ...next[blockIndex],
        checklist: { ...next[blockIndex].checklist, [key]: !next[blockIndex].checklist[key] },
      };
      return next;
    });
  };

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  const chatContext = `Currently in Sprint ${sprintNumber}. Subject: ${subject}. Active block: ${activeBlock !== null ? activeBlock + 1 : 'none'}.`;

  const completedBlocks = blockStates.filter((b) => b.completed).length;
  const allComplete = completedBlocks >= maxBlocks;

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName={`Sprint ${sprintNumber}`}
        accentColor={accentColor}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.subject}>{subject}</Text>
        <Text style={styles.sprintLabel}>SPRINT {sprintNumber} — {sprintNumber === 1 ? '9:00 AM – 1:50 PM' : '3:30 PM – 8:30 PM'}</Text>

        {!mode && (
          <View style={styles.modeSelector}>
            <Text style={styles.modeTitle}>Select sprint mode:</Text>
            <TouchableOpacity style={[styles.modeBtn, { borderColor: accentColor }]} onPress={() => setMode('full')}>
              <Text style={[styles.modeBtnText, { color: accentColor }]}>FULL SPRINT (5 hours — 100% mastery)</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modeBtn, { borderColor: '#6B7280' }]} onPress={() => setMode('half')}>
              <Text style={[styles.modeBtnText, { color: '#9CA3AF' }]}>HALF SPRINT (2 hours — 50% mastery)</Text>
            </TouchableOpacity>
          </View>
        )}

        {mode && (
          <>
            {visibleBlocks.map((block, i) => (
              <SprintBlock
                key={block.blockNumber}
                blockNumber={block.blockNumber}
                coverage={block.coverage}
                isActive={activeBlock === i}
                isCompleted={blockStates[i].completed}
                timerSeconds={blockStates[i].timerSeconds}
                onStart={() => handleStart(i)}
                onMarkDone={() => handleMarkDone(i)}
                accentColor={accentColor}
                checklistState={blockStates[i].checklist}
                onChecklistToggle={(key) => handleChecklistToggle(i, key)}
              />
            ))}

            {allComplete && (
              <View style={styles.completeBanner}>
                <Text style={styles.completeText}>✓ SPRINT {sprintNumber} COMPLETE</Text>
                <Text style={styles.completeSubtext}>{completedBlocks} blocks mastered.</Text>
              </View>
            )}
          </>
        )}
      </ScrollView>

      <TouchableOpacity
        style={[styles.chatTrigger, { borderColor: accentColor }]}
        onPress={() => setShowChat(true)}
      >
        <Text style={styles.chatTriggerText}>Ask about {subject}...</Text>
        <Text style={[styles.chatIcon, { color: accentColor }]}>↑</Text>
      </TouchableOpacity>

      <Modal visible={showChat} animationType="slide" presentationStyle="pageSheet">
        <ChatScreen
          messages={chatMessages}
          isLoading={isChatLoading}
          accentColor={accentColor}
          onSend={(msg) => sendMessage(msg, chatContext)}
          onClose={() => setShowChat(false)}
        />
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { padding: 16, paddingBottom: 80 },
  subject: {
    color: '#F9FAFB',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  sprintLabel: {
    color: '#6B7280',
    fontSize: 13,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  modeSelector: { gap: 12, marginBottom: 20 },
  modeTitle: { color: '#9CA3AF', fontSize: 14, marginBottom: 4 },
  modeBtn: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  modeBtnText: { fontWeight: '700', fontSize: 14, letterSpacing: 0.5 },
  completeBanner: {
    backgroundColor: '#052E16',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  completeText: {
    color: '#22C55E',
    fontWeight: '800',
    fontSize: 18,
    letterSpacing: 2,
  },
  completeSubtext: {
    color: '#4B5563',
    fontSize: 13,
    marginTop: 4,
  },
  chatTrigger: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#111118',
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  chatTriggerText: { color: '#4B5563', fontSize: 15, flex: 1 },
  chatIcon: { fontSize: 20, fontWeight: '700' },
});
