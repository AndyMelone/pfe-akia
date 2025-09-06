"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";

const CTASection = () => {
  const [email, setEmail] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast("🎉 Merci pour votre inscription !", {
      duration: 3000,
      position: "top-center",
      style: {
        backgroundColor: "#fff",
        color: "#000",
        borderRadius: "8px",
        padding: "12px 20px",
        fontSize: "16px",
      },
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 luxury-gradient dark:luxury-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl luxyna font-bold mb-6">
            Restez Informée de Nos Nouveautés
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Inscrivez-vous à notre newsletter et recevez en exclusivité nos
            dernières collections, offres spéciales et conseils beauté.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-8">
            <div className="relative flex-1 w-full">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                className="pl-10 bg-background/90"
              />
            </div>
            <Button
              onClick={handleSubscribe}
              size="lg"
              className="w-full sm:w-auto"
              disabled={!validateEmail(email)}
            >
              S&apos;inscrire
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-background/90 hover:bg-background"
            >
              <Link href="/gallery">Album de vêtements</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-background/90 hover:bg-background"
            >
              <Link href="/products">Voir les Offres</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
