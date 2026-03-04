"use client"

import Link from "next/link"
import { Vote } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Vote className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">KU Vote</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <Link href="/community" className="transition-colors hover:text-foreground">
            {t.nav.community}
          </Link>
          <Link href="/match" className="transition-colors hover:text-foreground">
            {t.nav.policyMatch}
          </Link>
          <Link href="/candidates" className="transition-colors hover:text-foreground">
            {t.nav.candidates}
          </Link>
        </nav>

        <p className="text-sm text-muted-foreground">
          {t.footer.tagline}
        </p>
      </div>
    </footer>
  )
}
