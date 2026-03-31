export interface WorkProfile {
  id: string
  name: string
  emoji: string
  tagline: string
  description: string
  strengths: string[]
  watchOuts: string[]
  bestWith: string
  color: string
  gradient: string
}

export const profiles: Record<string, WorkProfile> = {
  architect: {
    id: "architect",
    name: "The Architect",
    emoji: "\u{1F3D7}\uFE0F",
    tagline: "Structured, methodical, detail-driven",
    description:
      "You bring order to chaos. You love a clear plan, well-organized information, and knowing exactly what's expected. Your teammates can count on you to keep things on track and catch what others miss.",
    strengths: [
      "Creates clarity and structure for the team",
      "Catches edge cases and details others overlook",
      "Reliable — delivers consistent, high-quality work",
      "Great at breaking big problems into manageable steps",
    ],
    watchOuts: [
      "May need extra time when plans change suddenly",
      "Can over-plan when quick action is needed",
      "Might prefer working solo — make sure to loop in teammates",
    ],
    bestWith: "The Spark or The Connector — they bring energy and spontaneity that complements your structure",
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-400",
  },
  explorer: {
    id: "explorer",
    name: "The Explorer",
    emoji: "\u{1F9ED}",
    tagline: "Curious, hands-on, learns by doing",
    description:
      "You figure things out by diving in. Documentation is fine, but you'd rather experiment and see what happens. You bring fresh perspectives and aren't afraid to try unconventional approaches.",
    strengths: [
      "Adapts quickly to new tools and situations",
      "Finds creative solutions others wouldn't think of",
      "Comfortable with ambiguity and change",
      "Brings energy and momentum to projects",
    ],
    watchOuts: [
      "May skip the planning phase — pause and align with the team",
      "Could miss details in the rush to try things",
      "Documentation might not be your first instinct — set reminders",
    ],
    bestWith: "The Architect or The Analyst — they help channel your energy into structured outcomes",
    color: "#F59E0B",
    gradient: "from-amber-500 to-orange-400",
  },
  connector: {
    id: "connector",
    name: "The Connector",
    emoji: "\u{1F91D}",
    tagline: "Collaborative, verbal, people-first",
    description:
      "You're the glue that holds teams together. You think out loud, value alignment, and make sure everyone's voice is heard. Projects move faster when you're bridging gaps between people.",
    strengths: [
      "Builds trust and psychological safety",
      "Ensures the team stays aligned and informed",
      "Great at resolving conflicts and finding consensus",
      "Picks up on team dynamics others miss",
    ],
    watchOuts: [
      "May over-index on consensus — sometimes decisions need a tiebreaker",
      "Could feel drained by too much solo deep-work",
      "Remember to protect your own focus time too",
    ],
    bestWith: "The Explorer or The Strategist — they bring bold ideas for you to rally the team around",
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-400",
  },
  analyst: {
    id: "analyst",
    name: "The Analyst",
    emoji: "\u{1F50D}",
    tagline: "Thorough, precise, quality-obsessed",
    description:
      "You don't ship until it's right. You value deep understanding, careful review, and getting the details perfect. Your work is consistently excellent because you hold yourself to a high bar.",
    strengths: [
      "Produces exceptionally high-quality work",
      "Asks the questions that prevent costly mistakes",
      "Thorough in research and understanding before acting",
      "Great at documentation and knowledge sharing",
    ],
    watchOuts: [
      "Perfectionism can slow delivery — set time boundaries",
      "May need to be more comfortable with 'good enough'",
      "Share your thinking earlier — don't wait until it's perfect",
    ],
    bestWith: "The Spark or The Connector — they help you ship faster and get early feedback",
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-400",
  },
  spark: {
    id: "spark",
    name: "The Spark",
    emoji: "\u26A1",
    tagline: "Fast-moving, big-picture, impact-driven",
    description:
      "You're all about momentum and impact. You see the forest, not the trees, and you'd rather ship something good today than something perfect next month. You energize teams and push things forward.",
    strengths: [
      "Moves fast and unblocks progress",
      "Sees opportunities and connections others miss",
      "Great at prioritizing what matters most",
      "Brings infectious energy and urgency",
    ],
    watchOuts: [
      "May move too fast for teammates who need more context",
      "Could skip important details — pair with detail-oriented folks",
      "Remember: not everyone processes info at the same speed",
    ],
    bestWith: "The Architect or The Analyst — they ensure your speed doesn't sacrifice quality",
    color: "#EF4444",
    gradient: "from-red-500 to-pink-500",
  },
  strategist: {
    id: "strategist",
    name: "The Strategist",
    emoji: "\u{1F3AF}",
    tagline: "Visual, big-picture, systems thinker",
    description:
      "You see patterns and connections everywhere. You love whiteboards, diagrams, and mapping how things fit together. Teams benefit from your ability to zoom out and see the whole system.",
    strengths: [
      "Makes complex ideas accessible through visuals",
      "Thinks in systems — sees how changes ripple",
      "Great at strategic planning and roadmapping",
      "Bridges the gap between abstract and concrete",
    ],
    watchOuts: [
      "May over-complicate simple problems",
      "Could spend too long in 'thinking mode' before acting",
      "Not everyone thinks visually — adapt your communication",
    ],
    bestWith: "The Spark or The Explorer — they help turn your frameworks into action",
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-400",
  },
}

export interface TraitScores {
  structured: number
  flexible: number
  solo: number
  collaborative: number
  visual: number
  verbal: number
  big_picture: number
  detail_oriented: number
  fast_paced: number
  methodical: number
}

export function calculateProfile(answers: Record<number, Record<string, number>>): {
  primary: WorkProfile
  secondary: WorkProfile
  traits: TraitScores
} {
  const traits: TraitScores = {
    structured: 0,
    flexible: 0,
    solo: 0,
    collaborative: 0,
    visual: 0,
    verbal: 0,
    big_picture: 0,
    detail_oriented: 0,
    fast_paced: 0,
    methodical: 0,
  }

  // Sum all trait scores from answers
  Object.values(answers).forEach((answerTraits) => {
    Object.entries(answerTraits).forEach(([trait, score]) => {
      if (trait in traits) {
        traits[trait as keyof TraitScores] += score
      }
    })
  })

  // Score each profile based on trait alignment
  const profileScores: { profile: WorkProfile; score: number }[] = [
    {
      profile: profiles.architect,
      score: traits.structured * 2 + traits.methodical * 1.5 + traits.detail_oriented * 1.5 + traits.solo * 0.5,
    },
    {
      profile: profiles.explorer,
      score: traits.flexible * 2 + traits.fast_paced * 1.5 + traits.solo * 1 + traits.visual * 0.5,
    },
    {
      profile: profiles.connector,
      score: traits.collaborative * 2.5 + traits.verbal * 1.5 + traits.flexible * 0.5,
    },
    {
      profile: profiles.analyst,
      score: traits.detail_oriented * 2 + traits.methodical * 1.5 + traits.verbal * 1 + traits.structured * 0.5,
    },
    {
      profile: profiles.spark,
      score: traits.fast_paced * 2 + traits.big_picture * 2 + traits.flexible * 0.5,
    },
    {
      profile: profiles.strategist,
      score: traits.visual * 2 + traits.big_picture * 2 + traits.structured * 0.5,
    },
  ]

  profileScores.sort((a, b) => b.score - a.score)

  return {
    primary: profileScores[0].profile,
    secondary: profileScores[1].profile,
    traits,
  }
}
