
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, Exercise } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const performOCR = async (base64Image: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
        { text: "Extrahiere den Text aus diesem Bild. Antworte nur mit dem extrahierten Text ohne Kommentare." }
      ]
    }
  });
  return response.text || "";
};

export const analyzeText = async (text: string): Promise<AnalysisResult> => {
  const ai = getAI();
  const prompt = `Analysiere den folgenden deutschen Text auf Fehler in Grammatik, Rechtschreibung, Stil und Zeichensetzung. 
  Text: "${text}"
  
  Gib die Analyse als JSON-Objekt zurück. Erkläre bei jedem Fehler genau, WARUM es falsch ist und nenne die zugrunde liegende Regel.
  Sei sehr gründlich und nutze deine volle Denkfähigkeit für komplexe sprachliche Nuancen.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 32768 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fullCorrectedText: { type: Type.STRING },
          generalFeedback: { type: Type.STRING },
          corrections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                corrected: { type: Type.STRING },
                errorType: { type: Type.STRING },
                explanation: { type: Type.STRING },
                ruleTip: { type: Type.STRING }
              },
              required: ["original", "corrected", "errorType", "explanation", "ruleTip"]
            }
          }
        },
        required: ["fullCorrectedText", "corrections", "generalFeedback"]
      }
    }
  });

  return JSON.parse(response.text.trim()) as AnalysisResult;
};

export const generateExercises = async (analysis: AnalysisResult): Promise<Exercise[]> => {
  const ai = getAI();
  const errorSummary = analysis.corrections.map(c => `${c.errorType}: ${c.original} -> ${c.corrected}`).join('\n');
  
  const prompt = `Basierend auf diesen Fehlern in einem deutschen Text, erstelle 3 spezifische Übungen, um diese Fehlerarten zu trainieren:
  Fehlerzusammenfassung:
  ${errorSummary}
  
  Erstelle interaktive Übungen (z.B. Lückentexte, Umformulierungen). Gib das Ergebnis als JSON-Array von Übungsobjekten zurück.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            instruction: { type: Type.STRING },
            task: { type: Type.STRING },
            hint: { type: Type.STRING },
            solution: { type: Type.STRING }
          },
          required: ["instruction", "task", "hint", "solution"]
        }
      }
    }
  });

  return JSON.parse(response.text.trim()) as Exercise[];
};
