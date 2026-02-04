
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initializing with the named parameter 'apiKey' as required by guidelines.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async analyzeSOP(context: string) {
    try {
      // Calling generateContent directly on ai.models with the model name.
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Given this SOP for AI Code Reuse from Utils: "${context}", provide a brief, professional optimization tip for an AI Agent attempting to implement this workflow.`,
      });
      // Correctly accessing text as a property of GenerateContentResponse.
      return response.text;
    } catch (error) {
      console.error("Gemini analysis failed:", error);
      return "Unable to fetch AI insights at this time.";
    }
  }

  async chatWithSOP(prompt: string, sopData: any) {
    try {
      // Using systemInstruction in the config as specified in the guidelines.
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: `You are an expert software architect. You are helping the user understand this specific SOP for AI Code Reuse: ${JSON.stringify(sopData)}. Answer concisely in Vietnamese or English based on the user's prompt.`
        }
      });
      // Accessing text output via the .text property.
      return response.text;
    } catch (error) {
      console.error("Gemini chat failed:", error);
      return "I'm sorry, I couldn't process that request.";
    }
  }
}

export const geminiService = new GeminiService();
