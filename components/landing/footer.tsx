import Link from "next/link"
import { ChefHat, Twitter, Instagram, Facebook, Youtube } from "lucide-react"

const footerLinks = {
  produit: [
    { label: "Fonctionnalites", href: "#" },
    { label: "Tarifs", href: "#tarifs" },
    { label: "Recettes", href: "#" },
    { label: "Application mobile", href: "#" },
  ],
  ressources: [
    { label: "Blog", href: "#" },
    { label: "Guide culinaire", href: "#" },
    { label: "Tutoriels", href: "#" },
    { label: "API", href: "#" },
  ],
  entreprise: [
    { label: "A propos", href: "#" },
    { label: "Carrieres", href: "#" },
    { label: "Presse", href: "#" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "CGU", href: "#" },
    { label: "Confidentialite", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "Mentions legales", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <ChefHat className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">FridgeChef</span>
            </Link>
            <p className="mb-6 max-w-sm text-sm text-muted-foreground">
              Transformez vos ingredients en recettes delicieuses grace a notre IA. 
              Economisez, reduisez le gaspillage et decouvrez de nouvelles saveurs.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Produit</h3>
            <ul className="space-y-3">
              {footerLinks.produit.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Ressources</h3>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Entreprise</h3>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FridgeChef. Tous droits reserves.
          </p>
          <p className="text-sm text-muted-foreground">
            Fait avec passion pour les gourmands
          </p>
        </div>
      </div>
    </footer>
  )
}
