import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, OctagonAlert, Phone } from "lucide-react";
import React, { useState } from "react";
import { z } from "zod";

const phoneSchema = z
  .string()
  .regex(/^[+()\d\s\-]+$/, {
    message: "Numéro de téléphone invalide",
  })
  .min(8, "Le numéro est trop court");

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPhoneSubmit: (phone: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onPhoneSubmit,
}) => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      phoneSchema.parse(phone.trim());
      setError("");
      onPhoneSubmit(phone.trim());
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.errors[0].message);
      } else {
        setError("Erreur inconnue");
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e as React.FormEvent);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value);
    if (error) setError("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-serif">
            Connexion
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground mb-6">
              Entrez votre numéro de téléphone whatsapp pour recevoir un code de
              vérification
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Numéro de téléphone</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                placeholder="+225 07 XX XX XX XX"
                value={phone}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={`pl-10 ${
                  error ? "border-red-500 focus-visible:ring-red-500" : ""
                }`}
              />
            </div>
            {error && (
              <Card className="mt-4  i gap-3 p-2 rounded-lg border border-red-300 bg-red-50">
                <div className="flex tems-centre justify-start gap-3 ">
                  <OctagonAlert className="h-4 w-4 text-red-600" />
                  <div className="text-sm text-red-700">{error}</div>
                </div>
              </Card>
            )}
          </div>

          <Button type="submit" className="w-full" size="lg">
            Recevoir le code
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;
