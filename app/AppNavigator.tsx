import React from 'react';
import { useTimeContext } from './context/TimeContext';
import { MorningBriefing } from './components/screens/MorningBriefing';
import { WorkoutScreen } from './components/screens/WorkoutScreen';
import { RunScreen } from './components/screens/RunScreen';
import { TransitionCrucible } from './components/screens/TransitionCrucible';
import { ReadingBlock } from './components/screens/ReadingBlock';
import { StudySprint } from './components/screens/StudySprint';
import { LunchWindow } from './components/screens/LunchWindow';
import { PowerNap } from './components/screens/PowerNap';
import { DinnerWindow } from './components/screens/DinnerWindow';
import { NightDebrief } from './components/screens/NightDebrief';
import { FreeBlock } from './components/screens/FreeBlock';

export const AppNavigator: React.FC = () => {
  const { phase } = useTimeContext();

  switch (phase) {
    case 'morning_briefing':
      return <MorningBriefing />;
    case 'workout':
      return <WorkoutScreen />;
    case 'run':
      return <RunScreen />;
    case 'crucible':
      return <TransitionCrucible />;
    case 'reading':
      return <ReadingBlock />;
    case 'sprint_1':
      return <StudySprint sprintNumber={1} />;
    case 'lunch':
      return <LunchWindow />;
    case 'nap':
      return <PowerNap />;
    case 'sprint_2':
      return <StudySprint sprintNumber={2} />;
    case 'dinner':
      return <DinnerWindow />;
    case 'night_debrief':
      return <NightDebrief />;
    case 'free':
    default:
      return <FreeBlock />;
  }
};
