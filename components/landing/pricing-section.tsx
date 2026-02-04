"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const plans = [
  {
    name: "Gratuit",
    description: "Pour decouvrir FridgeChef",
    price: "0",
    period: "/mois",
    features: [
      "5 recettes par semaine",
      "Ingredients de base",
      "1 profil utilisateur",
      "Recettes communautaires",
    ],
    cta: "Commencer gratuitement",
    popular: false,
  },
  {
    name: "Premium",
    description: "Pour les passionnes de cuisine",
    price: "9,99",
    period: "/mois",
    features: [
      "Recettes illimitees",
      "IA avancee personnalisee",
      "Planification de repas",
      "Liste de courses auto",
      "Suivi nutritionnel",
      "Support prioritaire",
    ],
    cta: "Essayer 7 jours gratuits",
    popular: true,
  },
  {
    name: "Famille",
    description: "Pour toute la famille",
    price: "14,99",
    period: "/mois",
    features: [
      "Tout Premium inclus",
      "Jusqu'a 6 profils",
      "Preferences par membre",
      "Recettes familiales",
      "Budget familial",
      "Partage de listes",
    ],
    cta: "Essayer 7 jours gratuits",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="tarifs" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Des tarifs simples et transparents
          </h2>
          <p className="text-lg text-muted-foreground">
            Choisissez le plan qui correspond a vos besoins. Sans engagement, annulez a tout moment.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl border ${
                plan.popular
                  ? "border-primary bg-card shadow-xl"
                  : "border-border bg-card"
              } p-8`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="gap-1 bg-primary px-4 py-1 text-primary-foreground">
                    <Sparkles className="h-3 w-3" />
                    Le plus populaire
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground">{plan.price}€</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/onboarding">
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-transparent"
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          Tous les prix sont en euros. TVA incluse. Paiement securise par Stripe.
        </motion.p>
      </div>
    </section>
  )
}
