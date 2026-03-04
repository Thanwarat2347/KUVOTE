"use client"

import { Search, Flame, Clock, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ThreadCategory } from "@/lib/data/threads"
import { threadCategories } from "@/lib/data/threads"
import type { SortOption } from "@/lib/hooks/use-threads"
import { useTranslation } from "@/lib/i18n"

interface ThreadFiltersProps {
  category: ThreadCategory | "All"
  onCategoryChange: (cat: ThreadCategory | "All") => void
  sort: SortOption
  onSortChange: (sort: SortOption) => void
  search: string
  onSearchChange: (search: string) => void
}

export function ThreadFilters({
  category,
  onCategoryChange,
  sort,
  onSortChange,
  search,
  onSearchChange,
}: ThreadFiltersProps) {
  const { t } = useTranslation()

  const sortOptions: { value: SortOption; label: string; icon: typeof Flame }[] = [
    { value: "hot", label: t.community.sortHot, icon: Flame },
    { value: "new", label: t.community.sortNew, icon: Clock },
    { value: "top", label: t.community.sortTop, icon: TrendingUp },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder={t.community.searchPlaceholder}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onCategoryChange("All")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              category === "All"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {t.community.all}
          </button>
          {threadCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort options */}
        <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSortChange(opt.value)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                sort === opt.value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <opt.icon className="h-3.5 w-3.5" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
