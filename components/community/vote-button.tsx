"use client"

import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoteButtonProps {
  count: number
  userVote: 1 | -1 | 0
  onVote: (direction: 1 | -1) => void
  orientation?: "vertical" | "horizontal"
}

export function VoteButton({ count, userVote, onVote, orientation = "vertical" }: VoteButtonProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-0.5",
        orientation === "vertical" ? "flex-col" : "flex-row"
      )}
    >
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          onVote(1)
        }}
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
          userVote === 1
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        )}
        aria-label="Upvote"
      >
        <ChevronUp className="h-4 w-4" />
      </button>
      <span
        className={cn(
          "min-w-[2ch] text-center text-sm font-semibold",
          userVote === 1 && "text-primary",
          userVote === -1 && "text-destructive",
          userVote === 0 && "text-muted-foreground"
        )}
      >
        {count}
      </span>
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          onVote(-1)
        }}
        className={cn(
          "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
          userVote === -1
            ? "bg-destructive text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        )}
        aria-label="Downvote"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  )
}
