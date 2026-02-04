"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Check, CreditCard, Calendar, Zap, Crown } from "lucide-react"

export default function SubscriptionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          Mon abonnement
        </h1>
        <p className="text-muted-foreground">
          Gerez votre plan et vos informations de paiement.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Current Plan */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-secondary" />
                  Plan Premium
                </CardTitle>
                <CardDescription>
                  Acces illimite a toutes les fonctionnalites
                </CardDescription>
              </div>
              <Badge className="bg-primary text-primary-foreground">Actif</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border border-border bg-muted/50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Periode actuelle</span>
                <span className="text-sm font-medium text-foreground">
                  01 Fev - 01 Mars 2026
                </span>
              </div>
              <Progress value={40} className="h-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                12 jours restants sur cette periode
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                <CreditCard className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">**** **** **** 4242</p>
                  <p className="text-xs text-muted-foreground">Expire 12/27</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Prochain paiement</p>
                  <p className="text-xs text-muted-foreground">01 Mars 2026 - 9,99€</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="mb-4 font-medium text-foreground">Inclus dans votre plan</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  "Recettes illimitees",
                  "IA personnalisee avancee",
                  "Planification de repas",
                  "Liste de courses automatique",
                  "Suivi nutritionnel",
                  "Support prioritaire",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 bg-transparent">
                Changer de carte
              </Button>
              <Button variant="outline" className="flex-1 text-destructive hover:bg-destructive/10 hover:text-destructive bg-transparent">
                Annuler l'abonnement
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upgrade Card */}
        <Card className="border-secondary/50 bg-gradient-to-br from-secondary/5 to-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-secondary" />
              Passer a Famille
            </CardTitle>
            <CardDescription>
              Partagez FridgeChef avec votre famille
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <span className="text-3xl font-bold text-foreground">14,99€</span>
              <span className="text-muted-foreground">/mois</span>
            </div>

            <ul className="space-y-2">
              {[
                "Tout Premium inclus",
                "Jusqu'a 6 profils",
                "Preferences par membre",
                "Budget familial",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-secondary" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Passer a Famille
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle>Historique de facturation</CardTitle>
          <CardDescription>Vos derniers paiements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "01 Fev 2026", amount: "9,99€", status: "Paye" },
              { date: "01 Jan 2026", amount: "9,99€", status: "Paye" },
              { date: "01 Dec 2025", amount: "9,99€", status: "Paye" },
            ].map((invoice, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <CreditCard className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Abonnement Premium
                    </p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {invoice.amount}
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
