"use client"

import Link from "next/link"
import { MessageSquare, Clock } from "lucide-react"
import { VoteButton } from "./vote-button"
import type { Thread } from "@/lib/data/threads"
import { useTranslation } from "@/lib/i18n"

function timeAgo(dateStr: string, justNowLabel: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)
  if (diff < 60) return justNowLabel
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

interface ThreadCardProps {
  thread: Thread
  userVote: 1 | -1 | 0
  onVote: (direction: 1 | -1) => void
}

export function ThreadCard({ thread, userVote, onVote }: ThreadCardProps) {
  const { t } = useTranslation()

  return (
    <Link
      href={`/community/${thread.id}`}
      className="group flex gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-md"
    >
      <VoteButton count={thread.upvotes} userVote={userVote} onVote={onVote} />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
            {thread.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {timeAgo(thread.createdAt, t.community.justNow)}
          </span>
        </div>

        <h3 className="text-base font-semibold text-card-foreground group-hover:text-primary transition-colors leading-snug">
          {thread.title}
        </h3>

        <p className="line-clamp-2 text-sm text-muted-foreground leading-relaxed">
          {thread.body}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/70">
            {thread.author}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" />
            {thread.commentCount} {thread.commentCount === 1 ? t.community.comment : t.community.comments}
          </span>
        </div>
      </div>
    </Link>
  )
}
