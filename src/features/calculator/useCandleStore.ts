// src/features/calculator/useCandleStore.ts

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateCandle, CandleCalculation, WAX_DENSITIES } from './waxPhysics';

interface CalculatorState {
  containerVolume: number;
  foPercentage: number;
  candleCount: number;
  unitSystem: 'metric' | 'imperial';
  result: CandleCalculation;
  // Actions
  setContainerVolume: (vol: number) => void;
  setFoPercentage: (percent: number) => void;
  setCandleCount: (count: number) => void;
  setUnitSystem: (unit: 'metric' | 'imperial') => void;
  reset: () => void;
}

export const useCandleStore = create<CalculatorState>()(
  persist(
    (set, get) => ({
      containerVolume: 200,
      foPercentage: 8,
      candleCount: 1,
      unitSystem: 'metric',
      result: calculateCandle(200, 0.08, 1),

      setContainerVolume: (vol) => {
        const { foPercentage, candleCount } = get();
        set({ 
          containerVolume: vol, 
          result: calculateCandle(vol, foPercentage / 100, candleCount) 
        });
      },
      setFoPercentage: (percent) => {
        const { containerVolume, candleCount } = get();
        set({ 
          foPercentage: percent, 
          result: calculateCandle(containerVolume, percent / 100, candleCount) 
        });
      },
      setCandleCount: (count) => {
        const { containerVolume, foPercentage } = get();
        set({ 
          candleCount: count, 
          result: calculateCandle(containerVolume, foPercentage / 100, count) 
        });
      },
      setUnitSystem: (unit) => set({ unitSystem: unit }),
      reset: () => set({ containerVolume: 200, foPercentage: 8, candleCount: 1 }),
    }),
    {
      name: 'candle-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);