"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Mail, MapPin, Calendar, ChefHat, Users, Euro, Edit } from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Mon profil
        </h1>
        <p className="text-muted-foreground">
          Gerez vos informations et preferences personnelles.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Info */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary" />
              <h2 className="text-xl font-semibold text-foreground">Jean Dupont</h2>
              <p className="text-sm text-muted-foreground">Membre Premium</p>
              <Badge className="mt-2 bg-primary text-primary-foreground">
                Plan Premium
              </Badge>
              <Separator className="my-6" />
              <div className="w-full space-y-4 text-left">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">jean@example.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">Paris, France</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">Membre depuis Janvier 2026</span>
                </div>
              </div>
              <Button className="mt-6 w-full gap-2 bg-primary text-primary-foreground">
                <Edit className="h-4 w-4" />
                Modifier le profil
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Preferences culinaires</CardTitle>
            <CardDescription>
              Vos gouts et restrictions alimentaires pour des recettes adaptees.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 font-medium text-foreground">
                <ChefHat className="h-4 w-4 text-primary" />
                Cuisines preferees
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Francaise", "Italienne", "Asiatique", "Mediterraneenne"].map((cuisine) => (
                  <Badge key={cuisine} variant="secondary">
                    {cuisine}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="mb-3 font-medium text-foreground">Regime alimentaire</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Aucune restriction</Badge>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="mb-3 font-medium text-foreground">Allergies</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-amber-500/50 bg-amber-500/10 text-amber-700">
                  Fruits a coque
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4 text-center">
                <ChefHat className="mx-auto mb-2 h-5 w-5 text-primary" />
                <p className="text-sm font-medium text-foreground">Intermediaire</p>
                <p className="text-xs text-muted-foreground">Niveau de cuisine</p>
              </div>
              <div className="rounded-lg border border-border p-4 text-center">
                <Users className="mx-auto mb-2 h-5 w-5 text-primary" />
                <p className="text-sm font-medium text-foreground">4 personnes</p>
                <p className="text-xs text-muted-foreground">Taille du foyer</p>
              </div>
              <div className="rounded-lg border border-border p-4 text-center">
                <Euro className="mx-auto mb-2 h-5 w-5 text-primary" />
                <p className="text-sm font-medium text-foreground">5€ / repas</p>
                <p className="text-xs text-muted-foreground">Budget moyen</p>
              </div>
            </div>

            <Button variant="outline" className="w-full bg-transparent">
              Modifier mes preferences
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
