
import { GoogleGenAI, Type } from "@google/genai";
import { Dhikr } from "../types";

export const getAiDhikrSuggestion = async (timeOfDay: string): Promise<Dhikr> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The current time is ${timeOfDay}. Suggest a short Dhikr (remembrance) for this time context. Respond in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            arabic: { type: Type.STRING },
            transliteration: { type: Type.STRING },
            translation: { type: Type.STRING },
            benefit: { type: Type.STRING }
          },
          required: ["arabic", "transliteration", "translation", "benefit"]
        }
      }
    });

    return JSON.parse(response.text.trim()) as Dhikr;
  } catch (error) {
    console.error("AI Error:", error);
    return {
      arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
      transliteration: "Subhan Allahi wa bihamdihi",
      translation: "Glory be to Allah and Praise is to Him",
      benefit: "Simple yet heavy on the scales."
    };
  }
};

export const getDailyReflection = async (): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Provide a one-sentence modern spiritual reflection or wisdom based on Islamic principles for today. Keep it short, poetic, and focused on mindfulness.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reflection: { type: Type.STRING }
          },
          required: ["reflection"]
        }
      }
    });
    return JSON.parse(response.text.trim()).reflection;
  } catch (error) {
    return "In every breath, there is an opportunity to return to the Source of Peace.";
  }
};
