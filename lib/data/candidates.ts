export interface Candidate {
  id: string
  name: string
  party: string
  bio: string
  avatar: string
  color: string
  policies: Record<string, number> // policyId -> score 1-5
  keyPolicies: string[]
}

export const candidates: Candidate[] = [
  {
    id: "somchai",
    name: "Somchai Prasert",
    party: "Green Future Party",
    bio: "A passionate environmental science student committed to making KU the greenest campus in Thailand. Somchai has led multiple sustainability initiatives including the campus recycling program and the rooftop garden project.",
    avatar: "SP",
    color: "oklch(0.55 0.15 145)",
    policies: {
      "online-learning": 3,
      "curriculum-modernization": 4,
      "research-funding": 4,
      "mental-health": 3,
      "financial-aid": 3,
      "healthcare": 4,
      "club-funding": 3,
      "inter-university": 2,
      "wifi-upgrade": 4,
      "green-spaces": 5,
    },
    keyPolicies: [
      "100% renewable energy on campus by 2028",
      "Expand green spaces and community gardens",
      "Sustainable dining options in all cafeterias",
    ],
  },
  {
    id: "natthaya",
    name: "Natthaya Wongkham",
    party: "Student First Alliance",
    bio: "A psychology major who believes every student deserves access to comprehensive mental health support. Natthaya founded the peer counseling network and has been a vocal advocate for student welfare reforms.",
    avatar: "NW",
    color: "oklch(0.55 0.15 250)",
    policies: {
      "online-learning": 4,
      "curriculum-modernization": 3,
      "research-funding": 3,
      "mental-health": 5,
      "financial-aid": 5,
      "healthcare": 5,
      "club-funding": 3,
      "inter-university": 3,
      "wifi-upgrade": 3,
      "green-spaces": 3,
    },
    keyPolicies: [
      "24/7 mental health support hotline",
      "Double the financial aid budget",
      "Free healthcare clinics on campus",
    ],
  },
  {
    id: "pattarapong",
    name: "Pattarapong Siriwat",
    party: "Progress KU",
    bio: "A computer engineering student with a vision for a tech-forward campus. Pattarapong has developed several student apps and believes technology can solve many of the university's administrative challenges.",
    avatar: "PS",
    color: "oklch(0.55 0.15 200)",
    policies: {
      "online-learning": 5,
      "curriculum-modernization": 5,
      "research-funding": 5,
      "mental-health": 3,
      "financial-aid": 3,
      "healthcare": 3,
      "club-funding": 3,
      "inter-university": 4,
      "wifi-upgrade": 5,
      "green-spaces": 3,
    },
    keyPolicies: [
      "Campus-wide high-speed Wi-Fi upgrade",
      "AI-powered learning management system",
      "Digital student services portal",
    ],
  },
  {
    id: "kanya",
    name: "Kanya Thongdee",
    party: "United Campus",
    bio: "A communications major and president of the Student Activities Board. Kanya has organized over 50 events and believes a vibrant campus life is essential to the student experience.",
    avatar: "KT",
    color: "oklch(0.55 0.15 50)",
    policies: {
      "online-learning": 3,
      "curriculum-modernization": 3,
      "research-funding": 3,
      "mental-health": 4,
      "financial-aid": 4,
      "healthcare": 3,
      "club-funding": 5,
      "inter-university": 5,
      "wifi-upgrade": 3,
      "green-spaces": 4,
    },
    keyPolicies: [
      "Triple club funding allocation",
      "Annual inter-university festival",
      "New student center with modern facilities",
    ],
  },
]
