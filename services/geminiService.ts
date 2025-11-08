
import { GoogleGenAI, Type } from "@google/genai";
import { Question, QuestionType } from '../types';

export const extractQuestions = async (text: string): Promise<Question[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `You are an expert at parsing documents and extracting quiz questions. Given the following text from a document, extract all multiple-choice and short-answer questions. Structure the output as a valid JSON array.

Each object in the array should represent a single question and must have the following properties:
- "question": A string containing the question text.
- "type": A string, either "multiple-choice" or "short-answer".
- "options": An array of strings representing the choices. For "short-answer" questions, this should be an empty array [].
- "answer": A string containing the correct answer. For multiple-choice questions, this must exactly match one of the strings in the "options" array.

Analyze the entire text provided and extract all questions you can find. If the document contains no questions, return an empty array []. Do not include any explanations or text outside of the JSON array.

Here is the document text:
---
${text}
---`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "The text of the question."
              },
              type: {
                type: Type.STRING,
                enum: [QuestionType.MultipleChoice, QuestionType.ShortAnswer],
                description: "The type of question."
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of possible answers for multiple-choice questions. Empty for short-answer."
              },
              answer: {
                type: Type.STRING,
                description: "The correct answer to the question."
              }
            },
            required: ["question", "type", "options", "answer"],
          },
        },
      },
    });

    const jsonString = response.text.trim();
    const parsedQuestions: Question[] = JSON.parse(jsonString);
    return parsedQuestions;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate quiz questions. The AI model might be unavailable or the document content could not be processed.");
  }
};
