"use client"

import { useLocalStorage } from "./use-local-storage"
import { initialComments, type Comment } from "../data/comments"
import { useCallback } from "react"

export function useComments() {
  const [comments, setComments, isHydrated] = useLocalStorage<Comment[]>(
    "ku-vote-comments",
    initialComments
  )

  const getThreadComments = useCallback(
    (threadId: string) => comments.filter((c) => c.threadId === threadId),
    [comments]
  )

  const addComment = useCallback(
    (comment: Omit<Comment, "id" | "createdAt" | "upvotes">) => {
      const newComment: Comment = {
        ...comment,
        id: `comment-${Date.now()}`,
        createdAt: new Date().toISOString(),
        upvotes: 0,
      }
      setComments((prev) => [...prev, newComment])
      return newComment
    },
    [setComments]
  )

  const updateCommentVotes = useCallback(
    (commentId: string, delta: number) => {
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId ? { ...c, upvotes: c.upvotes + delta } : c
        )
      )
    },
    [setComments]
  )

  return {
    comments,
    isHydrated,
    getThreadComments,
    addComment,
    updateCommentVotes,
  }
}
