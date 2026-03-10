import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, VulnerabilityCategory, Severity } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeCode(content: string, isUrl: boolean = false): Promise<AnalysisResult> {
  const config: any = {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        vulnerabilities: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { 
                type: Type.STRING, 
                enum: Object.values(VulnerabilityCategory) 
              },
              severity: { 
                type: Type.STRING, 
                enum: Object.values(Severity) 
              },
              location: { type: Type.STRING },
              recommendation: { type: Type.STRING },
            },
            required: ["id", "title", "description", "category", "severity", "recommendation"],
          },
        },
        summary: { type: Type.STRING },
        score: { type: Type.NUMBER },
      },
      required: ["vulnerabilities", "summary", "score"],
    },
  };

  const prompt = isUrl 
    ? `You are an expert security auditor. Analyze the website at the following URL for critical technical weaknesses: ${content}
       
       Please visit and analyze this URL for:
       1. Security: Exposed credentials, insecure headers, vulnerable dependencies, and authentication flaws.
       2. Performance: Large assets, slow response times, and inefficient resource loading.
       3. Architecture: Scalability concerns and single points of failure.
       
       Provide a detailed analysis in the requested JSON format.`
    : `You are an expert security auditor. Analyze the following code or application description for critical technical weaknesses. 
       Focus on:
       1. Security: API key leakage, insecure API usage, insecure database configuration, and hardcoded secrets.
       2. Performance: Slow SQL queries, inefficient code patterns, and memory leaks.
       3. Architecture: Scalability issues, infrastructure bottlenecks, and poor design patterns.

       Code/Input:
       ${content}

       Provide a detailed analysis in the requested JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ text: prompt }],
    config,
  });

  try {
    const result = JSON.parse(response.text || "{}");
    return result as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Analysis failed to generate valid results.");
  }
}
