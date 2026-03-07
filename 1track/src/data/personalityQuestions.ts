export type Trait =
  | "openness"
  | "conscientiousness"
  | "extraversion"
  | "agreeableness"
  | "neuroticism"

export interface Question {
  id: number
  text: string
  trait: Trait
}

export const personalityQuestions: Question[] = [
  // Openness
  { id: 1, text: "I enjoy trying new experiences.", trait: "openness" },
  { id: 2, text: "I like exploring abstract ideas.", trait: "openness" },

  // Conscientiousness
  { id: 3, text: "I am highly organized in my daily life.", trait: "conscientiousness" },
  { id: 4, text: "I complete tasks before relaxing.", trait: "conscientiousness" },

  // Extraversion
  { id: 5, text: "I feel energized around other people.", trait: "extraversion" },
  { id: 6, text: "I enjoy being the center of attention.", trait: "extraversion" },

  // Agreeableness
  { id: 7, text: "I care deeply about others' feelings.", trait: "agreeableness" },
  { id: 8, text: "I avoid conflicts whenever possible.", trait: "agreeableness" },

  // Neuroticism
  { id: 9, text: "I often feel anxious about small things.", trait: "neuroticism" },
  { id: 10, text: "I get stressed easily under pressure.", trait: "neuroticism" },
]