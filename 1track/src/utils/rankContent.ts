import type { Archetype } from "@/data/mbtiQuestions"
import type { Interest } from "@/data/interests"
import type { ContentItem } from "@/data/staticContent"

export type RankInput = {
  userArchetype: Archetype | null
  userInterests: Interest[]
}

export function scoreContentItem(item: ContentItem, input: RankInput): number {
  const archetypeScore = input.userArchetype
    ? item.archetypeScores[input.userArchetype] ?? 0
    : 0

  const interestMatches = input.userInterests.reduce((acc, i) => {
    return acc + (item.interests.includes(i) ? 1 : 0)
  }, 0)

  // MVP weights: archetype dominates, interests refine.
  return archetypeScore * 10 + interestMatches * 7
}

export function rankContent(items: ContentItem[], input: RankInput): ContentItem[] {
  return [...items].sort((a, b) => scoreContentItem(b, input) - scoreContentItem(a, input))
}

