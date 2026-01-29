// src/features/calculator/waxPhysics.ts

export const WAX_DENSITIES = {
  SOY: 0.86,
  PARAFFIN: 0.90,
  BEESWAX: 0.95,
  DEFAULT: 0.86
};

export type UnitSystem = 'metric' | 'imperial';

export interface CandleCalculation {
  waxWeight: number;
  foWeight: number;
  totalWeight: number;
}

/**
 * נוסחת חישוב מקצועית של נרות:
 * Total Mass = Volume * Density
 * Wax Mass = Total Mass / (1 + FO%)
 * FO Mass = Total Mass - Wax Mass
 */
export const calculateCandle = (
  containerVolume: number, // ב-ml או oz
  foPercentage: number,    // למשל 0.08 (שזה 8%)
  count: number = 1,
  density: number = WAX_DENSITIES.DEFAULT
): CandleCalculation => {
  const totalMass = containerVolume * density;
  const waxMass = totalMass / (1 + foPercentage);
  const foMass = totalMass - waxMass;

  return {
    waxWeight: Number((waxMass * count).toFixed(2)),
    foWeight: Number((foMass * count).toFixed(2)),
    totalWeight: Number((totalMass * count).toFixed(2)),
  };
};