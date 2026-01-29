
import { z } from "zod";

// Recipe Step Schema
export const RecipeStepSchema = z.object({
  order: z.number().int().positive(),
  instruction: z.string().min(1),
  duration: z.number().optional(),
  temperature: z.number().optional(),
});

// Recipe Schema
export const RecipeSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(200),
  waxType: z.enum(["soy", "paraffin", "beeswax", "coconut", "palm", "gel"]),
  containerSize: z.number().positive(),
  scentName: z.string().min(1).max(100),
  scentLoad: z.number().min(0).max(20),
  quantity: z.number().int().positive().max(50),
  units: z.enum(["metric", "imperial"]),
  waxAmount: z.number().positive(),
  scentAmount: z.number().nonnegative(),
  wickSize: z.string().min(1).max(50),
  meltTemp: z.number().positive(),
  pourTemp: z.number().positive(),
  steps: z.array(RecipeStepSchema),
  createdAt: z.number(),
  updatedAt: z.number(),
  favorite: z.boolean(),
  completed: z.boolean(),
  vibe: z.string().max(200).optional(),
  notes: z.string().max(1000).optional(),
});

// Gemini API Response Schema
export const GeminiRecipeResponseSchema = z.object({
  name: z.string(),
  waxAmount: z.number(),
  scentAmount: z.number(),
  wickSize: z.string(),
  meltTemp: z.number(),
  pourTemp: z.number(),
  steps: z.array(RecipeStepSchema),
});

// Volume Estimate Schema (for container volume estimation)
export const VolumeEstimateSchema = z.object({
  volumeMl: z.number().int().positive(),
  confidence: z.enum(["high", "medium", "low"]).optional(),
});

// App Settings Schema
export const AppSettingsSchema = z.object({
  units: z.enum(["metric", "imperial"]),
  theme: z.enum(["light", "dark", "auto"]),
  maxSavedRecipes: z.number().int().positive(),
});

// App State Schema
export const AppStateSchema = z.object({
  recipes: z.array(RecipeSchema),
  currentRecipe: RecipeSchema.nullable(),
  settings: AppSettingsSchema,
});

// Type exports (inferred from schemas)
export type Recipe = z.infer<typeof RecipeSchema>;
export type RecipeStep = z.infer<typeof RecipeStepSchema>;
export type GeminiRecipeResponse = z.infer<typeof GeminiRecipeResponseSchema>;
export type VolumeEstimate = z.infer<typeof VolumeEstimateSchema>;
export type AppSettings = z.infer<typeof AppSettingsSchema>;
export type AppState = z.infer<typeof AppStateSchema>;


