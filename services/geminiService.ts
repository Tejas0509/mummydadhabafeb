
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMealRecommendation = async (mood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is feeling "${mood}". Suggest a home-cooked Indian meal from a Dhaba that would fit this mood. Keep it under 50 words and friendly, like a "Mom's" suggestion.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Beta, how about a warm Standard Thali today? It's balanced and made with love.";
  }
};
