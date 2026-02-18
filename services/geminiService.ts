
import { GoogleGenAI } from "@google/genai";
import { ToolType } from "../types";

export interface GenerationOptions {
  aspectRatio?: "1:1" | "16:9" | "9:16";
  style?: string;
}

export const generateContent = async (type: ToolType, prompt: string, options: GenerationOptions = {}) => {
  // إنشاء نسخة جديدة في كل مرة لضمان استخدام المفتاح الأحدث من الجلسة
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    if (type === ToolType.IMAGE) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: `${prompt} (${options.style || 'Cinematic'} style, high resolution, professional).` }] },
        config: { imageConfig: { aspectRatio: options.aspectRatio || "1:1" } }
      });
      const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      return { imageUrl: part ? `data:image/png;base64,${part.inlineData.data}` : null };
    } 
    
    if (type === ToolType.VIDEO) {
      // محرك الفيديو Veo
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: { 
          numberOfVideos: 1, 
          resolution: '720p', 
          aspectRatio: options.aspectRatio || '16:9' 
        }
      });
      
      // عملية الانتظار والتحقق (Polling)
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 8000)); // ننتظر 8 ثواني لتقليل الضغط
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }
      
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      const videoUrl = `${downloadLink}&key=${process.env.API_KEY}`;
      return { videoUrl };
    }

    const systemInstruction = type === ToolType.WEB_APP 
      ? "أنت خبير UI/UX عالمي. أنشئ كود React + Tailwind عصري جداً وفائق السرعة." 
      : `أنت خبير أسطوري في تطوير ألعاب ${type}. قدم أفضل سكربت برمجي ممكن.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: { 
        systemInstruction, 
        temperature: 0.8,
        thinkingConfig: { thinkingBudget: 0 } // تعطيل التفكير العميق لزيادة السرعة
      }
    });

    return { text: response.text };
  } catch (error: any) {
    console.error("API Error:", error);
    return { error: error.message };
  }
};
