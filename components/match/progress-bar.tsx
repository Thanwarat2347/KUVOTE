"use client"

import { useTranslation } from "@/lib/i18n"

interface MatchProgressBarProps {
  current: number
  total: number
}

export function MatchProgressBar({ current, total }: MatchProgressBarProps) {
  const { t } = useTranslation()
  const progress = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {t.match.questionOf
            .replace("{current}", String(Math.min(current + 1, total)))
            .replace("{total}", String(total))}
        </span>
        <span>{t.match.complete.replace("{percent}", String(Math.round(progress)))}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
