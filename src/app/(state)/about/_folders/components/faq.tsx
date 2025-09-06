import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  heading?: string;
  items?: FaqItem[];
}

const Faq = ({
  heading = "Questions fréquentes",
  items = [
    {
      question: "Comment choisir ma taille de vêtements chez Akia ?",
      answer:
        "Nous proposons un guide des tailles détaillé pour chaque modèle — bustier, culotte, soutien‑gorge. Prenez simplement vos mesures et comparez-les au guide. Pour toute hésitation, notre service client est là pour vous conseiller par chat ou e‑mail.",
    },
    {
      question: "Quels matériaux utilisez-vous ?",
      answer:
        "Nos articles sont confectionnés dans des matières haut de gamme : dentelle douce, coton bio ou microfibre respirante. Tous les tissus sont certifiés OEKO‑TEX®, garantissant l’absence de substances nocives pour la peau.",
    },
    {
      question: "Et la transparence du stock et la disponibilité ?",
      answer:
        "Chacun de nos modèles est affiché avec ses tailles disponibles. Si votre taille n’est plus en stock, vous pouvez vous inscrire à la notification de réassort. Nous réapprovisionnons régulièrement selon la demande.",
    },
    {
      question: "Vos commandes sont-elles expédiées rapidement ?",
      answer:
        "Oui ! Pour la France métropolitaine, la livraison standard arrive en 2–3 jours ouvrés. Nous proposons aussi des options express (1–2 jours). L’international est disponible en Colissimo ou DHL, avec tracking et options assurances.",
    },
    {
      question:
        "Puis-je retourner un article si la taille ne me convient pas ?",
      answer:
        "Bien sûr. Les retours sont offerts sous 30 jours après réception. L’article doit être retourné dans son état d’origine, avec les étiquettes intactes. Consultez notre page Retours pour envoyer les articles facilement.",
    },
    {
      question:
        "Proposez-vous un service client pour des conseils personnalisés ?",
      answer:
        "Absolument. Notre équipe est à votre disposition par chat, téléphone ou e‑mail pour vous aider à choisir la taille, le modèle qui vous valorise, ou pour toute autre question. Un service premium est également disponible pour les clientes VIP.",
    },
  ],
}: FaqProps) => {
  return (
    <section className="py-16 luxury-gradient dark:luxury-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="text-4xl md:text-5xl luxyna font-bold">{heading}</h2>
        </div>

        <Accordion type="single" collapsible className="max-w-4xl mx-auto">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-serif text-2xl md:text-xl text-black hover:no-underline dark:text-white">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/80 leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { Faq };
