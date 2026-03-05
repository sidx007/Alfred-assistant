import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useAIBriefing } from '../../hooks/useAIBriefing';
import { useScheduleContext } from '../../context/ScheduleContext';
import { useAIContext } from '../../context/AIContext';
import { ChatScreen } from '../shared/ChatScreen';
import { PhaseHeader } from '../shared/PhaseHeader';
import { WORKOUTS } from '../../constants/workouts';
import { getExamCountdownText } from '../../utils/timeUtils';

export const MorningBriefing: React.FC = () => {
  const { briefingText, isLoading } = useAIBriefing();
  const { todaySchedule } = useScheduleContext();
  const { chatMessages, isChatLoading, sendMessage, clearChat } = useAIContext();
  const [showChat, setShowChat] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [typewriterDone, setTypewriterDone] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (!briefingText) return;
    setDisplayedText('');
    setTypewriterDone(false);
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(briefingText.slice(0, i + 1));
      i++;
      if (i >= briefingText.length) {
        clearInterval(interval);
        setTypewriterDone(true);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [briefingText]);

  const workoutName = todaySchedule?.workout_id
    ? `${WORKOUTS[todaySchedule.workout_id]?.name} — ${WORKOUTS[todaySchedule.workout_id]?.subtitle}`
    : 'No workout today';

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  const examText = todaySchedule?.exam_name
    ? getExamCountdownText(todaySchedule.exam_name, todaySchedule.date)
    : 'No upcoming exam';

  const accentColor = '#3B82F6';

  const chatContext = todaySchedule
    ? `Today is Day ${todaySchedule.sprint_day} of 13. Day type: ${todaySchedule.type}. Workout: ${workoutName}. Subject: ${todaySchedule.subject_sprint_1}. Exam: ${examText}.`
    : '';

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="Morning Briefing"
        accentColor={accentColor}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* AI Briefing Paragraph */}
        <View style={styles.briefingContainer}>
          {isLoading && !briefingText ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={accentColor} />
              <Text style={styles.loadingText}>PROTOCOL generating briefing...</Text>
            </View>
          ) : (
            <Text style={styles.briefingText}>
              {displayedText}
              {!typewriterDone && <Text style={{ color: accentColor }}>|</Text>}
            </Text>
          )}
        </View>

        {/* Mission Card */}
        <View style={[styles.missionCard, { borderColor: accentColor }]}>
          <Text style={[styles.missionTitle, { color: accentColor }]}>TODAY'S MISSION</Text>
          <MissionRow label="Workout" value={workoutName} />
          <MissionRow label="Subject Sprint" value={todaySchedule?.subject_sprint_1 ?? '—'} />
          <MissionRow label="Exam" value={examText} />
          <MissionRow
            label="Caffeine Status"
            value={todaySchedule?.type !== 'rest' ? 'First 100mg — take it NOW' : 'As desired'}
          />
        </View>
      </ScrollView>

      {/* Chat Bar */}
      <TouchableOpacity
        style={[styles.chatTrigger, { borderColor: accentColor }]}
        onPress={() => setShowChat(true)}
      >
        <Text style={styles.chatTriggerText}>Ask PROTOCOL anything about today...</Text>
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

const MissionRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.missionRow}>
    <Text style={styles.missionLabel}>{label}</Text>
    <Text style={styles.missionValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { padding: 20, paddingBottom: 80 },
  briefingContainer: {
    marginBottom: 24,
    minHeight: 180,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#6B7280',
    fontSize: 14,
  },
  briefingText: {
    color: '#F9FAFB',
    fontSize: 17,
    lineHeight: 28,
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  missionCard: {
    backgroundColor: '#111118',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  missionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 4,
  },
  missionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  missionLabel: {
    color: '#6B7280',
    fontSize: 13,
    flex: 1,
  },
  missionValue: {
    color: '#F9FAFB',
    fontSize: 13,
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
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
  chatTriggerText: {
    color: '#4B5563',
    fontSize: 15,
    flex: 1,
  },
  chatIcon: {
    fontSize: 20,
    fontWeight: '700',
  },
});
