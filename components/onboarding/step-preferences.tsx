"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import type { OnboardingData } from "@/app/onboarding/page"

type StepPreferencesProps = {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
}

const cuisineOptions = [
  { id: "french", label: "Francaise", icon: "🇫🇷" },
  { id: "italian", label: "Italienne", icon: "🇮🇹" },
  { id: "asian", label: "Asiatique", icon: "🥢" },
  { id: "mexican", label: "Mexicaine", icon: "🌮" },
  { id: "indian", label: "Indienne", icon: "🍛" },
  { id: "mediterranean", label: "Mediterraneenne", icon: "🫒" },
  { id: "american", label: "Americaine", icon: "🍔" },
  { id: "japanese", label: "Japonaise", icon: "🍱" },
  { id: "thai", label: "Thailandaise", icon: "🍜" },
  { id: "middle-eastern", label: "Moyen-Orient", icon: "🧆" },
  { id: "african", label: "Africaine", icon: "🥘" },
  { id: "korean", label: "Coreenne", icon: "🥟" },
]

export function StepPreferences({
  data,
  updateData,
  onNext,
}: StepPreferencesProps) {
  const toggleCuisine = (cuisineId: string) => {
    const current = data.cuisinePreferences
    const updated = current.includes(cuisineId)
      ? current.filter((c) => c !== cuisineId)
      : [...current, cuisineId]
    updateData({ cuisinePreferences: updated })
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          Quelles cuisines vous font envie ?
        </h1>
        <p className="text-muted-foreground">
          Selectionnez vos cuisines preferees pour des recettes sur mesure.
          Vous pouvez en choisir plusieurs.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {cuisineOptions.map((cuisine) => {
          const isSelected = data.cuisinePreferences.includes(cuisine.id)
          return (
            <button
              key={cuisine.id}
              onClick={() => toggleCuisine(cuisine.id)}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:border-primary/50 ${
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-background"
              }`}
            >
              <span className="text-2xl">{cuisine.icon}</span>
              <span
                className={`text-sm font-medium ${
                  isSelected ? "text-primary" : "text-foreground"
                }`}
              >
                {cuisine.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={onNext}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={data.cuisinePreferences.length === 0}
        >
          Continuer
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
