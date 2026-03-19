export const INTEREST_OPTIONS = [
  "Productivity",
  "Tech",
  "Startups",
  "Finance",
  "Fitness",
  "Mental health",
  "Relationships",
  "Creativity",
  "Design",
  "Writing",
  "Learning",
  "Career",
  "Leadership",
  "Spirituality",
  "Entertainment",
] as const

export type Interest = (typeof INTEREST_OPTIONS)[number]
export const interests = [
    "Technology",
    "Business",
    "Finance",
    "Psychology",
    "Health & Fitness",
    "Self Improvement",
    "Startups",
    "AI & Machine Learning",
    "Design",
    "Marketing",
    "Science",
    "Philosophy",
  ]