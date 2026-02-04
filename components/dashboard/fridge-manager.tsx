"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Plus,
  Search,
  X,
  Calendar,
  AlertCircle,
  Carrot,
  Beef,
  Milk,
  Package,
  Apple,
  Fish,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type Ingredient = {
  id: string
  name: string
  category: string
  quantity: string
  expiryDate?: string
  addedDate: string
}

const categories = [
  { id: "vegetables", label: "Legumes", icon: Carrot, color: "bg-emerald-500" },
  { id: "meat", label: "Viandes", icon: Beef, color: "bg-red-500" },
  { id: "dairy", label: "Produits laitiers", icon: Milk, color: "bg-blue-400" },
  { id: "grocery", label: "Epicerie", icon: Package, color: "bg-amber-500" },
  { id: "fruits", label: "Fruits", icon: Apple, color: "bg-pink-500" },
  { id: "seafood", label: "Poissons", icon: Fish, color: "bg-cyan-500" },
]

const suggestedIngredients = [
  "Tomates", "Oignons", "Ail", "Carottes", "Pommes de terre", "Courgettes",
  "Poivrons", "Champignons", "Salade", "Concombre", "Poulet", "Boeuf hache",
  "Saumon", "Oeufs", "Lait", "Fromage rape", "Creme fraiche", "Beurre",
  "Pates", "Riz", "Pain", "Farine", "Huile d'olive", "Citron",
]

const initialIngredients: Ingredient[] = [
  { id: "1", name: "Tomates", category: "vegetables", quantity: "500g", expiryDate: "2026-02-07", addedDate: "2026-02-01" },
  { id: "2", name: "Poulet", category: "meat", quantity: "400g", expiryDate: "2026-02-06", addedDate: "2026-02-01" },
  { id: "3", name: "Oeufs", category: "dairy", quantity: "6", expiryDate: "2026-02-15", addedDate: "2026-02-01" },
  { id: "4", name: "Pates", category: "grocery", quantity: "500g", addedDate: "2026-02-01" },
  { id: "5", name: "Oignons", category: "vegetables", quantity: "3", addedDate: "2026-02-01" },
  { id: "6", name: "Ail", category: "vegetables", quantity: "1 tete", addedDate: "2026-02-01" },
  { id: "7", name: "Creme fraiche", category: "dairy", quantity: "20cl", expiryDate: "2026-02-10", addedDate: "2026-02-01" },
  { id: "8", name: "Parmesan", category: "dairy", quantity: "100g", expiryDate: "2026-03-01", addedDate: "2026-02-01" },
]

