"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { PolicyBadge } from "./policy-badge"
import type { Candidate } from "@/lib/data/candidates"
import { policyQuestions } from "@/lib/data/policies"
import { useTranslation } from "@/lib/i18n"

interface CandidateCardProps {
  candidate: Candidate
}

export function CandidateCard({ candidate }: CandidateCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { t } = useTranslation()

  return (
    <div className="rounded-xl border border-border bg-card transition-all hover:shadow-md">
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold text-primary-foreground"
            style={{ backgroundColor: candidate.color }}
          >
            {candidate.avatar}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 className="text-lg font-bold text-card-foreground">
              {candidate.name}
            </h2>
            <p className="text-sm font-medium text-primary">
              {candidate.party}
            </p>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              {candidate.bio}
            </p>
          </div>
        </div>

        {/* Key Policies */}
        <div className="mt-4">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.candidates.keyPromises}
          </h3>
          <ul className="flex flex-col gap-1.5">
            {candidate.keyPolicies.map((policy) => (
              <li
                key={policy}
                className="flex items-start gap-2 text-sm text-card-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {policy}
              </li>
            ))}
          </ul>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
        >
          {expanded ? (
            <>
              {t.candidates.hidePositions} <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              {t.candidates.viewPositions} <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Expanded Policy Positions */}
      {expanded && (
        <div className="border-t border-border px-6 py-4">
          <div className="flex flex-wrap gap-2">
            {policyQuestions.map((q) => {
              const score = candidate.policies[q.id] ?? 3
              return (
                <PolicyBadge
                  key={q.id}
                  category={q.category}
                  label={q.id
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                  score={score}
                />
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
