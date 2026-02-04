"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Clock,
  Euro,
  ChefHat,
  Users,
  Flame,
  Heart,
  Share2,
  Printer,
  Check,
  X,
  Lightbulb,
  UtensilsCrossed,
} from "lucide-react"
import type { Recipe } from "@/lib/mock-recipes"

type RecipeDetailModalProps = {
  recipe: Recipe | null
  open: boolean
  onOpenChange: (open: boolean) => void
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

export function RecipeDetailModal({
  recipe,
  open,
  onOpenChange,
}: RecipeDetailModalProps) {
  if (!recipe) return null

  const availableCount = recipe.ingredients.filter((i) => i.available).length
  const missingCount = recipe.ingredients.length - availableCount

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-hidden p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {cuisineLabels[recipe.cuisine] || recipe.cuisine}
                  </Badge>
                  <DialogTitle className="text-2xl font-bold">
                    {recipe.name}
                  </DialogTitle>
                  <p className="mt-2 text-muted-foreground">
                    {recipe.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="bg-transparent">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="bg-transparent">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="bg-transparent">
                    <Printer className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </DialogHeader>

            {/* Recipe Image */}
            <div className="my-6 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="flex h-full items-center justify-center">
                <UtensilsCrossed className="h-16 w-16 text-primary/30" />
              </div>
            </div>

            {/* Stats Row */}
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <Clock className="mx-auto mb-1 h-5 w-5 text-primary" />
                <p className="text-sm font-medium">
                  {recipe.prepTime + recipe.cookTime} min
                </p>
                <p className="text-xs text-muted-foreground">Temps total</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <Euro className="mx-auto mb-1 h-5 w-5 text-primary" />
                <p className="text-sm font-medium">{recipe.costPerServing}€</p>
                <p className="text-xs text-muted-foreground">Par personne</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <ChefHat className="mx-auto mb-1 h-5 w-5 text-primary" />
                <p className="text-sm font-medium">
                  {difficultyLabels[recipe.difficulty]}
                </p>
                <p className="text-xs text-muted-foreground">Difficulte</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <Users className="mx-auto mb-1 h-5 w-5 text-primary" />
                <p className="text-sm font-medium">{recipe.servings}</p>
                <p className="text-xs text-muted-foreground">Portions</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
                <Flame className="mx-auto mb-1 h-5 w-5 text-primary" />
                <p className="text-sm font-medium">{recipe.calories}</p>
                <p className="text-xs text-muted-foreground">Calories</p>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-6 flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <Separator className="my-6" />

            {/* Ingredients */}
            <div className="mb-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                Ingredients
                <Badge variant="secondary" className="font-normal">
                  {availableCount}/{recipe.ingredients.length} disponibles
                </Badge>
              </h3>
              {missingCount > 0 && (
                <div className="mb-4 rounded-lg border border-amber-500/50 bg-amber-500/10 p-3">
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    Il vous manque {missingCount} ingredient{missingCount > 1 ? "s" : ""} pour cette recette.
                    Les ingredients manquants sont surlignés ci-dessous.
                  </p>
                </div>
              )}
              <div className="grid gap-2 sm:grid-cols-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between rounded-lg border p-3 ${
                      ingredient.available
                        ? "border-border bg-background"
                        : "border-amber-500/50 bg-amber-500/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          ingredient.available
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-amber-500/10 text-amber-500"
                        }`}
                      >
                        {ingredient.available ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <X className="h-4 w-4" />
                        )}
                      </div>
                      <span
                        className={
                          ingredient.available
                            ? "text-foreground"
                            : "text-amber-700 dark:text-amber-400"
                        }
                      >
                        {ingredient.name}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {ingredient.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Steps */}
            <div className="mb-6">
              <h3 className="mb-4 text-lg font-semibold">Etapes de preparation</h3>
              <div className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                      {index + 1}
                    </div>
                    <p className="pt-1 text-foreground">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            {recipe.tips.length > 0 && (
              <>
                <Separator className="my-6" />
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <Lightbulb className="h-5 w-5 text-secondary" />
                    Conseils du chef IA
                  </h3>
                  <div className="space-y-2">
                    {recipe.tips.map((tip, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-secondary/30 bg-secondary/10 p-3"
                      >
                        <p className="text-sm text-foreground">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Actions */}
            <div className="mt-8 flex gap-3">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Commencer a cuisiner
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Ajouter a la liste de courses
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
