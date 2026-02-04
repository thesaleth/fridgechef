"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cuisineOptions, difficultyOptions } from "@/lib/mock-recipes"
import { Euro, Clock, ChefHat, Globe } from "lucide-react"

type FiltersProps = {
  filters: {
    budget: number[]
    time: number[]
    difficulty: string
    cuisine: string
  }
  onFiltersChange: (filters: FiltersProps["filters"]) => void
}

export function RecipeFilters({ filters, onFiltersChange }: FiltersProps) {
  return (
    <Card className="border-border">
      <CardContent className="p-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Budget Filter */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Euro className="h-4 w-4 text-primary" />
              Budget par personne
            </Label>
            <Slider
              value={filters.budget}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, budget: value })
              }
              min={0}
              max={15}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{filters.budget[0]}€</span>
              <span>{filters.budget[1]}€</span>
            </div>
          </div>

          {/* Time Filter */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Clock className="h-4 w-4 text-primary" />
              Temps total
            </Label>
            <Slider
              value={filters.time}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, time: value })
              }
              min={0}
              max={120}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{filters.time[0]} min</span>
              <span>{filters.time[1]} min</span>
            </div>
          </div>

          {/* Difficulty Filter */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <ChefHat className="h-4 w-4 text-primary" />
              Niveau
            </Label>
            <Select
              value={filters.difficulty}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, difficulty: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {difficultyOptions.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Cuisine Filter */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Globe className="h-4 w-4 text-primary" />
              Type de cuisine
            </Label>
            <Select
              value={filters.cuisine}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, cuisine: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {cuisineOptions.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
