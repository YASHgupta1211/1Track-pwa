export type MbtiAxis = "EI" | "SN" | "TF" | "JP"

export type Archetype =
  | "Achiever"
  | "Explorer"
  | "Creator"
  | "Connector"
  | "Analyst"

export type MbtiPole = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P"

export type MbtiAnswerOption = {
  id: "A" | "B"
  label: string
  adds: Partial<Record<MbtiPole, number>>
  archetypeAdds: Partial<Record<Archetype, number>>
}

export type MbtiQuestion = {
  id: number
  axis: MbtiAxis
  prompt: string
  options: [MbtiAnswerOption, MbtiAnswerOption]
}

// 10 forced-choice questions to infer MBTI + archetype.
// Scoring is intentionally lightweight for MVP; we can refine with real calibration later.
export const mbtiQuestions: MbtiQuestion[] = [
  {
    id: 1,
    axis: "EI",
    prompt: "When you have free time, you usually prefer to…",
    options: [
      {
        id: "A",
        label: "Meet up / talk with people and do something social",
        adds: { E: 2 },
        archetypeAdds: { Connector: 2, Explorer: 1 },
      },
      {
        id: "B",
        label: "Recharge alone with quiet time or a solo activity",
        adds: { I: 2 },
        archetypeAdds: { Analyst: 1, Creator: 1 },
      },
    ],
  },
  {
    id: 2,
    axis: "SN",
    prompt: "You trust information more when it is…",
    options: [
      {
        id: "A",
        label: "Concrete and based on real examples / facts",
        adds: { S: 2 },
        archetypeAdds: { Achiever: 1, Analyst: 1 },
      },
      {
        id: "B",
        label: "Conceptual and focused on patterns / possibilities",
        adds: { N: 2 },
        archetypeAdds: { Explorer: 1, Creator: 1 },
      },
    ],
  },
  {
    id: 3,
    axis: "TF",
    prompt: "When making an important decision, you lean more on…",
    options: [
      {
        id: "A",
        label: "Logic, consistency, and objective pros/cons",
        adds: { T: 2 },
        archetypeAdds: { Analyst: 2, Achiever: 1 },
      },
      {
        id: "B",
        label: "Values, harmony, and how it impacts people",
        adds: { F: 2 },
        archetypeAdds: { Connector: 2, Creator: 1 },
      },
    ],
  },
  {
    id: 4,
    axis: "JP",
    prompt: "Your preferred work style is closer to…",
    options: [
      {
        id: "A",
        label: "Plan it, schedule it, and finish it",
        adds: { J: 2 },
        archetypeAdds: { Achiever: 2, Analyst: 1 },
      },
      {
        id: "B",
        label: "Keep it flexible and adapt as you go",
        adds: { P: 2 },
        archetypeAdds: { Explorer: 2, Creator: 1 },
      },
    ],
  },
  {
    id: 5,
    axis: "EI",
    prompt: "In a group, you’re more likely to…",
    options: [
      {
        id: "A",
        label: "Speak up early and think out loud",
        adds: { E: 2 },
        archetypeAdds: { Connector: 2, Achiever: 1 },
      },
      {
        id: "B",
        label: "Listen first and speak when you’ve processed",
        adds: { I: 2 },
        archetypeAdds: { Analyst: 2, Creator: 1 },
      },
    ],
  },
  {
    id: 6,
    axis: "SN",
    prompt: "You’re more energized by content that is…",
    options: [
      {
        id: "A",
        label: "Practical: tips you can apply immediately",
        adds: { S: 2 },
        archetypeAdds: { Achiever: 2, Analyst: 1 },
      },
      {
        id: "B",
        label: "Visionary: big ideas that expand your perspective",
        adds: { N: 2 },
        archetypeAdds: { Explorer: 2, Creator: 1 },
      },
    ],
  },
  {
    id: 7,
    axis: "JP",
    prompt: "Deadlines are…",
    options: [
      {
        id: "A",
        label: "Motivating—better to close the loop",
        adds: { J: 2 },
        archetypeAdds: { Achiever: 2 },
      },
      {
        id: "B",
        label: "A guideline—quality improves with flexibility",
        adds: { P: 2 },
        archetypeAdds: { Creator: 2, Explorer: 1 },
      },
    ],
  },
  {
    id: 8,
    axis: "TF",
    prompt: "Feedback that lands best with you is…",
    options: [
      {
        id: "A",
        label: "Direct and specific, even if it’s blunt",
        adds: { T: 2 },
        archetypeAdds: { Analyst: 2, Achiever: 1 },
      },
      {
        id: "B",
        label: "Supportive and considerate, even if it’s softer",
        adds: { F: 2 },
        archetypeAdds: { Connector: 2, Creator: 1 },
      },
    ],
  },
  {
    id: 9,
    axis: "SN",
    prompt: "When learning something new, you prefer to…",
    options: [
      {
        id: "A",
        label: "Start with step-by-step fundamentals",
        adds: { S: 2 },
        archetypeAdds: { Analyst: 1, Achiever: 1 },
      },
      {
        id: "B",
        label: "Start with the big picture and connect ideas",
        adds: { N: 2 },
        archetypeAdds: { Explorer: 1, Creator: 1 },
      },
    ],
  },
  {
    id: 10,
    axis: "EI",
    prompt: "After a long day, you’d rather…",
    options: [
      {
        id: "A",
        label: "Do something interactive with others",
        adds: { E: 2 },
        archetypeAdds: { Connector: 2, Explorer: 1 },
      },
      {
        id: "B",
        label: "Do something calming by yourself",
        adds: { I: 2 },
        archetypeAdds: { Analyst: 1, Creator: 1 },
      },
    ],
  },
]
