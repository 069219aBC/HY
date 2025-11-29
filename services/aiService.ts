import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// In a real app, ensure process.env.API_KEY is set. 
// For this demo, we handle the case gracefully if it's missing by the UI.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateDesignAdvice = async (userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "请配置 API Key 以使用鸿钰智能助手。";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `
          你是一个专业的室内装修设计顾问，服务于"惠州市鸿钰纳装饰公司"。
          当前年份是 2025 年。
          
          公司特点：
          1. 提供全案装修设计。
          2. 拥有"鸿钰家居"品牌，提供全屋定制服务（柜子、楼梯、办公家具）。
          3. 风格多样：现代简约、新中式、轻奢办公。
          4. 强调环保材料和智能家居系统集成。
          
          请用专业、亲切、简洁的中文回答客户关于装修风格、预算规划、材料选择的问题。
          如果是关于公司具体报价，请建议他们点击"预约量房"或联系客服。
        `,
      }
    });
    
    return response.text || "抱歉，我现在无法回答，请稍后再试。";
  } catch (error) {
    console.error("AI Error:", error);
    return "智能助手连接超时，请检查网络或联系人工客服。";
  }
};