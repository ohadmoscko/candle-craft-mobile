export default {
  expo: {
    name: "Candle Craft",
    slug: "candle-craft-mobile",
    scheme: "candle-craft", // הוספנו את זה
    version: "1.0.0",
    extra: {
      geminiApiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
    },
  },
};