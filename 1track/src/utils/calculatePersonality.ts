import type { Trait } from "@/data/personalityQuestions"

export interface PersonalityProfile {
  openness: number
  conscientiousness: number
  extraversion: number
  agreeableness: number
  neuroticism: number
}

export function calculatePersonality(
  answers: Record<number, number>,
  questions: { id: number; trait: Trait }[]
): PersonalityProfile {
  const scores: PersonalityProfile = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0,
  }

  const counts: Record<Trait, number> = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0,
  }

  questions.forEach((question) => {
    const answer = answers[question.id]
    if (answer !== undefined) {
      scores[question.trait] += answer
      counts[question.trait] += 1
    }
  })

  // Normalize (average per trait)
  Object.keys(scores).forEach((trait) => {
    const key = trait as Trait
    if (counts[key] > 0) {
      scores[key] = scores[key] / counts[key]
    }
  })

  return scores
}