"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Refrigerator, UtensilsCrossed, AlertTriangle, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Ingredients",
    value: "24",
    change: "+3 cette semaine",
    icon: Refrigerator,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Recettes disponibles",
    value: "47",
    change: "Basees sur votre frigo",
    icon: UtensilsCrossed,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    label: "A utiliser bientot",
    value: "5",
    change: "Expirent sous 3 jours",
    icon: AlertTriangle,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    label: "Economies estimees",
    value: "45€",
    change: "+12€ vs mois dernier",
    icon: TrendingUp,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
]

export function QuickStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.change}
                </p>
              </div>
              <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
