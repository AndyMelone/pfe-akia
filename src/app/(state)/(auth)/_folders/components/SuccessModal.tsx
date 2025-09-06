import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, ShoppingBag, User } from "lucide-react";
import React from "react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  onProfile: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  onContinue,
  onProfile,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-serif">
            Connexion réussie
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 text-center">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Bienvenue !</h3>
            <p className="text-muted-foreground">
              Vous êtes maintenant connecté(e) à votre compte.
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={onContinue} className="w-full" size="lg">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Continuer mes achats
            </Button>

            <Button
              onClick={onProfile}
              variant="outline"
              className="w-full"
              size="lg"
            >
              <User className="mr-2 h-4 w-4" />
              Voir mon profil
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessModal;
