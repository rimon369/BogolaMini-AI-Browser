
import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for development and should be handled by the runtime environment.
  // In a real scenario, this would cause an error if the key is not set.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'MISSING_API_KEY' });

const recommendationSchema = {
  type: Type.OBJECT,
  properties: {
    location: {
      type: Type.STRING,
      description: 'The suggested country to browse from. e.g., "Japan"',
    },
    refreshInterval: {
      type: Type.INTEGER,
      description: 'The suggested auto-refresh interval in seconds. e.g., 30. Should be 0 if not needed.',
    },
    privacyLevel: {
      type: Type.STRING,
      description: 'The suggested privacy level. Choose from "Standard", "High", or "Maximum".',
    },
    reasoning: {
        type: Type.STRING,
        description: 'A brief, one-sentence explanation for the recommendations.'
    }
  },
  required: ['location', 'refreshInterval', 'privacyLevel', 'reasoning']
};

export const getAIRecommendations = async (taskDescription: string): Promise<AIRecommendation> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `The user's task is: "${taskDescription}"`,
      config: {
        systemInstruction: "You are the AI engine for Bagola Mini Browser, a privacy-focused browser. A user is describing their task. Based on their input, recommend the best browser settings. Your response must be in JSON format and adhere to the provided schema. Provide a brief reasoning for your choices.",
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
        temperature: 0.7,
      },
    });
    
    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    return result as AIRecommendation;

  } catch (error) {
    console.error("Error fetching AI recommendations:", error);
    throw new Error("Failed to get recommendations from AI. Please check your API key and try again.");
  }
};
