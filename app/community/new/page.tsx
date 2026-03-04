"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"
import { useThreads } from "@/lib/hooks/use-threads"
import { threadCategories, type ThreadCategory } from "@/lib/data/threads"
import { useTranslation } from "@/lib/i18n"
import { toast } from "sonner"

export default function NewThreadPage() {
  const router = useRouter()
  const { addThread } = useThreads()
  const { t } = useTranslation()

  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [category, setCategory] = useState<ThreadCategory>("General")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      toast.error(t.newThread.errorTitle)
      return
    }
    if (!body.trim()) {
      toast.error(t.newThread.errorBody)
      return
    }

    addThread({
      title: title.trim(),
      body: body.trim(),
      author: "You",
      category,
    })

    toast.success(t.newThread.success)
    router.push("/community")
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link
        href="/community"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.community.backToCommunity}
      </Link>

      <h1 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
        {t.newThread.title}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Category */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">
            {t.newThread.categoryLabel}
          </label>
          <div className="flex flex-wrap gap-2">
            {threadCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="text-sm font-medium text-foreground">
            {t.newThread.titleLabel}
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.newThread.titlePlaceholder}
            className="h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-2">
          <label htmlFor="body" className="text-sm font-medium text-foreground">
            {t.newThread.contentLabel}
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t.newThread.contentPlaceholder}
            rows={8}
            className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Send className="h-4 w-4" />
          {t.newThread.submit}
        </button>
      </form>
    </div>
  )
}
