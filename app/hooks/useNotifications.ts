import { useEffect } from 'react';
import {
  requestNotificationPermissions,
  schedulePhaseNotifications,
} from '../services/notificationService';
import { useTimeContext } from '../context/TimeContext';

export const useNotifications = (): void => {
  const { dayType } = useTimeContext();

  useEffect(() => {
    const init = async () => {
      const granted = await requestNotificationPermissions();
      if (granted && dayType) {
        await schedulePhaseNotifications(dayType);
      }
    };
    init();
  }, [dayType]);
};
