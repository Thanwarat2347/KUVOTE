"use client"

import { useState } from "react"
import { Send, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/lib/i18n"

interface CommentFormProps {
  placeholder?: string
  onSubmit: (body: string) => void
  onCancel?: () => void
  compact?: boolean
}

export function CommentForm({
  placeholder,
  onSubmit,
  onCancel,
  compact = false,
}: CommentFormProps) {
  const [body, setBody] = useState("")
  const { t } = useTranslation()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!body.trim()) return
    onSubmit(body.trim())
    setBody("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={placeholder ?? t.community.commentPlaceholder}
        rows={compact ? 2 : 3}
        className={cn(
          "w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-ring",
          compact ? "text-sm" : "text-sm"
        )}
      />
      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
            {t.community.cancel}
          </button>
        )}
        <button
          type="submit"
          disabled={!body.trim()}
          className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="h-3.5 w-3.5" />
          {compact ? t.community.reply : t.community.commentBtn}
        </button>
      </div>
    </form>
  )
}
