// Candle-Craft MVP - Core Type Definitions
// Simplified from original 300+ lines to essentials only

export type UnitSystem = "metric" | "imperial";

export type WaxType =
  | "soy"
  | "paraffin"
  | "beeswax"
  | "coconut"
  | "palm"
  | "gel";

export interface CandleRecipe {
  id: string;
  name: string;
  waxType: WaxType;
  containerSize: number; // in ml or oz depending on units
  scentName: string;
  scentLoad: number; // percentage (e.g., 8 for 8%)
  quantity: number; // number of candles
  units: UnitSystem;
  
  // Calculated values (from AI)
  waxAmount: number;
  scentAmount: number;
  wickSize: string;
  meltTemp: number; // in °F or °C
  pourTemp: number;
  
  // Steps
  steps: RecipeStep[];
  
  // Metadata
  createdAt: number;
  updatedAt: number;
  favorite: boolean;
  completed: boolean;
  
  // Optional
  vibe?: string; // User's mood/intention for the candle
  notes?: string;
}

export interface RecipeStep {
  order: number;
  instruction: string;
  duration?: number; // in minutes
  temperature?: number;
}

export interface AppSettings {
  units: UnitSystem;
  theme: "light" | "dark" | "auto";
  maxSavedRecipes: number; // Limit to prevent localStorage overflow
}

export interface AppState {
  recipes: CandleRecipe[];
  currentRecipe: CandleRecipe | null;
  settings: AppSettings;
}

export interface TroubleshootRequest {
  description: string;
  imageBase64?: string;
  recipe?: CandleRecipe | null;
}

export interface TroubleshootResponse {
  diagnosis: string;
  solution: string;
  confidence: "high" | "medium" | "low";
}

// Gemini API response types
export interface GeminiRecipeResponse {
  name: string;
  waxAmount: number;
  scentAmount: number;
  wickSize: string;
  meltTemp: number;
  pourTemp: number;
  steps: RecipeStep[];
}

// Error types
export type AppError = 
  | "STORAGE_FULL"
  | "AI_API_ERROR" 
  | "INVALID_INPUT"
  | "NETWORK_ERROR"
  | "UNKNOWN_ERROR";

export interface ErrorState {
  type: AppError;
  message: string;
  timestamp: number;
}
