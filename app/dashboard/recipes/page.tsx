"use client"

import { useState } from "react"
import { RecipeFilters } from "@/components/dashboard/recipe-filters"
import { RecipeGrid } from "@/components/dashboard/recipe-grid"
import { RecipeDetailModal } from "@/components/dashboard/recipe-detail-modal"
import type { Recipe } from "@/lib/mock-recipes"
import { mockRecipes } from "@/lib/mock-recipes"

export default function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [filters, setFilters] = useState({
    budget: [0, 15],
    time: [0, 120],
    difficulty: "all",
    cuisine: "all",
  })

  const filteredRecipes = mockRecipes.filter((recipe) => {
    const matchesBudget =
      recipe.costPerServing >= filters.budget[0] &&
      recipe.costPerServing <= filters.budget[1]
    const matchesTime =
      recipe.prepTime + recipe.cookTime >= filters.time[0] &&
      recipe.prepTime + recipe.cookTime <= filters.time[1]
    const matchesDifficulty =
      filters.difficulty === "all" || recipe.difficulty === filters.difficulty
    const matchesCuisine =
      filters.cuisine === "all" || recipe.cuisine === filters.cuisine

    return matchesBudget && matchesTime && matchesDifficulty && matchesCuisine
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Recettes suggerees
        </h1>
        <p className="text-muted-foreground">
          Des recettes personnalisees basees sur les ingredients de votre frigo.
        </p>
      </div>

      <RecipeFilters filters={filters} onFiltersChange={setFilters} />
      <RecipeGrid recipes={filteredRecipes} onSelectRecipe={setSelectedRecipe} />

      <RecipeDetailModal
        recipe={selectedRecipe}
        open={!!selectedRecipe}
        onOpenChange={(open) => !open && setSelectedRecipe(null)}
      />
    </div>
  )
}
