"use client"

import { PiggyBank, Recycle, Compass, Wallet } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    icon: PiggyBank,
    title: "Economies garanties",
    description: "Reduisez votre budget courses de 30% en utilisant ce que vous avez deja.",
    stat: "-30%",
    statLabel: "sur votre budget",
  },
  {
    icon: Recycle,
    title: "Anti-gaspillage",
    description: "Plus de legumes oublies au fond du frigo. Chaque ingredient trouve sa recette.",
    stat: "0",
    statLabel: "gaspillage",
  },
  {
    icon: Compass,
    title: "Decouverte culinaire",
    description: "Explorez de nouvelles cuisines du monde entier adaptees a vos ingredients.",
    stat: "500+",
    statLabel: "cuisines",
  },
  {
    icon: Wallet,
    title: "Adapte au budget",
    description: "Definissez votre budget par repas et recevez des recettes en consequence.",
    stat: "100%",
    statLabel: "personnalise",
  },
]

export function BenefitsSection() {
  return (
    <section id="avantages" className="bg-muted/50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Pourquoi choisir FridgeChef ?
          </h2>
          <p className="text-lg text-muted-foreground">
            Une solution complete pour cuisiner mieux, moins cher et plus responsable.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <div className="absolute -right-4 -top-4 text-7xl font-bold text-primary/5 transition-colors group-hover:text-primary/10">
                {benefit.stat}
              </div>
              <div className="relative">
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="mb-4 text-muted-foreground">{benefit.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">{benefit.stat}</span>
                  <span className="text-sm text-muted-foreground">{benefit.statLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
