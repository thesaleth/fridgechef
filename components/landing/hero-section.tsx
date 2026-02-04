"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles, Play } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-6 gap-2 px-4 py-2">
              <Sparkles className="h-4 w-4" />
              <span>Nouveau : Planification de repas IA</span>
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transformez vos ingredients en
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> recettes delicieuses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl"
          >
            Notre IA analyse votre frigo et vos preferences pour vous proposer des recettes personnalisees. 
            Economisez, reduisez le gaspillage et decouvrez de nouvelles saveurs chaque jour.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/onboarding">
              <Button size="lg" className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
                Essayer gratuitement 7 jours
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Play className="h-4 w-4" />
              Voir la demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background bg-muted"
                    style={{
                      backgroundImage: `linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)`,
                      opacity: 0.7 + i * 0.1,
                    }}
                  />
                ))}
              </div>
              <span>+15 000 utilisateurs actifs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 fill-secondary text-secondary"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span>4.9/5 sur 2 000+ avis</span>
            </div>
          </motion.div>
        </div>

        {/* Hero Image/Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="relative rounded-2xl border border-border bg-card p-2 shadow-2xl">
            <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl" />
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted">
              <div className="flex h-full flex-col">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-destructive/60" />
                    <div className="h-3 w-3 rounded-full bg-secondary/60" />
                    <div className="h-3 w-3 rounded-full bg-primary/60" />
                  </div>
                  <div className="ml-4 flex-1 rounded-md bg-muted px-4 py-1 text-xs text-muted-foreground">
                    fridgechef.app/dashboard
                  </div>
                </div>
                {/* Mock dashboard content */}
                <div className="flex flex-1 p-4">
                  <div className="flex flex-1 gap-4">
                    {/* Sidebar */}
                    <div className="hidden w-48 flex-col gap-2 rounded-lg bg-card p-3 md:flex">
                      <div className="h-8 w-full rounded bg-primary/20" />
                      <div className="h-6 w-3/4 rounded bg-muted" />
                      <div className="h-6 w-3/4 rounded bg-muted" />
                      <div className="h-6 w-3/4 rounded bg-muted" />
                    </div>
                    {/* Main content */}
                    <div className="flex flex-1 flex-col gap-3">
                      <div className="h-10 w-1/3 rounded bg-muted" />
                      <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div key={i} className="rounded-lg bg-card p-3 shadow-sm">
                            <div className="mb-2 aspect-video rounded bg-gradient-to-br from-primary/30 to-secondary/30" />
                            <div className="h-4 w-3/4 rounded bg-muted" />
                            <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
