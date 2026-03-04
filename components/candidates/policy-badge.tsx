"use client"

import { cn } from "@/lib/utils"
import type { PolicyCategory } from "@/lib/data/policies"

const categoryStyles: Record<PolicyCategory, string> = {
  Education: "bg-primary/10 text-primary border-primary/20",
  Welfare: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  Activities: "bg-accent/15 text-accent-foreground border-accent/30",
  Facilities: "bg-chart-4/10 text-chart-4 border-chart-4/20",
}

interface PolicyBadgeProps {
  category: PolicyCategory
  label: string
  score: number
}

export function PolicyBadge({ category, label, score }: PolicyBadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium",
        categoryStyles[category]
      )}
    >
      <span>{label}</span>
      <span className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              i < score ? "bg-current opacity-100" : "bg-current opacity-20"
            )}
          />
        ))}
      </span>
    </div>
  )
}
