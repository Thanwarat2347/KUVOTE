"use client"

import { cn } from "@/lib/utils"
import type { MatchResult } from "@/lib/matching"
import { policyQuestions } from "@/lib/data/policies"
import { useTranslation } from "@/lib/i18n"

interface ComparisonTableProps {
  results: MatchResult[]
  userAnswers: Record<string, number>
}

export function ComparisonTable({ results, userAnswers }: ComparisonTableProps) {
  const topCandidates = results.slice(0, 4)
  const { t } = useTranslation()

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-secondary/50">
            <th className="px-4 py-3 text-left font-semibold text-foreground">
              {t.results.policyTopic}
            </th>
            <th className="px-3 py-3 text-center font-semibold text-primary">
              {t.results.you}
            </th>
            {topCandidates.map((r) => (
              <th
                key={r.candidate.id}
                className="px-3 py-3 text-center font-semibold text-foreground"
              >
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-primary-foreground"
                    style={{ backgroundColor: r.candidate.color }}
                  >
                    {r.candidate.avatar}
                  </div>
                  <span className="max-w-[80px] truncate text-xs">
                    {r.candidate.name.split(" ")[0]}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {policyQuestions.map((q, i) => {
            const userVal = userAnswers[q.id]
            return (
              <tr
                key={q.id}
                className={cn(
                  "border-b border-border last:border-b-0",
                  i % 2 === 0 ? "bg-card" : "bg-secondary/20"
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-primary">
                      {q.category}
                    </span>
                    <span className="text-xs text-foreground leading-tight max-w-[200px]">
                      {q.statement.length > 60
                        ? q.statement.substring(0, 60) + "..."
                        : q.statement}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-primary/10 px-2 text-xs font-semibold text-primary">
                    {userVal ?? "-"}
                  </span>
                </td>
                {topCandidates.map((r) => {
                  const candidateVal = r.candidate.policies[q.id] ?? 3
                  const diff = userVal
                    ? Math.abs(userVal - candidateVal)
                    : 999
                  return (
                    <td key={r.candidate.id} className="px-3 py-3 text-center">
                      <span
                        className={cn(
                          "inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-2 text-xs font-semibold",
                          diff === 0
                            ? "bg-primary/20 text-primary"
                            : diff === 1
                              ? "bg-accent/20 text-accent-foreground"
                              : "bg-secondary text-muted-foreground"
                        )}
                      >
                        {candidateVal}
                      </span>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
