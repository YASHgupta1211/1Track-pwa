import { generateSummary } from "./geminiClient"

export async function summarizeContent(text: string) {
  if (!text) return ""

  try {
    const summary = await generateSummary(text)
    return summary
  } catch (error) {
    console.error("Gemini summary error:", error)
    return "Summary unavailable"
  }
}