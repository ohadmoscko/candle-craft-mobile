import { create } from 'zustand';
import { calculateCandle, CandleCalculation } from './waxPhysics';

interface CalculatorState {
  containerVolume: number;
  foPercentage: number;
  candleCount: number;
  result: CandleCalculation;
  setContainerVolume: (vol: number) => void;
  setFoPercentage: (percent: number) => void;
  setCandleCount: (count: number) => void;
}

export const useCandleStore = create<CalculatorState>((set, get) => ({
  containerVolume: 200,
  foPercentage: 8,
  candleCount: 1,
  result: calculateCandle(200, 0.08, 1),

  setContainerVolume: (vol) => {
    const { foPercentage, candleCount } = get();
    set({ containerVolume: vol, result: calculateCandle(vol, foPercentage / 100, candleCount) });
  },
  setFoPercentage: (percent) => {
    const { containerVolume, candleCount } = get();
    set({ foPercentage: percent, result: calculateCandle(containerVolume, percent / 100, candleCount) });
  },
  setCandleCount: (count) => {
    const { containerVolume, foPercentage } = get();
    set({ candleCount: count, result: calculateCandle(containerVolume, foPercentage / 100, count) });
  },
}));