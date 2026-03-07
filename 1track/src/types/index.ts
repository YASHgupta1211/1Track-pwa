// src/types/index.ts
// All application types live here.
// Every other file imports from this file.

// ─── ARCHETYPES ───────────────────────────────

export type ArchetypeKey = string

export interface ArchetypeDefinition {
  key: ArchetypeKey
  label: string
  description: string
  primaryMotive: string
  color: string
  icon: string
}

export type ArchetypeScores = Record<ArchetypeKey, number> // values sum to 1.0

// ─── PERSONALITY ──────────────────────────────

export type CognitiveStyle = 'abstract' | 'concrete'
export type StructurePreference = 'structured' | 'exploratory'
export type ContentResonance = 'emotional' | 'logical'
export type TopicCategory =
  | 'technology'
  | 'business'
  | 'psychology'
  | 'finance'
  | 'philosophy'
  | 'health'
  | 'science'
  | 'arts'
  | 'lifestyle'
export type ContentLengthPreference = 'short' | 'medium' | 'deep'
export type ActiveTime = 'morning' | 'afternoon' | 'night'
export type PrimaryIntent = 'learning' | 'reflection' | 'career' | 'clarity' | 'reading'

export interface PersonalityProfile {
  cognitiveStyle: CognitiveStyle
  structurePreference: StructurePreference
  contentResonance: ContentResonance
  primaryIntent: PrimaryIntent
  topics: TopicCategory[]
  lengthPreference: ContentLengthPreference
  activeTime: ActiveTime
  onboardingConversation: OnboardingMessage[]
  confidence: number // 0-1
}

// ─── USER ─────────────────────────────────────

export interface UserProfile {
  userId: string
  displayName: string
  email: string
  archetypeScores: ArchetypeScores
  personalityProfile: PersonalityProfile | null
  onboardingComplete: boolean
  createdAt: number
  updatedAt: number
}

// ─── CONTENT ──────────────────────────────────

export type ContentType = 'article' | 'video' | 'podcast'
export type ContentStyle = 'conceptual' | 'procedural' | 'narrative' | 'analytical'
export type ContentTone = 'reflective' | 'urgent' | 'inspiring' | 'neutral'
export type ContentIntentType = 'essay' | 'tutorial' | 'news' | 'deep-dive' | 'story'

export interface ContentItem {
  id: string
  title: string
  description: string
  url: string
  type: ContentType
  style: ContentStyle
  tone: ContentTone
  intentType: ContentIntentType
  topics: TopicCategory[]
  durationMinutes: number
  qualityScore: number   // 0-10
  freshnessScore: number // 0-10
  imageUrl?: string
  author?: string
  source?: string
}

export interface ScoreBreakdown {
  topicMatch: number      // 0-30
  cognitiveFit: number    // 0-25
  intentMatch: number     // 0-20
  lengthMatch: number     // 0-10
  timeContext: number     // 0-5
  qualityFreshness: number // 0-10
}

export interface ScoredContentItem extends ContentItem {
  score: number
  matchReason: string
  scoreBreakdown: ScoreBreakdown
  scoredAt: number
}

// ─── ONBOARDING ───────────────────────────────

export type MessageRole = 'assistant' | 'user'

export interface OnboardingMessage {
  role: MessageRole
  content: string
  timestamp: number
}

// ─── BEHAVIOR ─────────────────────────────────

export type BehaviorActionType =
  | 'content_viewed'
  | 'content_clicked'
  | 'content_completed'
  | 'content_liked'
  | 'content_saved'
  | 'content_skipped'
  | 'content_shared'
  | 'time_spent'

export interface BehaviorEvent {
  userId: string
  contentId: string
  action: BehaviorActionType
  timestamp: number
  metadata?: {
    durationSeconds?: number
    scrollDepthPercent?: number
  }
}