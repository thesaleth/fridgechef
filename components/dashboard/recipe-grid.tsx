"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Clock, Euro, ChefHat, Heart, UtensilsCrossed } from "lucide-react"
import type { Recipe } from "@/lib/mock-recipes"

type RecipeGridProps = {
  recipes: Recipe[]
  onSelectRecipe: (recipe: Recipe) => void
  isLoading?: boolean
}

const difficultyColors = {
  easy: "bg-emerald-500/10 text-emerald-600",
  medium: "bg-amber-500/10 text-amber-600",
  hard: "bg-red-500/10 text-red-600",
}

const difficultyLabels = {
  easy: "Facile",
  medium: "Moyen",
  hard: "Difficile",
}

const cuisineLabels: Record<string, string> = {
  french: "Francaise",
  italian: "Italienne",
  asian: "Asiatique",
  mexican: "Mexicaine",
  indian: "Indienne",
}

export function RecipeGrid({
  recipes,
  onSelectRecipe,
  isLoading,
}: RecipeGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <Skeleton className="aspect-[4/3]" />
            <CardContent className="p-4">
              <Skeleton className="mb-2 h-5 w-3/4" />
              <Skeleton className="mb-4 h-4 w-full" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-16" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (recipes.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="mb-4 rounded-full bg-muted p-4">
            <UtensilsCrossed className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            Aucune recette trouvee
          </h3>
          <p className="text-center text-sm text-muted-foreground">
            Essayez de modifier vos filtres ou ajoutez plus d'ingredients a votre frigo.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {recipes.map((recipe) => {
        const availableCount = recipe.ingredients.filter((i) => i.available).length
        const totalCount = recipe.ingredients.length
        const matchPercentage = Math.round((availableCount / totalCount) * 100)

        return (
          <Card
            key={recipe.id}
            className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg"
            onClick={() => onSelectRecipe(recipe)}
          >
            {/* Image */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <UtensilsCrossed className="h-12 w-12 text-primary/30" />
              </div>
              {/* Match Badge */}
              <div className="absolute left-3 top-3">
                <Badge
                  className={`${
                    matchPercentage >= 80
                      ? "bg-emerald-500"
                      : matchPercentage >= 50
                        ? "bg-amber-500"
                        : "bg-red-500"
                  } text-white`}
                >
                  {matchPercentage}% match
                </Badge>
              </div>
              {/* Favorite Button */}
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-3 top-3 h-8 w-8 rounded-full bg-background/80 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                onClick={(e) => {
                  e.stopPropagation()
                }}
              >
                <Heart className="h-4 w-4" />
              </Button>
              {/* Cuisine Badge */}
              <div className="absolute bottom-3 left-3">
                <Badge variant="secondary" className="text-xs">
                  {cuisineLabels[recipe.cuisine] || recipe.cuisine}
                </Badge>
              </div>
            </div>

            <CardContent className="p-4">
              <h3 className="mb-1 line-clamp-1 font-semibold text-foreground group-hover:text-primary">
                {recipe.name}
              </h3>
              <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
                {recipe.description}
              </p>

              {/* Stats */}
              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {recipe.prepTime + recipe.cookTime} min
                </span>
                <span className="flex items-center gap-1">
                  <Euro className="h-3.5 w-3.5" />
                  {recipe.costPerServing}€/pers
                </span>
                <span
                  className={`flex items-center gap-1 rounded-full px-2 py-0.5 ${
                    difficultyColors[recipe.difficulty]
                  }`}
                >
                  <ChefHat className="h-3.5 w-3.5" />
                  {difficultyLabels[recipe.difficulty]}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {recipe.tags.slice(0, 3).map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
