
import { GoogleGenAI, Type } from "@google/genai";
import { ContentIdea, Platform, ContentType } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateContentIdeas(topic: string): Promise<ContentIdea[]> {
  if (!process.env.API_KEY) return [];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 3 creative social media content ideas for the topic: "${topic}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              platform: { 
                type: Type.STRING,
                description: "One of: Instagram, TikTok, Facebook, LinkedIn, Twitter"
              },
              suggestedType: {
                type: Type.STRING,
                description: "One of: Photo, Video, Reel, TikTok, Carousel, Combo"
              }
            },
            required: ["title", "description", "platform", "suggestedType"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const parsed = JSON.parse(text);
    return parsed.map((item: any) => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9),
    }));
  } catch (error) {
    console.error("Error generating ideas:", error);
    return [];
  }
}
