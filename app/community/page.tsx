"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { ThreadCard } from "@/components/community/thread-card"
import { ThreadFilters } from "@/components/community/thread-filters"
import { useThreads, type SortOption } from "@/lib/hooks/use-threads"
import { useVotes } from "@/lib/hooks/use-votes"
import { useTranslation } from "@/lib/i18n"
import type { ThreadCategory } from "@/lib/data/threads"

export default function CommunityPage() {
  const { getFilteredThreads, updateThreadVotes, isHydrated } = useThreads()
  const { getVote, toggleVote } = useVotes()
  const { t } = useTranslation()

  const [category, setCategory] = useState<ThreadCategory | "All">("All")
  const [sort, setSort] = useState<SortOption>("hot")
  const [search, setSearch] = useState("")

  const threads = getFilteredThreads(category, sort, search)

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex animate-pulse flex-col gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 rounded-xl bg-secondary" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {t.community.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.community.subtitle}
          </p>
        </div>
        <Link
          href="/community/new"
          className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">{t.community.newThread}</span>
        </Link>
      </div>

      <ThreadFilters
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        search={search}
        onSearchChange={setSearch}
      />

      <div className="mt-6 flex flex-col gap-3">
        {threads.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">
              {t.community.noDiscussions}
            </p>
          </div>
        ) : (
          threads.map((thread) => (
            <ThreadCard
              key={thread.id}
              thread={thread}
              userVote={getVote(thread.id)}
              onVote={(dir) =>
                toggleVote(thread.id, dir, (delta) =>
                  updateThreadVotes(thread.id, delta)
                )
              }
            />
          ))
        )}
      </div>
    </div>
  )
}
