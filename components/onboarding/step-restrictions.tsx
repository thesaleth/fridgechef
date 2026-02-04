"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { OnboardingData } from "@/app/onboarding/page"

type StepRestrictionsProps = {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
  onBack: () => void
}

const dietaryOptions = [
  { id: "vegetarian", label: "Vegetarien", description: "Sans viande ni poisson" },
  { id: "vegan", label: "Vegan", description: "Sans produits animaux" },
  { id: "pescatarian", label: "Pescetarien", description: "Poisson mais pas de viande" },
  { id: "flexitarian", label: "Flexitarien", description: "Peu de viande" },
  { id: "halal", label: "Halal", description: "Conforme aux regles halal" },
  { id: "kosher", label: "Casher", description: "Conforme aux regles casher" },
  { id: "low-carb", label: "Low Carb", description: "Peu de glucides" },
  { id: "keto", label: "Keto", description: "Regime cetogene" },
]

const allergyOptions = [
  { id: "gluten", label: "Gluten" },
  { id: "lactose", label: "Lactose" },
  { id: "nuts", label: "Fruits a coque" },
  { id: "peanuts", label: "Arachides" },
  { id: "eggs", label: "Oeufs" },
  { id: "soy", label: "Soja" },
  { id: "shellfish", label: "Crustaces" },
  { id: "fish", label: "Poisson" },
  { id: "sesame", label: "Sesame" },
  { id: "mustard", label: "Moutarde" },
]

export function StepRestrictions({
  data,
  updateData,
  onNext,
  onBack,
}: StepRestrictionsProps) {
  const toggleDiet = (dietId: string) => {
    const current = data.dietaryRestrictions
    const updated = current.includes(dietId)
      ? current.filter((d) => d !== dietId)
      : [...current, dietId]
    updateData({ dietaryRestrictions: updated })
  }

  const toggleAllergy = (allergyId: string) => {
    const current = data.allergies
    const updated = current.includes(allergyId)
      ? current.filter((a) => a !== allergyId)
      : [...current, allergyId]
    updateData({ allergies: updated })
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          Restrictions alimentaires
        </h1>
        <p className="text-muted-foreground">
          Dites-nous vos regimes et allergies pour des recettes 100% adaptees.
        </p>
      </div>

      {/* Dietary Restrictions */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Regime alimentaire
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {dietaryOptions.map((diet) => {
            const isSelected = data.dietaryRestrictions.includes(diet.id)
            return (
              <button
                key={diet.id}
                onClick={() => toggleDiet(diet.id)}
                className={`flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all hover:border-primary/50 ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background"
                }`}
              >
                <span
                  className={`font-medium ${
                    isSelected ? "text-primary" : "text-foreground"
                  }`}
                >
                  {diet.label}
                </span>
                <span className="text-sm text-muted-foreground">
                  {diet.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Allergies */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Allergies et intolerances
        </h2>
        <div className="flex flex-wrap gap-2">
          {allergyOptions.map((allergy) => {
            const isSelected = data.allergies.includes(allergy.id)
            return (
              <button
                key={allergy.id}
                onClick={() => toggleAllergy(allergy.id)}
                className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-all hover:border-primary/50 ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-foreground"
                }`}
              >
                {allergy.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          Retour
        </Button>
        <Button
          onClick={onNext}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Continuer
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
