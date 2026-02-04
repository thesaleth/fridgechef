"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"

export default function FavoritesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Mes favoris
        </h1>
        <p className="text-muted-foreground">
          Retrouvez toutes vos recettes preferees.
        </p>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="mb-4 rounded-full bg-muted p-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Aucun favori pour le moment
          </h3>
          <p className="max-w-sm text-center text-sm text-muted-foreground">
            Cliquez sur le coeur d'une recette pour l'ajouter a vos favoris et la retrouver facilement.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
