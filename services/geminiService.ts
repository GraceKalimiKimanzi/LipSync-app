
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static async checkApiKey() {
    // @ts-ignore
    if (typeof window.aistudio !== 'undefined') {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }
    }
  }

  static async generateLipSyncVideo(
    imageBuffer: string, 
    prompt: string,
    onStatusUpdate: (status: string) => void
  ): Promise<string> {
    await this.checkApiKey();
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    onStatusUpdate("Initializing video generation model...");
    
    try {
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'A highly realistic video of the person in the provided image speaking and moving their lips naturally with subtle facial expressions and head movements. Cinematic lighting, professional quality.',
        image: {
          imageBytes: imageBuffer.split(',')[1],
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '9:16'
        }
      });

      onStatusUpdate("The AI is animating your portrait. This usually takes 1-3 minutes...");

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 8000));
        // Refresh API key check in loop if needed, but SDK usually handles it
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("Video generation failed: No URI returned.");

      const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const blob = await videoResponse.blob();
      return URL.createObjectURL(blob);
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
        // @ts-ignore
        if (typeof window.aistudio !== 'undefined') {
          // @ts-ignore
          await window.aistudio.openSelectKey();
        }
      }
      throw error;
    }
  }
}
