"use client"

import { cn } from "@/lib/utils"
import type { PolicyQuestion } from "@/lib/data/policies"
import { useTranslation } from "@/lib/i18n"

interface QuestionCardProps {
  question: PolicyQuestion
  currentAnswer: number | undefined
  onAnswer: (value: number) => void
}

export function QuestionCard({ question, currentAnswer, onAnswer }: QuestionCardProps) {
  const { t } = useTranslation()

  const likertOptions = [
    { value: 1, label: t.likert.stronglyDisagree },
    { value: 2, label: t.likert.disagree },
    { value: 3, label: t.likert.neutral },
    { value: 4, label: t.likert.agree },
    { value: 5, label: t.likert.stronglyAgree },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {question.category}
        </span>
        <h2 className="text-lg font-bold text-foreground leading-snug md:text-xl">
          {question.statement}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {question.description}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {likertOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className={cn(
              "flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all",
              currentAnswer === option.value
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-card-foreground hover:border-primary/30 hover:bg-secondary"
            )}
          >
            <div
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                currentAnswer === option.value
                  ? "border-primary bg-primary"
                  : "border-muted-foreground/40"
              )}
            >
              {currentAnswer === option.value && (
                <div className="h-2 w-2 rounded-full bg-primary-foreground" />
              )}
            </div>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
