"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, Clock, MessageSquare } from "lucide-react"
import { VoteButton } from "@/components/community/vote-button"
import { CommentCard } from "@/components/community/comment-card"
import { CommentForm } from "@/components/community/comment-form"
import { useThreads } from "@/lib/hooks/use-threads"
import { useComments } from "@/lib/hooks/use-comments"
import { useVotes } from "@/lib/hooks/use-votes"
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

export default function ThreadDetailPage({
  params,
}: {
  params: Promise<{ threadId: string }>
}) {
  const { threadId } = use(params)
  const { getThreadById, updateThreadVotes, incrementCommentCount, isHydrated } = useThreads()
  const { getThreadComments, addComment, updateCommentVotes } = useComments()
  const { getVote, toggleVote } = useVotes()
  const { t } = useTranslation()

  const thread = getThreadById(threadId)
  const allComments = getThreadComments(threadId)
  const topLevelComments = allComments.filter((c) => !c.parentId)

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex animate-pulse flex-col gap-4">
          <div className="h-8 w-48 rounded bg-secondary" />
          <div className="h-48 rounded-xl bg-secondary" />
          <div className="h-32 rounded-xl bg-secondary" />
        </div>
      </div>
    )
  }

  if (!thread) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground">{t.community.threadNotFound}</h1>
        <p className="mt-2 text-muted-foreground">
          {t.community.threadNotFoundDescription}
        </p>
        <Link
          href="/community"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.community.backToCommunity}
        </Link>
      </div>
    )
  }

  const handleAddComment = (body: string, parentId?: string) => {
    addComment({
      threadId,
      parentId: parentId ?? null,
      author: "You",
      body,
    })
    incrementCommentCount(threadId)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        href="/community"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.community.backToCommunity}
      </Link>

      {/* Thread */}
      <article className="rounded-xl border border-border bg-card p-6">
        <div className="flex gap-4">
          <VoteButton
            count={thread.upvotes}
            userVote={getVote(thread.id)}
            onVote={(dir) =>
              toggleVote(thread.id, dir, (delta) =>
                updateThreadVotes(thread.id, delta)
              )
            }
          />

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {thread.category}
              </span>
              <span className="text-xs text-muted-foreground">
                {t.community.postedBy} <span className="font-medium text-foreground/80">{thread.author}</span>
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {timeAgo(thread.createdAt, t.community.justNow)}
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight text-card-foreground md:text-2xl">
              {thread.title}
            </h1>

            <div className="whitespace-pre-wrap text-sm text-card-foreground/90 leading-relaxed">
              {thread.body}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MessageSquare className="h-3.5 w-3.5" />
              {allComments.length} {allComments.length === 1 ? t.community.comment : t.community.comments}
            </div>
          </div>
        </div>
      </article>

      {/* Comment Form */}
      <div className="mt-6">
        <h2 className="mb-3 text-sm font-semibold text-foreground">
          {t.community.addComment}
        </h2>
        <CommentForm
          onSubmit={(body) => handleAddComment(body)}
          placeholder={t.community.commentPlaceholder}
        />
      </div>

      {/* Comments */}
      <div className="mt-8">
        <h2 className="mb-4 text-sm font-semibold text-foreground">
          {t.community.commentsCount} ({allComments.length})
        </h2>

        {topLevelComments.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">
              {t.community.noComments}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {topLevelComments.map((comment) => {
              const replies = allComments.filter(
                (c) => c.parentId === comment.id
              )
              return (
                <div
                  key={comment.id}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <CommentCard
                    comment={comment}
                    replies={replies}
                    userVote={getVote(comment.id)}
                    onVote={(dir) =>
                      toggleVote(comment.id, dir, (delta) =>
                        updateCommentVotes(comment.id, delta)
                      )
                    }
                    onReply={(body, parentId) =>
                      handleAddComment(body, parentId)
                    }
                    getReplyVote={getVote}
                    onReplyVote={(replyId, dir) =>
                      toggleVote(replyId, dir, (delta) =>
                        updateCommentVotes(replyId, delta)
                      )
                    }
                  />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
