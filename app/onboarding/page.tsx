"use client"

import { useState } from "react"
import { OnboardingLayout } from "@/components/onboarding/onboarding-layout"
import { StepPreferences } from "@/components/onboarding/step-preferences"
import { StepRestrictions } from "@/components/onboarding/step-restrictions"
import { StepBudget } from "@/components/onboarding/step-budget"
import { StepProfile } from "@/components/onboarding/step-profile"
import { StepComplete } from "@/components/onboarding/step-complete"

export type OnboardingData = {
  cuisinePreferences: string[]
  dietaryRestrictions: string[]
  allergies: string[]
  budgetPerMeal: number
  cookingLevel: string
  householdSize: number
  mealPlanningGoal: string
}

const initialData: OnboardingData = {
  cuisinePreferences: [],
  dietaryRestrictions: [],
  allergies: [],
  budgetPerMeal: 5,
  cookingLevel: "intermediate",
  householdSize: 2,
  mealPlanningGoal: "variety",
}

const steps = [
  { id: 1, title: "Preferences", description: "Vos gouts culinaires" },
  { id: 2, title: "Restrictions", description: "Regime et allergies" },
  { id: 3, title: "Budget", description: "Votre budget repas" },
  { id: 4, title: "Profil", description: "Informations finales" },
  { id: 5, title: "Termine", description: "Pret a cuisiner" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [data, setData] = useState<OnboardingData>(initialData)

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepPreferences
            data={data}
            updateData={updateData}
            onNext={nextStep}
          />
        )
      case 2:
        return (
          <StepRestrictions
            data={data}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 3:
        return (
          <StepBudget
            data={data}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 4:
        return (
          <StepProfile
            data={data}
            updateData={updateData}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case 5:
        return <StepComplete data={data} />
      default:
        return null
    }
  }

  return (
    <OnboardingLayout currentStep={currentStep} steps={steps}>
      {renderStep()}
    </OnboardingLayout>
  )
}
