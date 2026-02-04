"use client"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { OnboardingData } from "@/app/onboarding/page"

type StepBudgetProps = {
  data: OnboardingData
  updateData: (updates: Partial<OnboardingData>) => void
  onNext: () => void
  onBack: () => void
}

const mealGoals = [
  {
    id: "economy",
    label: "Economique",
    description: "Maximiser les economies",
    icon: "💰",
  },
  {
    id: "variety",
    label: "Variete",
    description: "Decouvrir de nouvelles recettes",
    icon: "🌈",
  },
  {
    id: "quick",
    label: "Rapidite",
    description: "Repas rapides a preparer",
    icon: "⚡",
  },
  {
    id: "healthy",
    label: "Sante",
    description: "Recettes equilibrees",
    icon: "🥗",
  },
]

export function StepBudget({
  data,
  updateData,
  onNext,
  onBack,
}: StepBudgetProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
          Budget et objectifs
        </h1>
        <p className="text-muted-foreground">
          Definissez votre budget par repas et vos priorites culinaires.
        </p>
      </div>

      {/* Budget Slider */}
      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Budget moyen par repas
        </h2>
        <div className="rounded-xl border border-border bg-background p-6">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">1€</span>
            <div className="text-center">
              <span className="text-4xl font-bold text-primary">
                {data.budgetPerMeal}€
              </span>
              <p className="text-sm text-muted-foreground">par personne</p>
            </div>
            <span className="text-sm text-muted-foreground">15€</span>
          </div>
          <Slider
            value={[data.budgetPerMeal]}
            onValueChange={(value) =>
              updateData({ budgetPerMeal: value[0] })
            }
            min={1}
            max={15}
            step={0.5}
            className="w-full"
          />
          <div className="mt-4 flex justify-between text-xs text-muted-foreground">
            <span>Economique</span>
            <span>Standard</span>
            <span>Gastronomique</span>
          </div>
        </div>
      </div>

      {/* Meal Planning Goal */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Votre priorite
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {mealGoals.map((goal) => {
            const isSelected = data.mealPlanningGoal === goal.id
            return (
              <button
                key={goal.id}
                onClick={() => updateData({ mealPlanningGoal: goal.id })}
                className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all hover:border-primary/50 ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background"
                }`}
              >
                <span className="text-2xl">{goal.icon}</span>
                <div>
                  <span
                    className={`font-medium ${
                      isSelected ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {goal.label}
                  </span>
                  <p className="text-sm text-muted-foreground">
                    {goal.description}
                  </p>
                </div>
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
