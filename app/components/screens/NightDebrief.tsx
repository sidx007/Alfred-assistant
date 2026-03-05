import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useScheduleContext } from '../../context/ScheduleContext';
import { useAIContext } from '../../context/AIContext';
import { PhaseHeader } from '../shared/PhaseHeader';
import { isNetworkConnected } from '../../utils/networkCheck';

export const NightDebrief: React.FC = () => {
  const { todaySchedule, dailyLog, updateDailyLog } = useScheduleContext();
  const { debriefText, isGeneratingDebrief, generateDebrief } = useAIContext();
  const [networkWarning, setNetworkWarning] = useState(false);

  useEffect(() => {
    if (dailyLog && !debriefText && !dailyLog.ai_debrief_text) {
      generateDebrief(dailyLog).then(async (text) => {
        await updateDailyLog({ ai_debrief_text: text });
      });
    }

    const checkNetwork = async () => {
      const connected = await isNetworkConnected();
      setNetworkWarning(connected);
    };
    const networkInterval = setInterval(checkNetwork, 30000);
    checkNetwork();
    return () => clearInterval(networkInterval);
  }, [dailyLog]);

  const displayDebrief = debriefText ?? dailyLog?.ai_debrief_text ?? null;

  const dateStr = todaySchedule
    ? `${todaySchedule.day}, ${todaySchedule.date}`
    : new Date().toDateString();

  const accentColor = '#991B1B';

  return (
    <SafeAreaView style={styles.container}>
      <PhaseHeader
        date={dateStr}
        sprintDay={todaySchedule?.sprint_day ?? 1}
        phaseName="Night Debrief"
        accentColor={accentColor}
      />

      {networkWarning && (
        <View style={styles.networkBanner}>
          <Text style={styles.networkText}>
            Your WiFi is on. Turn it off. Sleep is the compound interest of recovery.
          </Text>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.title, { color: accentColor }]}>DAY COMPLETE</Text>

        {/* Debrief Text */}
        <View style={styles.debriefContainer}>
          {isGeneratingDebrief && !displayDebrief ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={accentColor} />
              <Text style={styles.loadingText}>Generating debrief...</Text>
            </View>
          ) : (
            <Text style={styles.debriefText}>{displayDebrief ?? 'Day logged.'}</Text>
          )}
        </View>

        {/* Stats */}
        {dailyLog && (
          <View style={styles.statsCard}>
            <StatRow label="Workout" value={dailyLog.workout_completed ? '✓ Complete' : '✗ Skipped'} success={dailyLog.workout_completed} />
            <StatRow label="Sprint 1" value={`${dailyLog.sprint_1_blocks_done ?? 0}/5 blocks`} success={(dailyLog.sprint_1_blocks_done ?? 0) > 0} />
            <StatRow label="Sprint 2" value={`${dailyLog.sprint_2_blocks_done ?? 0}/5 blocks`} success={(dailyLog.sprint_2_blocks_done ?? 0) > 0} />
            <StatRow label="Reading" value={dailyLog.reading_done ? '✓ Done' : '✗ Skipped'} success={dailyLog.reading_done} />
            {dailyLog.run_time_seconds && (
              <StatRow label="Run Time" value={`${Math.floor(dailyLog.run_time_seconds / 60)}:${String(dailyLog.run_time_seconds % 60).padStart(2, '0')}`} success />
            )}
          </View>
        )}

        {/* Shutdown Banner */}
        <View style={[styles.shutdownBanner, { borderColor: accentColor }]}>
          <Text style={[styles.shutdownText, { color: accentColor }]}>
            SWITCH OFF ALL DEVICES NOW
          </Text>
          <Text style={styles.shutdownSub}>Sleep is the mission.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const StatRow: React.FC<{ label: string; value: string; success: boolean }> = ({ label, value, success }) => (
  <View style={styles.statRow}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={[styles.statValue, { color: success ? '#22C55E' : '#EF4444' }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  networkBanner: {
    backgroundColor: '#450A0A',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#991B1B',
  },
  networkText: {
    color: '#FCA5A5',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  scroll: { padding: 20, paddingBottom: 40 },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: 24,
  },
  debriefContainer: {
    backgroundColor: '#111118',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2937',
    minHeight: 80,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: { color: '#6B7280', fontSize: 14 },
  debriefText: {
    color: '#D1D5DB',
    fontSize: 15,
    lineHeight: 24,
  },
  statsCard: {
    backgroundColor: '#111118',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2937',
    gap: 10,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLabel: { color: '#6B7280', fontSize: 14 },
  statValue: { fontSize: 14, fontWeight: '600' },
  shutdownBanner: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 6,
  },
  shutdownText: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
  },
  shutdownSub: {
    color: '#6B7280',
    fontSize: 14,
  },
});
