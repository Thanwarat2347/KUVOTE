"use client"

import Link from "next/link"
import { BarChart3 } from "lucide-react"
import { CandidateCard } from "@/components/candidates/candidate-card"
import { candidates } from "@/lib/data/candidates"
import { useTranslation } from "@/lib/i18n"

export default function CandidatesPage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {t.candidates.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.candidates.subtitle}
          </p>
        </div>
        <Link
          href="/match"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <BarChart3 className="h-4 w-4" />
          {t.candidates.findMatch}
        </Link>
      </div>

      <div className="flex flex-col gap-6">
        {candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-8 rounded-xl border border-border bg-card p-5">
        <h2 className="mb-3 text-sm font-semibold text-foreground">
          {t.candidates.scoreTitle}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {t.candidates.scoreDescription}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  style={{ opacity: i <= 1 ? 1 : 0.2 }}
                />
              ))}
            </div>
            <span>{t.candidates.stronglyOppose}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  style={{ opacity: i <= 3 ? 1 : 0.2 }}
                />
              ))}
            </div>
            <span>{t.candidates.neutral}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-1.5 w-1.5 rounded-full bg-primary" />
              ))}
            </div>
            <span>{t.candidates.stronglySupport}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
