"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    content:
      "FridgeChef a revolutionne ma facon de cuisiner. Je ne jette plus rien et je decouvre des recettes incroyables chaque semaine !",
    author: "Marie L.",
    role: "Maman de 3 enfants",
    rating: 5,
  },
  {
    content:
      "En tant qu'etudiant, cette app m'a permis de diviser mon budget courses par deux tout en mangeant mieux. L'IA comprend vraiment mes gouts.",
    author: "Thomas D.",
    role: "Etudiant",
    rating: 5,
  },
  {
    content:
      "L'integration avec mes restrictions alimentaires est parfaite. Vegan depuis 2 ans, je trouve enfin des recettes variees et delicieuses.",
    author: "Sophie M.",
    role: "Chef amateur",
    rating: 5,
  },
  {
    content:
      "La planification de repas pour la semaine est un game changer. Je gagne 2h par semaine en organisation et je mange beaucoup mieux.",
    author: "Pierre R.",
    role: "Entrepreneur",
    rating: 5,
  },
  {
    content:
      "Mes enfants adorent participer au choix des recettes. Le mode famille est vraiment bien pense pour gerer les preferences de chacun.",
    author: "Claire B.",
    role: "Mere au foyer",
    rating: 5,
  },
  {
    content:
      "Je cuisine depuis 30 ans et FridgeChef m'a fait decouvrir des combinaisons d'ingredients auxquelles je n'aurais jamais pense !",
    author: "Jean-Marc F.",
    role: "Retraite passione",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-muted/50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Ce que nos utilisateurs disent
          </h2>
          <p className="text-lg text-muted-foreground">
            Rejoignez plus de 15 000 cuisiniers satisfaits qui ont transforme leur quotidien.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10" />
              <div className="mb-4 flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 fill-secondary text-secondary"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mb-6 text-foreground">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary" />
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
