import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const requestNotificationPermissions = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('protocol', {
      name: 'PROTOCOL',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#3B82F6',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
};

export const schedulePhaseNotifications = async (dayType: 'gym' | 'run' | 'rest'): Promise<void> => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const today = new Date();
  const makeTime = (h: number, m: number): Date => {
    const d = new Date(today);
    d.setHours(h, m, 0, 0);
    return d;
  };

  const now = Date.now();

  const schedule: { time: Date; title: string; body: string }[] = [];

  if (dayType === 'gym') {
    schedule.push(
      { time: makeTime(5, 0), title: 'PROTOCOL', body: 'Wake up. First 100mg. The mission begins.' },
      { time: makeTime(5, 30), title: 'PROTOCOL', body: 'Phase 1 active. Workout begins. Move.' },
      { time: makeTime(7, 0), title: 'PROTOCOL', body: 'Crucible phase. 60 minutes. Bath + breakfast. Move fast.' },
      { time: makeTime(7, 15), title: 'PROTOCOL', body: '45 minutes left in Crucible. Are you moving?' },
      { time: makeTime(7, 45), title: 'PROTOCOL', body: '15 minutes. MOVE.' }
    );
  } else if (dayType === 'run') {
    schedule.push(
      { time: makeTime(6, 0), title: 'PROTOCOL', body: 'Wake up. First 100mg. Run day begins.' },
      { time: makeTime(6, 30), title: 'PROTOCOL', body: 'Phase 1 active. The run starts NOW.' },
      { time: makeTime(7, 15), title: 'PROTOCOL', body: 'Crucible phase. Bath + breakfast. 60 minutes.' }
    );
  } else {
    schedule.push(
      { time: makeTime(8, 0), title: 'PROTOCOL', body: 'Rest day. Recovery is part of the mission.' }
    );
  }

  // Shared notifications
  schedule.push(
    { time: makeTime(9, 0), title: 'PROTOCOL', body: 'Sprint 1 begins. Close everything else.' },
    { time: makeTime(13, 50), title: 'PROTOCOL', body: 'Sprint 1 ends in 10 minutes. Lunch incoming.' },
    { time: makeTime(14, 30), title: 'PROTOCOL', body: 'Close all devices. Power nap. 60 minutes.' },
    { time: makeTime(15, 30), title: 'PROTOCOL', body: 'System rebooted. Sprint 2 starts NOW.' },
    { time: makeTime(20, 30), title: 'PROTOCOL', body: 'Sprint 2 complete. Dinner. 30 minutes.' },
    { time: makeTime(21, 0), title: 'PROTOCOL', body: 'Day called. Night debrief. Switch off.' },
    { time: makeTime(21, 10), title: 'PROTOCOL', body: 'Devices off. Internet off. Sleep.' },
    { time: makeTime(21, 20), title: 'PROTOCOL', body: 'Devices off. Internet off. Sleep.' },
    { time: makeTime(21, 30), title: 'PROTOCOL', body: 'Internet off. Sleep is the compound interest of recovery.' }
  );

  for (const item of schedule) {
    if (item.time.getTime() > now) {
      await Notifications.scheduleNotificationAsync({
        content: { title: item.title, body: item.body, sound: true },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: item.time },
      });
    }
  }
};

export const sendImmediateNotification = async (title: string, body: string): Promise<void> => {
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: null,
  });
};
