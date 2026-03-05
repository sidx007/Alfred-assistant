import { useTimeContext } from '../context/TimeContext';
import { Phase } from '../constants/phases';

export const useCurrentPhase = (): Phase => {
  const { phase } = useTimeContext();
  return phase;
};
