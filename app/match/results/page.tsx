"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, RotateCcw, Users } from "lucide-react"
import { ResultCard } from "@/components/match/result-card"
import { ComparisonTable } from "@/components/match/comparison-table"
import { computeMatches, type MatchResult } from "@/lib/matching"
import { useTranslation } from "@/lib/i18n"

export default function ResultsPage() {
  const [results, setResults] = useState<MatchResult[]>([])
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({})
  const [showComparison, setShowComparison] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const stored = window.localStorage.getItem("ku-vote-match-answers")
    if (stored) {
      const answers = JSON.parse(stored) as Record<string, number>
      setUserAnswers(answers)
      setResults(computeMatches(answers))
    }
  }, [])

  if (results.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">{t.results.noResultsTitle}</h1>
        <p className="mt-2 text-muted-foreground">
          {t.results.noResultsDescription}
        </p>
        <Link
          href="/match"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t.results.takeQuiz}
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        href="/match"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.results.backToQuiz}
      </Link>

      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          {t.results.title}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {t.results.subtitle.replace("{count}", String(Object.keys(userAnswers).length))}
        </p>
      </div>

      {/* Result Cards */}
      <div className="flex flex-col gap-4">
        {results.map((result, i) => (
          <ResultCard key={result.candidate.id} result={result} rank={i + 1} />
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setShowComparison(!showComparison)}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          {showComparison ? t.results.hideComparison : t.results.showComparison}
        </button>

        <Link
          href="/match"
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <RotateCcw className="h-4 w-4" />
          {t.results.retakeQuiz}
        </Link>

        <Link
          href="/candidates"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Users className="h-4 w-4" />
          {t.results.viewCandidates}
        </Link>
      </div>

      {/* Comparison Table */}
      {showComparison && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            {t.results.comparisonTitle}
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {t.results.comparisonSubtitle}
          </p>
          <ComparisonTable results={results} userAnswers={userAnswers} />
        </div>
      )}
    </div>
  )
}
