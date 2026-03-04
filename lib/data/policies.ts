export type PolicyCategory = "Education" | "Welfare" | "Activities" | "Facilities"

export interface PolicyQuestion {
  id: string
  category: PolicyCategory
  statement: string
  description: string
}

export const policyCategories: PolicyCategory[] = [
  "Education",
  "Welfare",
  "Activities",
  "Facilities",
]

export const categoryColors: Record<PolicyCategory, string> = {
  Education: "bg-chart-1 text-primary-foreground",
  Welfare: "bg-chart-2 text-primary-foreground",
  Activities: "bg-chart-3 text-accent-foreground",
  Facilities: "bg-chart-4 text-primary-foreground",
}

export const policyQuestions: PolicyQuestion[] = [
  {
    id: "online-learning",
    category: "Education",
    statement: "The university should invest heavily in online and hybrid learning platforms.",
    description: "This includes building a modern LMS, offering more online courses, and supporting remote participation.",
  },
  {
    id: "curriculum-modernization",
    category: "Education",
    statement: "The curriculum should be modernized to include more industry-relevant skills.",
    description: "Including AI literacy, data science, entrepreneurship, and cross-disciplinary courses.",
  },
  {
    id: "research-funding",
    category: "Education",
    statement: "More budget should be allocated to student research projects and grants.",
    description: "Supporting undergraduate research, providing lab access, and funding conference attendance.",
  },
  {
    id: "mental-health",
    category: "Welfare",
    statement: "Mental health services on campus should be significantly expanded.",
    description: "Including more counselors, peer support programs, stress management workshops, and 24/7 hotlines.",
  },
  {
    id: "financial-aid",
    category: "Welfare",
    statement: "Financial aid and scholarship programs should be expanded for students in need.",
    description: "Covering tuition assistance, emergency funds, textbook subsidies, and part-time job placement.",
  },
  {
    id: "healthcare",
    category: "Welfare",
    statement: "The university should provide comprehensive healthcare services on campus.",
    description: "Including a well-equipped health center, dental care, and partnerships with nearby hospitals.",
  },
  {
    id: "club-funding",
    category: "Activities",
    statement: "Student clubs and organizations should receive significantly more funding.",
    description: "Allowing clubs to organize larger events, bring in speakers, and participate in competitions.",
  },
  {
    id: "inter-university",
    category: "Activities",
    statement: "The university should organize more inter-university events and exchanges.",
    description: "Sports competitions, academic conferences, cultural exchanges, and collaborative projects.",
  },
  {
    id: "wifi-upgrade",
    category: "Facilities",
    statement: "Campus Wi-Fi and tech infrastructure should be a top investment priority.",
    description: "Upgrading network speed, coverage in all buildings, and providing device lending programs.",
  },
  {
    id: "green-spaces",
    category: "Facilities",
    statement: "More green spaces, parks, and sustainable infrastructure should be developed on campus.",
    description: "Including community gardens, solar panels, bike lanes, and eco-friendly building renovations.",
  },
]

export const likertScale = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
]
