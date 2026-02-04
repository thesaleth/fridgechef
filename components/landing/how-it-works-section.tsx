"use client"

import { ShoppingBasket, Brain, Utensils, Leaf, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    icon: ShoppingBasket,
    title: "Ajoutez vos ingredients",
    description: "Scannez vos courses ou ajoutez manuellement ce que contient votre frigo et vos placards.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Brain,
    title: "L'IA analyse vos gouts",
    description: "Notre algorithme apprend vos preferences, allergies et restrictions alimentaires.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Utensils,
    title: "Recettes personnalisees",
    description: "Recevez des suggestions adaptees a votre budget, temps disponible et niveau de cuisine.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Leaf,
    title: "Cuisinez sans gaspiller",
    description: "Utilisez tous vos ingredients avant qu'ils ne periment. Bon pour vous et la planete.",
    color: "bg-secondary/10 text-secondary",
  },
]

export function HowItWorksSection() {
  return (
    <section id="comment-ca-marche" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Comment ca marche ?
          </h2>
          <p className="text-lg text-muted-foreground">
            En 4 etapes simples, passez de ingredients en vrac a des repas delicieux et equilibres.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-5xl">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/50 via-secondary/50 to-primary/50 md:block" />

          <div className="grid gap-8 md:gap-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center gap-6 md:gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className={`rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md ${
                    index % 2 === 0 ? "md:ml-auto md:mr-12" : "md:ml-12 md:mr-auto"
                  } max-w-md`}>
                    <div className={`mb-4 inline-flex items-center justify-center rounded-xl p-3 ${step.color}`}>
                      <step.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>

                {/* Step number */}
                <div className="absolute left-1/2 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-background bg-card font-bold text-foreground shadow-lg md:flex">
                  {index + 1}
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="/onboarding"
            className="inline-flex items-center gap-2 text-lg font-medium text-primary transition-colors hover:text-primary/80"
          >
            Commencer maintenant
            <ArrowRight className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
