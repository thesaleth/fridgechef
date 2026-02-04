"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react"
import type { OnboardingData } from "@/app/onboarding/page"

type StepProfileProps = {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
  onBack: () => void
}

const cookingLevels = [
  {
    id: "beginner",
    label: "Debutant",
    description: "Je commence a cuisiner",
    icon: "🌱",
  },
  {
    id: "intermediate",
    label: "Intermediaire",
    description: "Je me debrouille bien",
    icon: "🍳",
  },
  {
    id: "advanced",
    label: "Avance",
    description: "Je maitrise les techniques",
    icon: "👨‍🍳",
  },
  {
    id: "expert",
    label: "Expert",
    description: "La cuisine n'a plus de secret",
    icon: "⭐",
  },
]

export function StepProfile({
  data,
  updateData,
  onNext,
  onBack,
}: StepProfileProps) {
  const incrementHousehold = () => {
    if (data.householdSize < 10) {
      updateData({ householdSize: data.householdSize + 1 })
    }
  }

  const decrementHousehold = () => {
    if (data.householdSize > 1) {
      updateData({ householdSize: data.householdSize - 1 })
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          Finalisez votre profil
        </h1>
        <p className="text-muted-foreground">
          Quelques informations pour personnaliser au maximum vos recettes.
        </p>
      </div>

      {/* Cooking Level */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Votre niveau en cuisine
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {cookingLevels.map((level) => {
            const isSelected = data.cookingLevel === level.id
            return (
              <button
                key={level.id}
                onClick={() => updateData({ cookingLevel: level.id })}
                className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all hover:border-primary/50 ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background"
                }`}
              >
                <span className="text-2xl">{level.icon}</span>
                <div>
                  <span
                    className={`font-medium ${
                      isSelected ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {level.label}
                  </span>
                  <p className="text-sm text-muted-foreground">
                    {level.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Household Size */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Nombre de personnes au foyer
        </h2>
        <div className="flex items-center justify-center gap-6 rounded-xl border border-border bg-background p-6">
          <Button
            variant="outline"
            size="icon"
            onClick={decrementHousehold}
            disabled={data.householdSize <= 1}
            className="h-12 w-12 rounded-full bg-transparent"
          >
            <Minus className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <span className="text-5xl font-bold text-primary">
              {data.householdSize}
            </span>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.householdSize === 1 ? "personne" : "personnes"}
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={incrementHousehold}
            disabled={data.householdSize >= 10}
            className="h-12 w-12 rounded-full bg-transparent"
          >
            <Plus className="h-5 w-5" />
          </Button>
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
          Terminer
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
