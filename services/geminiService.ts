
import { GoogleGenAI, Type } from "@google/genai";

export const getDailyDevotional = async (isShort = false) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const today = new Date().toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    const prompt = isShort 
      ? `Berikan satu ayat Alkitab (TB) singkat dan inspiratif untuk hari ini (${today}). Berikan dalam format JSON: { "verse": "teks ayat", "reference": "kitab pasal:ayat" }`
      : `Buatlah sebuah renungan harian Kristen (Terjemahan Baru) yang mendalam untuk hari ini (${today}). 
         Struktur renungan:
         1. Judul yang menarik.
         2. Ayat Alkitab referensi.
         3. Isi renungan (3 paragraf inspiratif).
         4. Doa penutup singkat.
         Berikan dalam format JSON: { "title": "...", "reference": "...", "content": ["paragraf 1", "paragraf 2", "paragraf 3"], "prayer": "..." }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error fetching devotional:", error);
    return null;
  }
};
