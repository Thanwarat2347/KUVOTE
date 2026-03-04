"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, BarChart3 } from "lucide-react"
import { QuestionCard } from "@/components/match/question-card"
import { MatchProgressBar } from "@/components/match/progress-bar"
import { policyQuestions } from "@/lib/data/policies"
import { useTranslation } from "@/lib/i18n"

export default function MatchPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [started, setStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const totalQuestions = policyQuestions.length
  const currentQuestion = policyQuestions[currentIndex]
  const answeredCount = Object.keys(answers).length

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }))
  }

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("ku-vote-match-answers", JSON.stringify(answers))
      }
      router.push("/match/results")
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.match.title}
          </h1>

          <p className="max-w-lg text-muted-foreground leading-relaxed">
            {t.match.description.replace("{count}", String(totalQuestions))}
          </p>

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 text-left">
            <h2 className="text-sm font-semibold text-foreground">
              {t.match.howItWorks}
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  1
                </span>
                {t.match.step1}
              </li>
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  2
                </span>
                {t.match.step2}
              </li>
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  3
                </span>
                {t.match.step3}
              </li>
            </ul>
          </div>

          <button
            onClick={() => setStarted(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.match.startQuiz}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <MatchProgressBar current={answeredCount} total={totalQuestions} />

      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <QuestionCard
          question={currentQuestion}
          currentAnswer={answers[currentQuestion.id]}
          onAnswer={handleAnswer}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.match.previous}
        </button>

        <span className="text-xs text-muted-foreground">
          {currentIndex + 1} / {totalQuestions}
        </span>

        <button
          onClick={handleNext}
          disabled={!answers[currentQuestion.id]}
          className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {currentIndex === totalQuestions - 1 ? t.match.seeResults : t.match.next}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
