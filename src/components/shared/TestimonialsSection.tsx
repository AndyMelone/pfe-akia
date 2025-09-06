import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Martin",
      rating: 5,
      comment:
        "Qualité exceptionnelle et service client parfait. Je recommande vivement !",
      image: "/user.webp",
    },
    {
      id: 2,
      name: "Élise Marie",
      rating: 5,
      comment:
        "Des pièces magnifiques qui allient confort et élégance. Un vrai plaisir à porter.",
      image: "/user.webp",
    },
    {
      id: 3,
      name: "Caroline Elvina",
      rating: 5,
      comment:
        "Livraison rapide et emballage soigné. La qualité est au rendez-vous !",
      image: "/user.webp",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl luxyna font-bold mb-4">
            Témoignages Clients
          </h2>
          <p className="text-lg text-muted-foreground">
            Ce que nos clientes pensent de nous
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                    width={48}
                    height={48}
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground italic">
                  &quot;{testimonial.comment}&quot;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
