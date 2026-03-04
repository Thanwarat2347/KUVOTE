import type { PolicyCategory } from "./policies"

export type ThreadCategory = PolicyCategory | "General" | "Candidate"

export interface Thread {
  id: string
  title: string
  body: string
  author: string
  category: ThreadCategory
  createdAt: string
  upvotes: number
  commentCount: number
}

export const threadCategories: ThreadCategory[] = [
  "General",
  "Education",
  "Welfare",
  "Activities",
  "Facilities",
  "Candidate",
]

export const initialThreads: Thread[] = [
  {
    id: "thread-1",
    title: "Which candidate has the most realistic plan for Wi-Fi upgrades?",
    body: "I've been reading through all the candidate platforms and Pattarapong's Progress KU seems to have the most detailed tech plan. But is it realistic? The campus network infrastructure is really outdated. I'd love to hear from anyone in the engineering faculty who knows about the current state of things.\n\nAlso, has anyone asked the candidates about their timeline for implementation? It's easy to promise things but actually delivering within a term is different.",
    author: "TechStudent42",
    category: "Facilities",
    createdAt: "2026-02-15T10:30:00Z",
    upvotes: 24,
    commentCount: 3,
  },
  {
    id: "thread-2",
    title: "Mental health services are severely underfunded - we need to talk about this",
    body: "I waited 3 weeks to get a counseling appointment last semester. Three weeks. This is unacceptable. Natthaya's proposal for a 24/7 hotline sounds great, but what about just having enough counselors during regular hours first?\n\nI think all candidates need to address this issue more seriously. It's not just about adding services, it's about making existing ones actually accessible.",
    author: "ConcernedKU",
    category: "Welfare",
    createdAt: "2026-02-14T08:15:00Z",
    upvotes: 47,
    commentCount: 5,
  },
  {
    id: "thread-3",
    title: "Green Future Party's sustainability plan - too ambitious or just right?",
    body: "Somchai's plan for 100% renewable energy by 2028 sounds incredible, but I'm skeptical. The current campus runs on a mix of grid power and we don't even have basic recycling in many buildings.\n\nDon't get me wrong, I support sustainability. But should we be focusing on achievable goals first? Like proper waste management and energy efficiency before jumping to renewables?",
    author: "EcoRealist",
    category: "Candidate",
    createdAt: "2026-02-13T14:45:00Z",
    upvotes: 18,
    commentCount: 2,
  },
  {
    id: "thread-4",
    title: "Why aren't we talking about curriculum modernization more?",
    body: "I feel like the election debates are all about facilities and activities, but what about what we actually learn? Half my courses still use textbooks from 2015. We need AI literacy, data skills, and real-world project experience.\n\nProgress KU and Green Future both mention this, but it's buried in their platforms. This should be a top priority.",
    author: "FutureReady",
    category: "Education",
    createdAt: "2026-02-12T09:00:00Z",
    upvotes: 31,
    commentCount: 4,
  },
  {
    id: "thread-5",
    title: "Club funding is a joke - here's why United Campus has my vote",
    body: "I run the robotics club and our annual budget is barely enough for one competition entry. Meanwhile, we're expected to represent KU at national events. Kanya's proposal to triple club funding would be a game changer.\n\nI know some people think activities aren't as important as academics, but clubs teach skills you can't get in a classroom: leadership, teamwork, project management, budgeting. It's time we took this seriously.",
    author: "RoboticsPresident",
    category: "Activities",
    createdAt: "2026-02-11T16:20:00Z",
    upvotes: 22,
    commentCount: 3,
  },
  {
    id: "thread-6",
    title: "Can we have a civil debate about financial aid policy?",
    body: "I've seen a lot of heated arguments about which candidate's financial aid plan is best. Let's break it down objectively:\n\n- Student First Alliance wants to double the budget\n- United Campus wants to expand emergency funds\n- Progress KU wants tech-based solutions\n- Green Future focuses on sustainability scholarships\n\nEach approach has merits. What do you think would help the most students?",
    author: "PolicyWonk",
    category: "Welfare",
    createdAt: "2026-02-10T11:30:00Z",
    upvotes: 35,
    commentCount: 6,
  },
  {
    id: "thread-7",
    title: "First-year students: what issues matter most to you?",
    body: "I'm a second-year trying to understand what incoming students care about. The election affects everyone but I feel like first-years are often overlooked in these discussions.\n\nWhat would make your KU experience better? Better orientation? More accessible faculty? Dorm improvements? Let us know!",
    author: "SeniorMentor",
    category: "General",
    createdAt: "2026-02-09T13:00:00Z",
    upvotes: 15,
    commentCount: 4,
  },
]
