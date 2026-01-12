
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationResponse } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getMusicRecommendations = async (prompt: string, isPlaylist: boolean = false): Promise<RecommendationResponse> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const count = isPlaylist ? 10 : 5;
  const systemInstruction = `You are an expert music curator and psychologist. 
  Your goal is to find songs that perfectly match the deep, nuanced emotional state described by the user.
  
  CRITICAL RULES:
  1. Do NOT suggest obvious, generic, or overplayed radio hits unless they are an absolute perfect lyrical match.
  2. Focus on the 'feeling' of the instrumentation (timbre, tempo, key) and the subtext of the lyrics.
  3. Ensure all suggested songs are real and available on Spotify.
  4. For each song, provide a 'description' explaining the specific emotional link to the user's prompt.
  5. Avoid picking songs just because they belong to a 'mood' genre (e.g., don't just pick Lo-Fi for 'chill'). Look deeper.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: isPlaylist 
      ? `Create a custom ${count}-song Spotify playlist for this specific feeling: "${prompt}". Provide a creative, evocative title.` 
      : `Suggest ${count} specific songs for this precise feeling: "${prompt}".`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mood: { type: Type.STRING, description: "A nuanced description of the identified emotion." },
          summary: { type: Type.STRING, description: "A deep analysis of why these songs match the user's specific words." },
          playlistTitle: { type: Type.STRING, description: "An evocative title for this collection." },
          songs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                artist: { type: Type.STRING },
                album: { type: Type.STRING },
                year: { type: Type.STRING },
                description: { type: Type.STRING, description: "The specific emotional/sonical connection to the prompt." },
                emotionalContext: { type: Type.STRING, description: "The core sentiment (e.g., 'Bittersweet Resignation')." }
              },
              required: ["title", "artist", "description", "emotionalContext"]
            }
          }
        },
        required: ["mood", "summary", "songs"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as RecommendationResponse;
};
