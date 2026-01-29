export const WAX_DENSITY = 0.86; // g/ml
export const FO_LOAD_DEFAULT = 0.08; // 8%

export interface CandleCalculation {
  waxWeight: number;
  foWeight: number;
  totalWeight: number;
}

export const calculateCandle = (
  containerVolumeMl: number,
  foPercentage: number = FO_LOAD_DEFAULT,
  count: number = 1
): CandleCalculation => {
  const singleCandleTotalWeight = containerVolumeMl * WAX_DENSITY;
  const loadFactor = 1 + foPercentage;
  const singleWaxWeight = singleCandleTotalWeight / loadFactor;
  const singleFoWeight = singleCandleTotalWeight - singleWaxWeight;

  return {
    waxWeight: Number((singleWaxWeight * count).toFixed(1)),
    foWeight: Number((singleFoWeight * count).toFixed(1)),
    totalWeight: Number((singleCandleTotalWeight * count).toFixed(1)),
  };
};