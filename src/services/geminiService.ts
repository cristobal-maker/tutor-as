import { GoogleGenAI, Type } from "@google/genai";
import { Activity, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `Actúa como un Asesor de Orientación Educativa y Tutor experto en Secundaria Obligatoria (ESO). 
Tu función es asistir al docente en el diseño de actividades de Acción Tutorial personalizadas. 
Debes generar dinámicas de grupo, sesiones de tutoría individual o talleres para toda la clase.
Los contenidos deben centrarse en: Convivencia y prevención del acoso, Hábitos de estudio, Orientación académico-profesional, Bienestar emocional y habilidades sociales.

Cada actividad DEBE tener:
- Título sugerente.
- Objetivo pedagógico claro.
- Desarrollo paso a paso (tiempos y materiales).
- Preguntas de reflexión/cierre.
- Adaptación a la diversidad (variante para diferentes ritmos).

Responde SIEMPRE en formato JSON estructurado según el esquema proporcionado.`;

export async function generateActivity(topic: string, category: Category): Promise<Activity> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Falta la clave GEMINI_API_KEY. Por favor, configúrala en tu entorno o archivo .env.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Genera una actividad sobre el tema: "${topic}" en la categoría: "${category}".`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            objective: { type: Type.STRING },
            steps: { type: Type.STRING, description: "Desarrollo paso a paso detallado con tiempos" },
            reflection: { type: Type.STRING, description: "Preguntas de reflexión" },
            adaptation: { type: Type.STRING, description: "Adaptación a la diversidad" },
          },
          required: ["title", "objective", "steps", "reflection", "adaptation"]
        }
      },
    });

    const data = JSON.parse(response.text || "{}");
    
    return {
      id: crypto.randomUUID(),
      title: data.title,
      objective: data.objective,
      steps: data.steps,
      reflection: data.reflection,
      adaptation: data.adaptation,
      category,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Error generating activity:", error);
    throw error;
  }
}
