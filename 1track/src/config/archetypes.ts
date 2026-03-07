// src/config/archetypes.ts
// The ONLY place archetypes are defined.
// To add or rename an archetype — edit only this file.

import type { ArchetypeDefinition } from '@/types'

export const ARCHETYPES: ArchetypeDefinition[] = [
  {
    key: 'explorer',
    label: 'The Explorer',
    description: 'Driven by curiosity. Thrives on discovering new ideas across domains.',
    primaryMotive: 'Novelty and discovery',
    color: 'emerald',
    icon: 'Compass',
  },
  {
    key: 'analyst',
    label: 'The Analyst',
    description: 'Wants to understand systems deeply. Reads between the lines.',
    primaryMotive: 'Understanding patterns and root causes',
    color: 'blue',
    icon: 'BarChart2',
  },
  {
    key: 'optimizer',
    label: 'The Optimizer',
    description: 'Efficiency-obsessed. Saves, revisits, and applies frameworks.',
    primaryMotive: 'Getting better at things that matter',
    color: 'violet',
    icon: 'Zap',
  },
  {
    key: 'executor',
    label: 'The Executor',
    description: 'Action-first. Wants clear steps, not theory.',
    primaryMotive: 'Getting things done',
    color: 'orange',
    icon: 'CheckSquare',
  },
  {
    key: 'validator',
    label: 'The Validator',
    description: 'Seeks social proof and consensus before committing.',
    primaryMotive: 'Confirmation and community',
    color: 'pink',
    icon: 'Users',
  },
  {
    key: 'aspirer',
    label: 'The Aspirer',
    description: 'Identity-driven. Drawn to stories of growth and transformation.',
    primaryMotive: 'Becoming a better version of themselves',
    color: 'amber',
    icon: 'Star',
  },
]

// Use these instead of hardcoding strings in components
export const ARCHETYPE_MAP = Object.fromEntries(
  ARCHETYPES.map((a) => [a.key, a])
) as Record<string, ArchetypeDefinition>

export const ARCHETYPE_KEYS = ARCHETYPES.map((a) => a.key)

// Equal distribution for brand new users
export const DEFAULT_ARCHETYPE_SCORES = Object.fromEntries(
  ARCHETYPES.map((a) => [a.key, 1 / ARCHETYPES.length])
)