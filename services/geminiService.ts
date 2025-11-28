import { GoogleGenAI } from "@google/genai";
import { AttendanceStats } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAttendanceReport = async (
  contextName: string,
  month: string,
  year: number,
  stats: AttendanceStats
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Cannot generate AI report.";
  }

  const prompt = `
    You are an expert HR Data Analyst for a subcontractor company.
    Analyze the following attendance data for:
    Target: ${contextName}
    Period: ${month} ${year}
    
    Data:
    - Hadir (Present): ${stats.hadir} days
    - Cuti (Leave): ${stats.cuti} days
    - Sakit (Sick): ${stats.sakit} days
    - Mangkir (Absent/No Notice): ${stats.mangkir} days
    - Total Work Days: ${stats.totalWorkDays} days

    Please provide a "Wonderful Report". This report should be:
    1. Professional but visually engaging in tone (use emojis).
    2. Highlight the attendance rate percentage.
    3. Give specific advice based on the "Mangkir" (Absent) and "Sakit" (Sick) rates.
    4. If attendance is high (>90%), praise them warmly.
    5. If attendance is low, provide constructive, actionable steps for improvement.
    6. Keep it concise (under 150 words).
    7. Format the output with clear bullet points or short paragraphs.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No report generated.";
  } catch (error) {
    console.error("Error generating report:", error);
    return "Failed to generate report due to an API error.";
  }
};