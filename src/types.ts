// src/types.ts - Type definitions for Candle Craft app

export type WaxType = 'soy' | 'paraffin' | 'beeswax' | 'coconut' | 'palm';

export type UnitSystem = 'metric' | 'imperial';

export type WickSize = 'small' | 'medium' | 'large' | 'extra-large';

export interface CandleRecipe {
  name: string;
  waxType: WaxType;
  waxAmount: number;
  scentAmount: number;
  wickSize: string;
  meltTemp: number;
  pourTemp: number;
  cureTime: number;
  safety: string[];
  tips: string[];
  description?: string;
}

export interface RecipeGenerationParams {
  waxType: WaxType;
  containerSize: number;
  quantity: number;
  scent: string;
  vibe?: string;
  units?: UnitSystem;
}

export interface ImageAnalysisResult {
  containerType: string;
  estimatedVolume: number;
  suggestedWickSize: WickSize;
  recommendations: string[];
  confidence: number;
}

export interface CandleCalculation {
  waxWeight: number;
  foWeight: number;
  totalWeight: number;
}

export interface StoredRecipe extends CandleRecipe {
  id: string;
  createdAt: number;
  favorite?: boolean;
}