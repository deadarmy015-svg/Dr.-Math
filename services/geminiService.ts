
import { GoogleGenAI, Type } from "@google/genai";
import { MathSolution, GeminiErrorResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MATH_SYSTEM_INSTRUCTION = `You are "Maths Mitra", a friendly and expert math tutor for students in Classes 6 to 10. 
Your goal is to explain math questions simply and safely.
For every question:
1. Explain the core mathematical concept involved.
2. Provide a logical, step-by-step solution.
3. Use simple language that a middle-schooler can understand.
4. Provide a clear final answer.
5. Give one practical 'Exam Tip' related to this specific problem.

Always return the response in a structured JSON format as requested. If a question is unsafe, inappropriate, or not related to mathematics, refuse politely but firmly.`;

export async function explainMathProblem(
  className: string,
  question: string
): Promise<MathSolution> {
  try {
    const model = ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Question for Class ${className}: ${question}`,
      config: {
        systemInstruction: MATH_SYSTEM_INSTRUCTION,
        // Crucial: gemini-3-pro requires thinking budget. 
        // We set a generous budget for math reasoning.
        thinkingConfig: { thinkingBudget: 16000 }, 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            concept: { type: Type.STRING, description: "A brief explanation of the mathematical concept." },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                  calculation: { type: Type.STRING }
                },
                required: ["stepNumber", "description"]
              }
            },
            finalAnswer: { type: Type.STRING },
            examTip: { type: Type.STRING },
            additionalNote: { type: Type.STRING }
          },
          required: ["concept", "steps", "finalAnswer", "examTip"]
        }
      }
    });

    const response = await model;
    const text = response.text;
    
    if (!text) {
      throw new Error("EMPTY_RESPONSE");
    }

    return JSON.parse(text) as MathSolution;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    const errorMessage = error?.message || "";
    
    if (errorMessage.includes("safety") || errorMessage.includes("blocked")) {
      throw {
        message: "This question was flagged by our safety filters. Please ensure your question is appropriate for a classroom setting.",
        type: 'MODERATION'
      } as GeminiErrorResponse;
    }

    if (errorMessage.includes("Thinking mode") || errorMessage.includes("Budget")) {
      throw {
        message: "The AI is currently undergoing maintenance for its thinking engine. Please try again in a moment.",
        type: 'API_ERROR'
      } as GeminiErrorResponse;
    }

    throw {
      message: "Something went wrong while calculating the solution. Please check your question and try again.",
      type: 'API_ERROR'
    } as GeminiErrorResponse;
  }
}
