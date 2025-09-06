import { Card, CardContent } from "@/components/ui/card";
import { Heart, RotateCcw, Shield, Truck } from "lucide-react";

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Truck,
      title: "Livraison Rapide",
      description:
        "Livraison gratuite en 24-48h pour toute commande supérieure à 50€",
    },
    {
      icon: Shield,
      title: "Qualité Premium",
      description:
        "Matières nobles et finitions exceptionnelles pour un confort optimal",
    },
    {
      icon: RotateCcw,
      title: "Retours Faciles",
      description:
        "30 jours pour changer d'avis avec retours gratuits et remboursement rapide",
    },
    {
      icon: Heart,
      title: "Service Client",
      description:
        "Une équipe dédiée pour vous accompagner et répondre à toutes vos questions",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl luxyna font-bold mb-4">
            Pourquoi Nous Choisir
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une expérience d&apos;achat exceptionnelle pour des vêtements
            d&apos;exception
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
