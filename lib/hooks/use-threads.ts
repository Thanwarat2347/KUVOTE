"use client"

import { useLocalStorage } from "./use-local-storage"
import { initialThreads, type Thread, type ThreadCategory } from "../data/threads"
import { useCallback, useMemo } from "react"

export type SortOption = "hot" | "new" | "top"

export function useThreads() {
  const [threads, setThreads, isHydrated] = useLocalStorage<Thread[]>(
    "ku-vote-threads",
    initialThreads
  )

  const addThread = useCallback(
    (thread: Omit<Thread, "id" | "createdAt" | "upvotes" | "commentCount">) => {
      const newThread: Thread = {
        ...thread,
        id: `thread-${Date.now()}`,
        createdAt: new Date().toISOString(),
        upvotes: 0,
        commentCount: 0,
      }
      setThreads((prev) => [newThread, ...prev])
      return newThread.id
    },
    [setThreads]
  )

  const incrementCommentCount = useCallback(
    (threadId: string) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, commentCount: t.commentCount + 1 } : t
        )
      )
    },
    [setThreads]
  )

  const updateThreadVotes = useCallback(
    (threadId: string, delta: number) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId ? { ...t, upvotes: t.upvotes + delta } : t
        )
      )
    },
    [setThreads]
  )

  const getFilteredThreads = useCallback(
    (category: ThreadCategory | "All", sort: SortOption, search: string) => {
      let filtered = [...threads]

      if (category !== "All") {
        filtered = filtered.filter((t) => t.category === category)
      }

      if (search.trim()) {
        const q = search.toLowerCase()
        filtered = filtered.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.body.toLowerCase().includes(q) ||
            t.author.toLowerCase().includes(q)
        )
      }

      switch (sort) {
        case "hot":
          filtered.sort((a, b) => {
            const aScore = a.upvotes + a.commentCount * 2
            const bScore = b.upvotes + b.commentCount * 2
            return bScore - aScore
          })
          break
        case "new":
          filtered.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
          break
        case "top":
          filtered.sort((a, b) => b.upvotes - a.upvotes)
          break
      }

      return filtered
    },
    [threads]
  )

  const getThreadById = useCallback(
    (id: string) => threads.find((t) => t.id === id) ?? null,
    [threads]
  )

  return {
    threads,
    isHydrated,
    addThread,
    incrementCommentCount,
    updateThreadVotes,
    getFilteredThreads,
    getThreadById,
  }
}
