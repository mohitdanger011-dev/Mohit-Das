
import { GoogleGenAI, Modality } from "@google/genai";
import { RepairType } from '../types';
import { REPAIR_PROMPTS } from '../constants';

export const repairImage = async (
  base64ImageData: string,
  repairType: RepairType,
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Please set process.env.API_KEY.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const [prefix, base64Data] = base64ImageData.split(';base64,');
  if (!prefix || !base64Data) {
    throw new Error('Invalid base64 image data format.');
  }
  const mimeType = prefix.split(':')[1];
  if (!mimeType) {
    throw new Error('Could not extract MIME type from base64 string.');
  }

  const prompt = REPAIR_PROMPTS[repairType];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates && response.candidates[0] && response.candidates[0].content) {
       for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const repairedBase64 = part.inlineData.data;
          const repairedMimeType = part.inlineData.mimeType;
          return `data:${repairedMimeType};base64,${repairedBase64}`;
        }
      }
    }
    
    throw new Error('No image was returned from the API.');
  } catch (error) {
    console.error('Error repairing image:', error);
    if (error instanceof Error) {
        throw new Error(`Failed to repair image: ${error.message}`);
    }
    throw new Error('An unknown error occurred while repairing the image. Please try again.');
  }
};
