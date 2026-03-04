import { candidates, type Candidate } from "./data/candidates"
import { policyQuestions } from "./data/policies"

export interface MatchResult {
  candidate: Candidate
  percentage: number
  matchingPolicies: { questionId: string; userScore: number; candidateScore: number }[]
}

/**
 * Computes a weighted similarity score between user answers and each candidate's policy positions.
 * Uses a normalized distance-based approach: for each question, the closer the user's score
 * is to the candidate's, the higher the match.
 */
export function computeMatches(
  userAnswers: Record<string, number>
): MatchResult[] {
  const answeredIds = Object.keys(userAnswers)

  if (answeredIds.length === 0) return []

  return candidates
    .map((candidate) => {
      let totalScore = 0
      let maxPossible = 0

      const matchingPolicies = answeredIds.map((qId) => {
        const userScore = userAnswers[qId]
        const candidateScore = candidate.policies[qId] ?? 3 // default to neutral
        const distance = Math.abs(userScore - candidateScore)
        const similarity = 1 - distance / 4 // distance range 0-4, so similarity 0-1

        totalScore += similarity
        maxPossible += 1

        return { questionId: qId, userScore, candidateScore }
      })

      const percentage = maxPossible > 0
        ? Math.round((totalScore / maxPossible) * 100)
        : 0

      return {
        candidate,
        percentage,
        matchingPolicies,
      }
    })
    .sort((a, b) => b.percentage - a.percentage)
}

export function getPolicyLabel(questionId: string): string {
  const question = policyQuestions.find((q) => q.id === questionId)
  return question?.statement ?? questionId
}

export function getPolicyCategory(questionId: string) {
  const question = policyQuestions.find((q) => q.id === questionId)
  return question?.category ?? "General"
}
