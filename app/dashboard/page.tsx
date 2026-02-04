"use client"

import { FridgeManager } from "@/components/dashboard/fridge-manager"
import { QuickStats } from "@/components/dashboard/quick-stats"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Mon Frigo
        </h1>
        <p className="text-muted-foreground">
          Gerez vos ingredients et decouvrez des recettes adaptees.
        </p>
      </div>

      <QuickStats />
      <FridgeManager />
    </div>
  )
}
