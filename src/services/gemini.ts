// src/services/gemini.ts - AI Service for Candle Recipe Generation

import { CandleRecipe, WaxType, UnitSystem, ImageAnalysisResult } from "../types";
import Constants from 'expo-constants';

// Simple rate limiter
class RateLimiter {
  private requests: number[] = [];
  private readonly maxRequests = 10;
  private readonly windowMs = 60000; // 1 minute

  check(): void {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.windowMs);

    if (this.requests.length >= this.maxRequests) {
      throw new Error("Too many requests. Please wait a minute.");
    }

    this.requests.push(now);
  }
}

const rateLimiter = new RateLimiter();

// Input sanitization
function sanitizeInput(input: string, maxLength: number = 500): string {
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, ""); // Basic XSS prevention
}

// === GEMINI API CLIENT ===

// Get API key from environment variables
const API_KEY = Constants.expoConfig?.extra?.geminiApiKey || process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const API_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";

// Helper function to convert File to Gemini API format
async function fileToGenerativePart(file: File): Promise<{
  inlineData: { data: string; mimeType: string };
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(",")[1]; // Remove data URL prefix
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

interface GenerativePart {
  text?: string;
  inlineData?: { data: string; mimeType: string };
}

async function callGemini(
  prompt: string,
  systemInstruction?: string,
  imageParts?: GenerativePart[]
): Promise<string> {
  if (!API_KEY) {
    console.warn("DEMO_MODE: No API key configured. Using mock data.");
    throw new Error("DEMO_MODE: No API key configured. Please add EXPO_PUBLIC_GEMINI_API_KEY to your .env file");
  }

  // Build parts array - start with text prompt
  const parts: GenerativePart[] = [{ text: prompt }];

  // Add image parts if provided
  if (imageParts && imageParts.length > 0) {
    parts.push(...imageParts);
  }

  const response = await fetch(`${API_URL}?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      systemInstruction: systemInstruction
        ? { parts: [{ text: systemInstruction }] }
        : undefined,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Gemini API error: ${error}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Empty response from AI");
  }

  return text;
}

// === RECIPE GENERATION ===

export async function generateRecipe(
  waxType: WaxType,
  containerSize: number,
  quantity: number,
  scent: string,
  vibe: string = "",
  units: UnitSystem = "metric"
): Promise<CandleRecipe> {
  rateLimiter.check();

  const cleanScent = sanitizeInput(scent, 100);
  const cleanVibe = sanitizeInput(vibe, 200);

  const systemInstruction = `You are an expert candle maker. Generate precise, safe candle recipes.
Always return valid JSON matching this schema:
{
  "name": "string",
  "waxAmount": number,
  "scentAmount": number,
  "wickSize": "string",
  "meltTemp": number,
  "pourTemp": number,
  "cureTime": number,
  "safety": ["array", "of", "strings"],
  "tips": ["array", "of", "strings"],
  "description": "string"
}`;

  const prompt = `Create a ${waxType} candle recipe for:
- Container size: ${containerSize}${units === "metric" ? "ml" : "oz"}
- Quantity: ${quantity} candles
- Scent: ${cleanScent}
- Style: ${cleanVibe || "classic"}

Provide exact measurements and professional tips.`;

  try {
    const response = await callGemini(prompt, systemInstruction);
    
    // Parse JSON from response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse recipe JSON");
    }
    
    const recipe = JSON.parse(jsonMatch[0]);
    
    return {
      ...recipe,
      waxType,
    };
  } catch (error) {
    console.error("Recipe generation error:", error);
    // Return a default recipe if API fails
    return getDefaultRecipe(waxType, containerSize, quantity, cleanScent, units);
  }
}

// === IMAGE ANALYSIS ===

export async function analyzeContainerImage(imageFile: File): Promise<ImageAnalysisResult> {
  rateLimiter.check();

  const systemInstruction = `You are an expert in candle making and container analysis.
Analyze the image and return valid JSON:
{
  "containerType": "string (jar/tin/vessel/etc)",
  "estimatedVolume": number (in ml),
  "suggestedWickSize": "small" | "medium" | "large" | "extra-large",
  "recommendations": ["array", "of", "strings"],
  "confidence": number (0-1)
}`;

  const prompt = `Analyze this candle container image:
1. Identify the container type
2. Estimate volume in ml
3. Suggest appropriate wick size
4. Provide professional recommendations
5. Rate your confidence (0-1)`;

  try {
    const imagePart = await fileToGenerativePart(imageFile);
    const response = await callGemini(prompt, systemInstruction, [imagePart]);
    
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse analysis JSON");
    }
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Image analysis error:", error);
    throw error;
  }
}

// === DEFAULT/FALLBACK RECIPE ===

function getDefaultRecipe(
  waxType: WaxType,
  containerSize: number,
  quantity: number,
  scent: string,
  units: UnitSystem
): CandleRecipe {
  const waxDensities: Record<WaxType, number> = {
    soy: 0.86,
    paraffin: 0.90,
    beeswax: 0.96,
    coconut: 0.92,
    palm: 0.88,
  };

  const density = waxDensities[waxType] || 0.86;
  const waxAmount = containerSize * density * quantity * 0.9; // 90% fill
  const scentAmount = waxAmount * 0.08; // 8% fragrance load

  return {
    name: `${scent} ${waxType} Candle`,
    waxType,
    waxAmount: Math.round(waxAmount),
    scentAmount: Math.round(scentAmount * 10) / 10,
    wickSize: containerSize < 200 ? "small" : containerSize < 400 ? "medium" : "large",
    meltTemp: waxType === "soy" ? 185 : waxType === "beeswax" ? 185 : 180,
    pourTemp: waxType === "soy" ? 135 : waxType === "beeswax" ? 155 : 140,
    cureTime: waxType === "soy" ? 14 : waxType === "paraffin" ? 7 : 21,
    safety: [
      "Never leave burning candles unattended",
      "Keep away from children and pets",
      "Trim wick to 1/4 inch before each use",
      "Stop burning when 1/2 inch of wax remains",
    ],
    tips: [
      "Cure for recommended time for best scent throw",
      "Store in cool, dry place away from direct sunlight",
      "First burn should create full melt pool to prevent tunneling",
      `Use ${units === "metric" ? "metric" : "imperial"} measurements for accuracy`,
    ],
    description: `A beautiful handcrafted ${scent} scented candle made with premium ${waxType} wax.`,
  };
}

export default {
  generateRecipe,
  analyzeContainerImage,
};
