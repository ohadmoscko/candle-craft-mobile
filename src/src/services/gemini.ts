// Candle-Craft MVP - AI Service (Gemini)
// Simplified from 400+ lines to ~200 lines
// Removed: Agent system integration, complex prompt chaining, premium gating

import { CandleRecipe, WaxType, UnitSystem } from "../types";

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

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent";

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
    throw new Error("DEMO_MODE: No API key configured");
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
  units: UnitSystem = "imperial"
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
  "steps": [
    {"order": number, "instruction": "string", "duration": number, "temperature": number}
  ]
}`;

  const prompt = `Create a candle recipe with these specifications:
- Wax: ${waxType}
- Container: ${containerSize} ${units === "metric" ? "ml" : "oz"}
- Quantity: ${quantity} candle(s)
- Scent: ${cleanScent}
${cleanVibe ? `- Vibe/Intention: ${cleanVibe}` : ""}
- Units: ${units}

Return ONLY the JSON, no markdown formatting.`;

  try {
    const response = await callGemini(prompt, systemInstruction);

    // Parse JSON (strip markdown if present)
    const jsonText = response.replace(/```json\n?|\n?```/g, "").trim();
    const parsed = JSON.parse(jsonText);

    // Build complete recipe
    return {
      id: crypto.randomUUID(),
      name: parsed.name || `${waxType} candle with ${cleanScent}`,
      waxType,
      containerSize,
      scentName: cleanScent,
      scentLoad: 8, // Standard 8% for most waxes
      quantity,
      units,
      waxAmount: parsed.waxAmount,
      scentAmount: parsed.scentAmount,
      wickSize: parsed.wickSize,
      meltTemp: parsed.meltTemp,
      pourTemp: parsed.pourTemp,
      steps: parsed.steps || [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      favorite: false,
      completed: false,
      vibe: cleanVibe || undefined,
    };
  } catch (error) {
    console.error("AI generation failed, using fallback:", error);
    return generateFallbackRecipe(waxType, containerSize, quantity, cleanScent, units);
  }
}

// === TROUBLESHOOTING ===

export async function troubleshootCandle(
  description: string,
  contextRecipe?: CandleRecipe | null,
  imageFile?: File
): Promise<string> {
  rateLimiter.check();

  const cleanDescription = sanitizeInput(description, 1000);

  const systemInstruction = `You are a candle troubleshooting expert. Diagnose problems and provide actionable solutions.
${contextRecipe ? `Context: User is working with ${contextRecipe.waxType} wax, ${contextRecipe.scentName} scent, poured at ${contextRecipe.pourTemp}°.` : ""}
Keep responses under 200 words. Be encouraging and practical.`;

  const prompt = imageFile
    ? `I'm having this problem with my candle: ${cleanDescription}\n\nI've attached a photo. What's wrong and how do I fix it?`
    : `Problem with my candle: ${cleanDescription}\n\nWhat's the likely cause and solution?`;

  try {
    let imageParts: GenerativePart[] | undefined;

    // Convert image file to Gemini format if provided
    if (imageFile) {
      const imagePart = await fileToGenerativePart(imageFile);
      imageParts = [imagePart];
    }

    const response = await callGemini(prompt, systemInstruction, imageParts);
    return response;
  } catch (error) {
    console.error("Troubleshooting failed:", error);
    return generateFallbackTroubleshooting(cleanDescription);
  }
}

// === FALLBACK DATA (when API fails) ===

function generateFallbackRecipe(
  waxType: WaxType,
  containerSize: number,
  quantity: number,
  scent: string,
  units: UnitSystem
): CandleRecipe {
  // Simple calculation based on standard ratios
  const waxAmount = containerSize * 0.8 * quantity; // 80% fill
  const scentAmount = waxAmount * 0.08; // 8% scent load

  return {
    id: crypto.randomUUID(),
    name: `${waxType.charAt(0).toUpperCase() + waxType.slice(1)} Candle - ${scent}`,
    waxType,
    containerSize,
    scentName: scent,
    scentLoad: 8,
    quantity,
    units,
    waxAmount: Math.round(waxAmount * 10) / 10,
    scentAmount: Math.round(scentAmount * 10) / 10,
    wickSize: "CD-10",
    meltTemp: 185,
    pourTemp: 165,
    steps: [
      { order: 1, instruction: "Prepare containers and wicks", duration: 5 },
      { order: 2, instruction: "Melt wax to 185°F", duration: 15, temperature: 185 },
      { order: 3, instruction: "Add scent at 165°F", duration: 2, temperature: 165 },
      { order: 4, instruction: "Pour into containers", duration: 5, temperature: 165 },
      { order: 5, instruction: "Let cool for 24 hours", duration: 1440 },
    ],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    favorite: false,
    completed: false,
  };
}

function generateFallbackTroubleshooting(description: string): string {
  const lower = description.toLowerCase();

  if (lower.includes("tunnel") || lower.includes("hole")) {
    return "Tunneling is usually caused by a wick that's too small. Try going up one wick size (e.g., CD-10 → CD-12). Also ensure your first burn lasts long enough for the wax to melt to the edges.";
  }

  if (lower.includes("sink") || lower.includes("dip")) {
    return "Sinkholes happen when wax cools too quickly. Pour at a lower temperature (try 160°F instead of 180°F) and avoid drafts. You can also poke relief holes while the wax is still soft.";
  }

  if (lower.includes("crack")) {
    return "Cracks form from rapid cooling or pouring too hot. Lower your pour temperature by 10-15°F and let candles cool slowly at room temperature (not in the fridge).";
  }

  if (lower.includes("wet") || lower.includes("sweat")) {
    return "Sweating is caused by temperature changes or too much fragrance oil. Store candles at a consistent temperature and reduce fragrance load to 6-7% if using more than 8%.";
  }

  return "Based on your description, I'd recommend checking your wick size and pour temperature first. Most issues stem from these two factors. Need more specific help? Try uploading a photo!";
}

// === EXPORTS ===

export { callGemini };
