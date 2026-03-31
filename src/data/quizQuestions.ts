export interface QuizOption {
  label: string
  value: string
  traits: Record<string, number>
}

export interface QuizQuestion {
  id: number
  question: string
  subtitle: string
  options: QuizOption[]
}

// Trait dimensions:
// structured <-> flexible
// solo <-> collaborative
// visual <-> verbal
// big_picture <-> detail_oriented
// fast_paced <-> methodical

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "It's Monday morning. How do you prefer to start your week?",
    subtitle: "Your ideal kickoff sets the tone",
    options: [
      {
        label: "Review my task list and plan the week in blocks",
        value: "plan",
        traits: { structured: 3, solo: 1, methodical: 2 },
      },
      {
        label: "Quick team sync to see what's happening",
        value: "sync",
        traits: { collaborative: 3, verbal: 1, fast_paced: 1 },
      },
      {
        label: "Dive straight into whatever feels most urgent",
        value: "dive",
        traits: { fast_paced: 3, flexible: 2, solo: 1 },
      },
      {
        label: "Catch up on messages and context from last week",
        value: "context",
        traits: { detail_oriented: 2, verbal: 2, methodical: 1 },
      },
    ],
  },
  {
    id: 2,
    question: "You need to learn something new for a project. What do you reach for first?",
    subtitle: "How you consume information matters",
    options: [
      {
        label: "A well-structured article or documentation",
        value: "docs",
        traits: { verbal: 3, structured: 2, methodical: 1 },
      },
      {
        label: "A video tutorial or walkthrough",
        value: "video",
        traits: { visual: 3, flexible: 1, methodical: 1 },
      },
      {
        label: "Ask someone who already knows",
        value: "ask",
        traits: { collaborative: 3, verbal: 1, fast_paced: 1 },
      },
      {
        label: "Just start experimenting and figure it out",
        value: "experiment",
        traits: { fast_paced: 2, flexible: 3, solo: 1 },
      },
    ],
  },
  {
    id: 3,
    question: "A teammate sends you a complex update. What format would you love?",
    subtitle: "Your preferred way to receive information",
    options: [
      {
        label: "A short bullet-point summary",
        value: "bullets",
        traits: { fast_paced: 2, structured: 2, verbal: 1 },
      },
      {
        label: "A diagram or visual showing the flow",
        value: "diagram",
        traits: { visual: 3, big_picture: 2 },
      },
      {
        label: "A quick voice note or call",
        value: "voice",
        traits: { verbal: 2, collaborative: 2, fast_paced: 1 },
      },
      {
        label: "A detailed write-up I can read at my pace",
        value: "writeup",
        traits: { detail_oriented: 3, solo: 1, methodical: 1 },
      },
    ],
  },
  {
    id: 4,
    question: "You're stuck on a problem. What's your instinct?",
    subtitle: "How you approach blockers reveals a lot",
    options: [
      {
        label: "Step away and let it percolate in the background",
        value: "step_away",
        traits: { flexible: 2, big_picture: 2, solo: 1 },
      },
      {
        label: "Whiteboard or sketch it out visually",
        value: "whiteboard",
        traits: { visual: 3, structured: 1, big_picture: 1 },
      },
      {
        label: "Talk it through with someone",
        value: "talk",
        traits: { collaborative: 3, verbal: 2 },
      },
      {
        label: "Break it into smaller pieces and tackle one at a time",
        value: "decompose",
        traits: { structured: 3, detail_oriented: 2, methodical: 1 },
      },
    ],
  },
  {
    id: 5,
    question: "What does your ideal workday rhythm look like?",
    subtitle: "Energy management is personal",
    options: [
      {
        label: "Deep focus blocks with minimal interruptions",
        value: "deep_focus",
        traits: { solo: 3, structured: 2, methodical: 1 },
      },
      {
        label: "Short collaborative bursts throughout the day",
        value: "bursts",
        traits: { collaborative: 3, fast_paced: 2, flexible: 1 },
      },
      {
        label: "A mix — some solo time, some pairing",
        value: "mixed",
        traits: { flexible: 2, collaborative: 1, solo: 1 },
      },
      {
        label: "Flexible — I go where the energy takes me",
        value: "flexible",
        traits: { flexible: 3, fast_paced: 1, big_picture: 1 },
      },
    ],
  },
  {
    id: 6,
    question: "In a team brainstorm, what role do you naturally take?",
    subtitle: "Your collaboration superpower",
    options: [
      {
        label: "The one generating lots of ideas quickly",
        value: "generator",
        traits: { fast_paced: 2, big_picture: 2, collaborative: 1 },
      },
      {
        label: "The one organizing ideas into themes",
        value: "organizer",
        traits: { structured: 3, detail_oriented: 1, visual: 1 },
      },
      {
        label: "The one asking 'what problem are we solving?'",
        value: "clarifier",
        traits: { big_picture: 3, methodical: 1, verbal: 1 },
      },
      {
        label: "The one sketching or mapping connections",
        value: "mapper",
        traits: { visual: 3, big_picture: 1, collaborative: 1 },
      },
    ],
  },
  {
    id: 7,
    question: "How do you prefer to give feedback to a teammate?",
    subtitle: "Your feedback style shapes team culture",
    options: [
      {
        label: "Written comments they can review in their own time",
        value: "written",
        traits: { verbal: 2, solo: 2, methodical: 2 },
      },
      {
        label: "A quick face-to-face or video chat",
        value: "face_to_face",
        traits: { collaborative: 3, verbal: 1, fast_paced: 1 },
      },
      {
        label: "Inline on the work itself (comments, annotations)",
        value: "inline",
        traits: { detail_oriented: 3, structured: 1, visual: 1 },
      },
      {
        label: "I tend to show by example rather than tell",
        value: "show",
        traits: { visual: 2, solo: 1, flexible: 1, fast_paced: 1 },
      },
    ],
  },
  {
    id: 8,
    question: "A project deadline just moved up by a week. What's your reaction?",
    subtitle: "Pressure reveals priorities",
    options: [
      {
        label: "Immediately re-scope — what can we cut?",
        value: "scope",
        traits: { fast_paced: 2, big_picture: 3, structured: 1 },
      },
      {
        label: "Map out a new timeline and divide up the work",
        value: "replan",
        traits: { structured: 3, methodical: 2, detail_oriented: 1 },
      },
      {
        label: "Rally the team and figure it out together",
        value: "rally",
        traits: { collaborative: 3, fast_paced: 1, verbal: 1 },
      },
      {
        label: "Put my head down and just grind it out",
        value: "grind",
        traits: { solo: 3, fast_paced: 2, methodical: 1 },
      },
    ],
  },
  {
    id: 9,
    question: "What makes you feel most valued at work?",
    subtitle: "Understanding motivation builds trust",
    options: [
      {
        label: "Having ownership and autonomy over my work",
        value: "autonomy",
        traits: { solo: 3, big_picture: 1, flexible: 1 },
      },
      {
        label: "Being recognized for helping the team succeed",
        value: "team_success",
        traits: { collaborative: 3, verbal: 1 },
      },
      {
        label: "Seeing the quality and craft in what I produce",
        value: "craft",
        traits: { detail_oriented: 3, methodical: 2 },
      },
      {
        label: "Shipping fast and seeing real impact",
        value: "impact",
        traits: { fast_paced: 3, big_picture: 2 },
      },
    ],
  },
  {
    id: 10,
    question: "Pick the meeting format you'd actually enjoy:",
    subtitle: "Meetings are inevitable — preferences aren't",
    options: [
      {
        label: "Async update doc — no meeting needed",
        value: "async",
        traits: { solo: 3, verbal: 1, structured: 1 },
      },
      {
        label: "15-minute standup with clear agenda",
        value: "standup",
        traits: { structured: 2, fast_paced: 2, collaborative: 1 },
      },
      {
        label: "Casual walk-and-talk or coffee chat",
        value: "walk",
        traits: { collaborative: 2, flexible: 2, verbal: 1 },
      },
      {
        label: "Workshop-style with whiteboards and sticky notes",
        value: "workshop",
        traits: { visual: 3, collaborative: 2, big_picture: 1 },
      },
    ],
  },
  {
    id: 11,
    question: "When explaining your work to someone, you tend to:",
    subtitle: "How you communicate shapes understanding",
    options: [
      {
        label: "Start with the big picture, then zoom in",
        value: "top_down",
        traits: { big_picture: 3, structured: 1, verbal: 1 },
      },
      {
        label: "Walk through the details step by step",
        value: "step_by_step",
        traits: { detail_oriented: 3, structured: 2, methodical: 1 },
      },
      {
        label: "Draw it out or show a demo",
        value: "show_demo",
        traits: { visual: 3, fast_paced: 1 },
      },
      {
        label: "Tell a story about the problem and solution",
        value: "story",
        traits: { verbal: 3, collaborative: 1, big_picture: 1 },
      },
    ],
  },
  {
    id: 12,
    question: "End of the day — what leaves you feeling most satisfied?",
    subtitle: "Your definition of a good day",
    options: [
      {
        label: "Crossed everything off my list",
        value: "checklist",
        traits: { structured: 3, detail_oriented: 2, methodical: 1 },
      },
      {
        label: "Had a breakthrough idea or solved a hard problem",
        value: "breakthrough",
        traits: { big_picture: 2, fast_paced: 1, flexible: 2 },
      },
      {
        label: "Great conversations and alignment with the team",
        value: "alignment",
        traits: { collaborative: 3, verbal: 2 },
      },
      {
        label: "Made something I'm proud of",
        value: "crafted",
        traits: { detail_oriented: 2, visual: 2, solo: 1 },
      },
    ],
  },
]
