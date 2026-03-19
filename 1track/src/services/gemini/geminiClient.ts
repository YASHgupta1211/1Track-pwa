const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY

export async function generateSummary(content: string) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Summarize this in 3 lines:\n${content}`,
              },
            ],
          },
        ],
      }),
    }
  )

  const data = await response.json()
  console.log("Gemini response:", data)

  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No summary returned"
}