import { useState } from 'react';
import { GrowthData, GrowthStageID } from '../../types';
import { RICE_STAGES } from '../../constants/constants';

const DEFAULT_GROWTH: GrowthData = {
  currentDay: 0,
  stageLabel: 'ระยะแตกกอ (Tillering)',
  stageId: 'tillering',
  progress: 0.4,
};

export const useGrowthSimulation = () => {
  const [growth, setGrowth] = useState<GrowthData>(DEFAULT_GROWTH);

  const updateGrowth = () => {
    setGrowth((prev) => {
      let nextDay = prev.currentDay + 1;
      // วนลูปกลับมาวันแรกถ้าเกิน 120 วัน
      if (nextDay > 120) nextDay = 1;

      const stage =
        RICE_STAGES.find((s) => nextDay >= s.days[0] && nextDay <= s.days[1]) || RICE_STAGES[0];

      return {
        currentDay: nextDay,
        stageLabel: stage.label,
        stageId: stage.id as GrowthStageID,
        progress: nextDay / 120,
      };
    });
  };

  return { growth, updateGrowth };
};