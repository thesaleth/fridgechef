"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "Comment fonctionne l'IA de FridgeChef ?",
    answer:
      "Notre IA analyse vos ingredients disponibles, vos preferences alimentaires, votre budget et votre niveau de cuisine pour vous proposer des recettes personnalisees. Elle apprend de vos choix au fil du temps pour ameliorer ses suggestions.",
  },
  {
    question: "Puis-je utiliser FridgeChef avec des restrictions alimentaires ?",
    answer:
      "Absolument ! FridgeChef prend en charge toutes les restrictions alimentaires : vegetarien, vegan, sans gluten, sans lactose, allergies specifiques, regime halal/casher, et bien plus. Configurez vos restrictions dans votre profil.",
  },
  {
    question: "Comment ajouter mes ingredients ?",
    answer:
      "Vous pouvez ajouter vos ingredients manuellement via la barre de recherche avec autocompletion, ou scanner vos tickets de caisse. L'app vous permet aussi de definir des dates de peremption pour optimiser les suggestions.",
  },
  {
    question: "L'essai gratuit est-il vraiment sans engagement ?",
    answer:
      "Oui, l'essai de 7 jours est 100% gratuit et sans engagement. Aucune carte bancaire n'est requise pour commencer. Vous pouvez annuler a tout moment pendant l'essai sans frais.",
  },
  {
    question: "Puis-je partager mon compte avec ma famille ?",
    answer:
      "Avec le plan Famille, vous pouvez creer jusqu'a 6 profils distincts, chacun avec ses propres preferences et restrictions alimentaires. Ideal pour gerer les gouts de toute la famille.",
  },
  {
    question: "Les recettes sont-elles adaptees aux debutants ?",
    answer:
      "Oui ! Chaque recette indique un niveau de difficulte et vous pouvez filtrer selon votre experience. Nous avons des recettes pour tous les niveaux, du debutant absolu au chef experimente.",
  },
  {
    question: "Comment fonctionne la planification de repas ?",
    answer:
      "La fonctionnalite de planification vous permet d'organiser vos repas pour la semaine. L'IA genere automatiquement une liste de courses optimisee en fonction de ce que vous avez deja et de vos menus prevus.",
  },
  {
    question: "Puis-je annuler mon abonnement a tout moment ?",
    answer:
      "Oui, vous pouvez annuler votre abonnement a tout moment depuis votre espace personnel. L'annulation prend effet a la fin de la periode de facturation en cours.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Questions frequentes
          </h2>
          <p className="text-lg text-muted-foreground">
            Tout ce que vous devez savoir sur FridgeChef. Vous avez d'autres questions ? Contactez-nous.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto max-w-3xl"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
