"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle2, ChefHat, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import type { OnboardingData } from "@/app/onboarding/page"
import confetti from "canvas-confetti"
import { useEffect } from "react"

type StepCompleteProps = {
  data: OnboardingData
}

export function StepComplete({ data }: StepCompleteProps) {
  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#8BA888", "#FF9B71", "#F5F5DC"],
    })
  }, [])

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
      >
        <CheckCircle2 className="h-10 w-10 text-primary" />
      </motion.div>

      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          Votre profil est pret !
        </h1>
        <p className="text-muted-foreground">
          FridgeChef va maintenant vous proposer des recettes personnalisees
          selon vos preferences.
        </p>
      </div>

      {/* Summary */}
      <div className="mb-8 rounded-xl border border-border bg-background p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <ChefHat className="h-5 w-5 text-primary" />
          Resume de votre profil
        </h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Cuisines preferees</p>
            <p className="font-medium text-foreground">
              {data.cuisinePreferences.length > 0
                ? data.cuisinePreferences
                    .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
                    .join(", ")
                : "Toutes les cuisines"}
            </p>
          </div>
          {data.dietaryRestrictions.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground">Regime alimentaire</p>
              <p className="font-medium text-foreground">
                {data.dietaryRestrictions
                  .map((d) => d.charAt(0).toUpperCase() + d.slice(1))
                  .join(", ")}
              </p>
            </div>
          )}
          {data.allergies.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground">Allergies</p>
              <p className="font-medium text-foreground">
                {data.allergies
                  .map((a) => a.charAt(0).toUpperCase() + a.slice(1))
                  .join(", ")}
              </p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Budget par repas</p>
              <p className="font-medium text-foreground">
                {data.budgetPerMeal}€ / personne
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Foyer</p>
              <p className="font-medium text-foreground">
                {data.householdSize}{" "}
                {data.householdSize === 1 ? "personne" : "personnes"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <Link href="/dashboard">
        <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          Acceder a mon tableau de bord
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </div>
  )
}
