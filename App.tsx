import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { TimeContextProvider } from './app/context/TimeContext';
import { ScheduleContextProvider } from './app/context/ScheduleContext';
import { AIContextProvider } from './app/context/AIContext';
import { AppNavigator } from './app/AppNavigator';
import { useNotifications } from './app/hooks/useNotifications';

const AppWithNotifications: React.FC = () => {
  useNotifications();
  return <AppNavigator />;
};

export default function App() {
  return (
    <TimeContextProvider>
      <ScheduleContextProvider>
        <AIContextProvider>
          <StatusBar style="light" />
          <AppWithNotifications />
        </AIContextProvider>
      </ScheduleContextProvider>
    </TimeContextProvider>
  );
}
