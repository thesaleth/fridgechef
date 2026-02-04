"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChefHat,
  Refrigerator,
  UtensilsCrossed,
  Heart,
  User,
  CreditCard,
  LogOut,
  X,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

type SidebarProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const navItems = [
  {
    href: "/dashboard",
    label: "Mon frigo",
    icon: Refrigerator,
    description: "Gerer vos ingredients",
  },
  {
    href: "/dashboard/recipes",
    label: "Recettes suggerees",
    icon: UtensilsCrossed,
    description: "Decouvrir des recettes",
  },
  {
    href: "/dashboard/favorites",
    label: "Favoris",
    icon: Heart,
    description: "Vos recettes preferees",
  },
  {
    href: "/dashboard/profile",
    label: "Profil",
    icon: User,
    description: "Vos preferences",
  },
  {
    href: "/dashboard/subscription",
    label: "Abonnement",
    icon: CreditCard,
    description: "Gerer votre plan",
  },
]

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <ChefHat className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">
            FridgeChef
          </span>
        </Link>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5",
                  isActive ? "text-primary" : "text-sidebar-foreground/60"
                )}
              />
              <div>
                <p>{item.label}</p>
                <p className="text-xs text-sidebar-foreground/50">
                  {item.description}
                </p>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          <Settings className="h-5 w-5 text-sidebar-foreground/60" />
          <span>Parametres</span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          <LogOut className="h-5 w-5 text-sidebar-foreground/60" />
          <span>Deconnexion</span>
        </Link>
      </div>
    </div>
  )
}

export function DashboardSidebar({ open, onOpenChange }: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 border-r border-sidebar-border bg-sidebar-background lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="left" className="w-64 bg-sidebar-background p-0">
          <SidebarContent onClose={() => onOpenChange(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
