"use client"

import { useLocalStorage } from "./use-local-storage"
import { useCallback } from "react"

// Stores which items the user has voted on: itemId -> 1 (upvoted) or -1 (downvoted)
type VoteMap = Record<string, 1 | -1>

export function useVotes() {
  const [votes, setVotes] = useLocalStorage<VoteMap>("ku-vote-votes", {})

  const getVote = useCallback(
    (itemId: string): 1 | -1 | 0 => votes[itemId] ?? 0,
    [votes]
  )

  const toggleVote = useCallback(
    (
      itemId: string,
      direction: 1 | -1,
      onDelta: (delta: number) => void
    ) => {
      const current = votes[itemId] ?? 0

      if (current === direction) {
        // Undo the vote
        setVotes((prev) => {
          const next = { ...prev }
          delete next[itemId]
          return next
        })
        onDelta(-direction)
      } else if (current === 0) {
        // New vote
        setVotes((prev) => ({ ...prev, [itemId]: direction }))
        onDelta(direction)
      } else {
        // Switch direction
        setVotes((prev) => ({ ...prev, [itemId]: direction }))
        onDelta(direction * 2)
      }
    },
    [votes, setVotes]
  )

  return { getVote, toggleVote }
}
