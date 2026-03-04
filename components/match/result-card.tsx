"use client"

import { useEffect, useState } from "react"
import type { MatchResult } from "@/lib/matching"
import { useTranslation } from "@/lib/i18n"

interface ResultCardProps {
  result: MatchResult
  rank: number
}

export function ResultCard({ result, rank }: ResultCardProps) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)
  const { t } = useTranslation()

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedPercentage(result.percentage)
    }, rank * 150)
    return () => clearTimeout(timer)
  }, [result.percentage, rank])

  const circumference = 2 * Math.PI * 40
  const strokeDashoffset =
    circumference - (animatedPercentage / 100) * circumference

  return (
    <div className="flex items-center gap-5 rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md">
      {/* Circular progress */}
      <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="currentColor"
            className="text-secondary"
            strokeWidth="6"
          />
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="currentColor"
            className="text-primary"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
          />
        </svg>
        <span className="absolute text-lg font-bold text-foreground">
          {animatedPercentage}%
        </span>
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          {rank === 1 && (
            <span className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">
              {t.results.bestMatch}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-primary-foreground"
            style={{ backgroundColor: result.candidate.color }}
          >
            {result.candidate.avatar}
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">
              {result.candidate.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {result.candidate.party}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {result.candidate.keyPolicies.slice(0, 2).map((policy) => (
            <span
              key={policy}
              className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
            >
              {policy}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
