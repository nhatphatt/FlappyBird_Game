import { GoogleGenAI } from "@google/genai";

// This function provides a sarcastic or encouraging comment based on the score
export const getRoast = async (score: number): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key missing. Imagine a roast here.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `
      You are a witty, sarcastic arcade game commentator. 
      The player just finished a game of Flappy Bird with a score of ${score}.
      
      Context:
      - Score < 5: Totally incompetent. Roast them hard.
      - Score 5-20: Average. Mildly unimpressed.
      - Score 20-50: Good. Begrudging respect.
      - Score > 50: Legend. Praise them but keep it cool.
      
      Generate a single, short sentence (max 15 words) reaction. 
      Do not include quotes.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 1.2, // High creativity
        maxOutputTokens: 50,
      }
    });

    return response.text?.trim() || "Game Over!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Game Over! (AI is sleeping)";
  }
};