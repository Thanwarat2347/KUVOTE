"use client"

import Link from "next/link"
import {
  MessageSquare,
  BarChart3,
  Users,
  ArrowRight,
  Vote,
  Shield,
  TrendingUp,
} from "lucide-react"
import { useTranslation } from "@/lib/i18n"

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary px-4 py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary-foreground" />
          <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-primary-foreground" />
        </div>
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/20 backdrop-blur-sm">
            <Vote className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            {t.home.heroTitle1}
            <br />
            {t.home.heroTitle2}
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-primary-foreground/80 md:text-xl">
            {t.home.heroDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/match"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-105"
            >
              {t.home.ctaMatch}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/community"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              {t.home.ctaDiscussion}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.home.featuresTitle}
            </h2>
            <p className="mt-3 text-pretty text-lg text-muted-foreground">
              {t.home.featuresSubtitle}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/community"
              className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">
                {t.home.communityTitle}
              </h3>
              <p className="text-muted-foreground">
                {t.home.communityDescription}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-1">
                {t.home.communityLink}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/match"
              className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                <BarChart3 className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">
                {t.home.matchTitle}
              </h3>
              <p className="text-muted-foreground">
                {t.home.matchDescription}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-1">
                {t.home.matchLink}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-secondary/50 px-4 py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { label: t.home.statCandidates, value: "4", icon: Users },
            { label: t.home.statPolicyTopics, value: "10", icon: BarChart3 },
            { label: t.home.statDiscussions, value: "7+", icon: MessageSquare },
            { label: t.home.statCategories, value: "4", icon: TrendingUp },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <stat.icon className="h-5 w-5 text-primary" />
              <span className="text-3xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {t.home.valuesTitle}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: t.home.safeSpaceTitle,
                description: t.home.safeSpaceDescription,
              },
              {
                icon: BarChart3,
                title: t.home.policyFocusedTitle,
                description: t.home.policyFocusedDescription,
              },
              {
                icon: Vote,
                title: t.home.studentDrivenTitle,
                description: t.home.studentDrivenDescription,
              },
            ].map((value) => (
              <div
                key={value.title}
                className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
