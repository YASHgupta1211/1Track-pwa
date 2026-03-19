import type { Archetype } from "@/data/mbtiQuestions"
import type { Interest } from "@/data/interests"

export type ContentType = "article" | "video" | "podcast"

export type ContentItem = {
  id: string
  title: string
  description: string
  url: string
  type: ContentType
  category: string
  tags: string[]
  interests: Interest[]
  archetypeScores: Record<Archetype, number>
  durationMinutes?: number
  difficulty?: "beginner" | "intermediate" | "advanced"
}

export const STATIC_CONTENT: ContentItem[] = [
  {
    id: "c-01",
    title: "The 2-Minute Rule for starting anything",
    description: "A simple way to overcome friction and build momentum.",
    url: "https://www.atlassian.com/blog/productivity/the-two-minute-rule",
    type: "article",
    category: "Productivity",
    tags: ["habits", "execution", "momentum"],
    interests: ["Productivity", "Career", "Learning"],
    archetypeScores: {
      Achiever: 10,
      Explorer: 5,
      Creator: 4,
      Connector: 2,
      Analyst: 6,
    },
    durationMinutes: 6,
    difficulty: "beginner",
  },
  {
    id: "c-02",
    title: "How to think in systems (not goals)",
    description: "Why systems beat motivation and how to design them.",
    url: "https://jamesclear.com/goals-systems",
    type: "article",
    category: "Productivity",
    tags: ["systems", "goals", "habits"],
    interests: ["Productivity", "Leadership", "Learning"],
    archetypeScores: {
      Achiever: 9,
      Explorer: 6,
      Creator: 4,
      Connector: 2,
      Analyst: 7,
    },
    durationMinutes: 8,
    difficulty: "beginner",
  },
  {
    id: "c-03",
    title: "A starter guide to personal finance",
    description: "Budgeting, emergency funds, and debt—without the guilt.",
    url: "https://www.investopedia.com/personal-finance-4427762",
    type: "article",
    category: "Finance",
    tags: ["money", "budget", "basics"],
    interests: ["Finance", "Career", "Productivity"],
    archetypeScores: {
      Achiever: 7,
      Explorer: 3,
      Creator: 2,
      Connector: 2,
      Analyst: 10,
    },
    durationMinutes: 10,
    difficulty: "beginner",
  },
  {
    id: "c-04",
    title: "Deep work: how to focus in a distracted world",
    description: "A practical set of tactics to protect attention.",
    url: "https://www.calnewport.com/books/deep-work/",
    type: "article",
    category: "Productivity",
    tags: ["focus", "attention", "deep work"],
    interests: ["Productivity", "Tech", "Learning"],
    archetypeScores: {
      Achiever: 8,
      Explorer: 4,
      Creator: 5,
      Connector: 1,
      Analyst: 9,
    },
    durationMinutes: 7,
    difficulty: "intermediate",
  },
  {
    id: "c-05",
    title: "How to start writing when you feel stuck",
    description: "Prompts and constraints that unblock creative work.",
    url: "https://writingcooperative.com/",
    type: "article",
    category: "Writing",
    tags: ["writing", "creativity", "constraints"],
    interests: ["Writing", "Creativity", "Design"],
    archetypeScores: {
      Achiever: 3,
      Explorer: 6,
      Creator: 10,
      Connector: 4,
      Analyst: 3,
    },
    durationMinutes: 6,
    difficulty: "beginner",
  },
  {
    id: "c-06",
    title: "Make better decisions with a simple framework",
    description: "A lightweight approach to reduce noise and choose well.",
    url: "https://fs.blog/decision-making/",
    type: "article",
    category: "Leadership",
    tags: ["decision-making", "frameworks", "thinking"],
    interests: ["Leadership", "Career", "Learning"],
    archetypeScores: {
      Achiever: 6,
      Explorer: 5,
      Creator: 3,
      Connector: 3,
      Analyst: 10,
    },
    durationMinutes: 9,
    difficulty: "intermediate",
  },
  {
    id: "c-07",
    title: "A quick guide to strength training fundamentals",
    description: "The basics: progressive overload, sets, reps, recovery.",
    url: "https://www.strongerbyscience.com/",
    type: "article",
    category: "Fitness",
    tags: ["strength", "training", "basics"],
    interests: ["Fitness", "Mental health", "Productivity"],
    archetypeScores: {
      Achiever: 9,
      Explorer: 4,
      Creator: 2,
      Connector: 2,
      Analyst: 6,
    },
    durationMinutes: 8,
    difficulty: "beginner",
  },
  {
    id: "c-08",
    title: "How to have difficult conversations",
    description: "Scripts and principles to stay kind and clear.",
    url: "https://hbr.org/topic/subject/communication",
    type: "article",
    category: "Relationships",
    tags: ["communication", "relationships", "conflict"],
    interests: ["Relationships", "Mental health", "Leadership"],
    archetypeScores: {
      Achiever: 2,
      Explorer: 3,
      Creator: 3,
      Connector: 10,
      Analyst: 4,
    },
    durationMinutes: 7,
    difficulty: "beginner",
  },
  {
    id: "c-09",
    title: "Design basics: hierarchy, spacing, and type",
    description: "A friendly intro to the principles behind clean UI.",
    url: "https://www.nngroup.com/articles/",
    type: "article",
    category: "Design",
    tags: ["ui", "ux", "principles"],
    interests: ["Design", "Creativity", "Tech"],
    archetypeScores: {
      Achiever: 3,
      Explorer: 7,
      Creator: 9,
      Connector: 3,
      Analyst: 5,
    },
    durationMinutes: 10,
    difficulty: "beginner",
  },
  {
    id: "c-10",
    title: "Startup ideas: from problems to experiments",
    description: "Turn observations into testable hypotheses quickly.",
    url: "https://www.ycombinator.com/library",
    type: "video",
    category: "Startups",
    tags: ["startups", "experiments", "iteration"],
    interests: ["Startups", "Tech", "Productivity"],
    archetypeScores: {
      Achiever: 7,
      Explorer: 9,
      Creator: 7,
      Connector: 3,
      Analyst: 6,
    },
    durationMinutes: 15,
    difficulty: "intermediate",
  },
]

