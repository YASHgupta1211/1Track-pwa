import type {
  Archetype,
  MbtiPole,
  MbtiQuestion,
} from "@/data/mbtiQuestions"

export type MbtiBreakdown = Record<MbtiPole, number>

export type MbtiResult = {
  mbtiType: `${"E" | "I"}${"S" | "N"}${"T" | "F"}${"J" | "P"}`
  breakdown: MbtiBreakdown
  archetype: Archetype
  archetypeScores: Record<Archetype, number>
}

const POLES: MbtiPole[] = ["E", "I", "S", "N", "T", "F", "J", "P"]

function initBreakdown(): MbtiBreakdown {
  return POLES.reduce((acc, pole) => {
    acc[pole] = 0
    return acc
  }, {} as MbtiBreakdown)
}

export function calculateMbtiAndArchetype(
  answers: Record<number, "A" | "B">,
  questions: MbtiQuestion[]
): MbtiResult {
  const breakdown = initBreakdown()

  const archetypeScores: Record<Archetype, number> = {
    Achiever: 0,
    Explorer: 0,
    Creator: 0,
    Connector: 0,
    Analyst: 0,
  }

  for (const q of questions) {
    const picked = answers[q.id]
    if (!picked) continue
    const option = q.options.find((o) => o.id === picked)
    if (!option) continue

    for (const [pole, value] of Object.entries(option.adds) as Array<
      [MbtiPole, number]
    >) {
      breakdown[pole] += value
    }

    for (const [a, value] of Object.entries(option.archetypeAdds) as Array<
      [Archetype, number]
    >) {
      archetypeScores[a] += value
    }
  }

  const mbtiType =
    (breakdown.E >= breakdown.I ? "E" : "I") +
    (breakdown.S >= breakdown.N ? "S" : "N") +
    (breakdown.T >= breakdown.F ? "T" : "F") +
    (breakdown.J >= breakdown.P ? "J" : "P")

  const archetype = (Object.entries(archetypeScores).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0] ?? "Explorer") as Archetype

  return {
    mbtiType: mbtiType as MbtiResult["mbtiType"],
    breakdown,
    archetype,
    archetypeScores,
  }
}

