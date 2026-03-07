import type { PersonalityProfile } from "./calculatePersonality"

export function determineArchetype(profile: PersonalityProfile): string {
  const {
    openness,
    conscientiousness,
    extraversion,
    agreeableness,
    neuroticism,
  } = profile

  if (openness >= 4 && extraversion >= 4) {
    return "Explorer"
  }

  if (conscientiousness >= 4 && neuroticism <= 2.5) {
    return "Achiever"
  }

  if (agreeableness >= 4 && openness >= 3.5) {
    return "Empath"
  }

  if (neuroticism >= 4 && conscientiousness >= 3) {
    return "Strategist"
  }

  return "Balanced"
}