export function FridgeManager() {
  const [ingredients, setIngredients] = useState<Ingredient[]>(initialIngredients)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newIngredient, setNewIngredient] = useState({
    name: "",
    category: "",
    quantity: "",
    expiryDate: "",
  })
  const { toast } = useToast()

  const filteredIngredients = ingredients.filter((ing) => {
    const matchesSearch = ing.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || ing.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const filteredSuggestions = suggestedIngredients.filter(
    (s) =>
      s.toLowerCase().includes(newIngredient.name.toLowerCase()) &&
      !ingredients.some((i) => i.name.toLowerCase() === s.toLowerCase())
  )

  const addIngredient = () => {
    if (!newIngredient.name || !newIngredient.category) return

    const ingredient: Ingredient = {
      id: Date.now().toString(),
      name: newIngredient.name,
      category: newIngredient.category,
      quantity: newIngredient.quantity || "1",
      expiryDate: newIngredient.expiryDate || undefined,
      addedDate: new Date().toISOString().split("T")[0],
    }

    setIngredients([...ingredients, ingredient])
    setNewIngredient({ name: "", category: "", quantity: "", expiryDate: "" })
    setIsAddDialogOpen(false)
    toast({
      title: "Ingredient ajoute",
      description: `${ingredient.name} a ete ajoute a votre frigo.`,
    })
  }

  const removeIngredient = (id: string) => {
    const ingredient = ingredients.find((i) => i.id === id)
    setIngredients(ingredients.filter((i) => i.id !== id))
    toast({
      title: "Ingredient supprime",
      description: `${ingredient?.name} a ete retire de votre frigo.`,
    })
  }

  const isExpiringSoon = (expiryDate?: string) => {
    if (!expiryDate) return false
    const expiry = new Date(expiryDate)
    const today = new Date()
    const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return diffDays <= 3 && diffDays >= 0
  }

  const getCategoryInfo = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId) || categories[0]
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un ingredient..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Ajouter un ingredient
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Ajouter un ingredient</DialogTitle>
              <DialogDescription>
                Ajoutez un nouvel ingredient a votre frigo.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de l'ingredient</Label>
                <Input
                  id="name"
                  placeholder="Ex: Tomates"
                  value={newIngredient.name}
                  onChange={(e) =>
                    setNewIngredient({ ...newIngredient, name: e.target.value })
                  }
                />
                {newIngredient.name && filteredSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {filteredSuggestions.slice(0, 5).map((suggestion) => (
                      <Button
                        key={suggestion}
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setNewIngredient({ ...newIngredient, name: suggestion })
                        }
                        className="h-7 text-xs bg-transparent"
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categorie</Label>
                <Select
                  value={newIngredient.category}
                  onValueChange={(value) =>
                    setNewIngredient({ ...newIngredient, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selectionnez une categorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        <div className="flex items-center gap-2">
                          <cat.icon className="h-4 w-4" />
                          {cat.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantite</Label>
                  <Input
                    id="quantity"
                    placeholder="Ex: 500g"
                    value={newIngredient.quantity}
                    onChange={(e) =>
                      setNewIngredient({ ...newIngredient, quantity: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiry">Date de peremption</Label>
                  <Input
                    id="expiry"
                    type="date"
                    value={newIngredient.expiryDate}
                    onChange={(e) =>
                      setNewIngredient({ ...newIngredient, expiryDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="bg-transparent"
              >
                Annuler
              </Button>
              <Button
                onClick={addIngredient}
                disabled={!newIngredient.name || !newIngredient.category}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Ajouter
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === null ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory(null)}
          className={selectedCategory === null ? "bg-primary text-primary-foreground" : "bg-transparent"}
        >
          Tous
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={selectedCategory === cat.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(cat.id)}
            className={`gap-2 ${selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-transparent"}`}
          >
            <cat.icon className="h-4 w-4" />
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Ingredients Grid */}
      {filteredIngredients.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredIngredients.map((ingredient) => {
            const category = getCategoryInfo(ingredient.category)
            const expiringSoon = isExpiringSoon(ingredient.expiryDate)

            return (
              <Card
                key={ingredient.id}
                className={`group relative transition-all hover:shadow-md ${
                  expiringSoon ? "border-amber-500/50 bg-amber-500/5" : ""
                }`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg p-2 ${category.color}/10`}>
                        <category.icon className={`h-5 w-5 ${category.color.replace("bg-", "text-")}`} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{ingredient.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {category.label}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeIngredient(ingredient.id)}
                      className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Quantite</span>
                      <span className="font-medium text-foreground">
                        {ingredient.quantity}
                      </span>
                    </div>
                    {ingredient.expiryDate && (
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          Expire le
                        </span>
                        <span
                          className={`flex items-center gap-1 font-medium ${
                            expiringSoon ? "text-amber-500" : "text-foreground"
                          }`}
                        >
                          {expiringSoon && <AlertCircle className="h-3 w-3" />}
                          {new Date(ingredient.expiryDate).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="mb-4 rounded-full bg-muted p-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Aucun ingredient trouve
            </h3>
            <p className="mb-4 text-center text-sm text-muted-foreground">
              {searchQuery
                ? "Aucun ingredient ne correspond a votre recherche."
                : "Commencez par ajouter des ingredients a votre frigo."}
            </p>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="gap-2 bg-primary text-primary-foreground"
            >
              <Plus className="h-4 w-4" />
              Ajouter un ingredient
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
