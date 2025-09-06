"use client";
import { Faq } from "@/app/(state)/about/_folders/components/faq";
import CTASection from "@/components/shared/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Award, Heart, Shield, Truck } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Passion & Élégance",
    description:
      "Chaque pièce est conçue avec amour pour célébrer la beauté féminine dans toute sa splendeur.",
  },
  {
    icon: Award,
    title: "Qualité Premium",
    description:
      "Nous sélectionnons uniquement les plus beaux tissus et les finitions les plus raffinées.",
  },
  {
    icon: Truck,
    title: "Service Excellence",
    description:
      "Livraison rapide et service client exceptionnel pour une expérience shopping parfaite.",
  },
  {
    icon: Shield,
    title: "Confiance & Discrétion",
    description:
      "Vos achats sont traités avec la plus grande confidentialité et sécurité.",
  },
];
export default function page() {
  return (
    <div className="pt-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl luxyna md:text-4xl font-serif font-bold mb-6">
              Notre Vision
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Chez Akia , nous croyons que chaque femme mérite de se sentir
              belle, confiante et désirable. Notre mission est de fournir des
              pièces de mode qui révèlent votre beauté naturelle et renforcent
              votre confiance en vous.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Inspirés par l&apos;artisanat traditionnel et les tendances
              contemporaines, nous concevons chaque collection avec une
              attention particulière aux détails, aux matières nobles et au
              confort absolu.
            </p>
          </motion.div>
        </div>

        <div className="mb-16">
          <motion.h2
            className="text-3xl md:text-4xl luxyna font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Nos Valeurs
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="h-full hover-lift">
                  <CardContent className="p-6 text-center">
                    <value.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="font-serif font-semibold text-lg mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="bg-muted/30 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl luxyna font-bold mb-6">
              L&apos;Art de la Mode
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Notre expertise puise dans l&apos;héritage séculaire de la mode,
              reconnu mondialement pour son raffinement et son savoir-faire
              exceptionnel. Chaque création est le fruit d&apos;un travail
              minutieux.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <p className="text-sm text-muted-foreground">
                  Années d&apos;expérience
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10k+</div>
                <p className="text-sm text-muted-foreground">
                  Clientes satisfaites
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">
                  Made in Cote d&apos;Ivoire
                </p>
              </div>
            </div>
          </div>
        </motion.div>
        <Faq />
        <CTASection />
      </div>
    </div>
  );
}
