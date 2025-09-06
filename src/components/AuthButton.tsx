"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/authStore";
import { LogOut, User } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import LoginModal from "../app/(state)/(auth)/_folders/components/LoginModal";
import OTPModal from "../app/(state)/(auth)/_folders/components/OTPModal";
import SuccessModal from "../app/(state)/(auth)/_folders/components/SuccessModal";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const AuthButton = () => {
  const { user, sendOtp, logout, loginOrSignUp } = useAuthStore();
  const [customerAlreadyExists, setCustomerAlreadyExists] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const [showLogin, setShowLogin] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [tempPhone, setTempPhone] = useState("");

  const handlePhoneSubmit = async (phone: string) => {
    try {
      localStorage.setItem("phone", phone);
      const res_otp = await sendOtp(phone);

      if (!res_otp.status) {
        toast.error("Impossible d’envoyer le code OTP.");
        return;
      }

      setCustomerAlreadyExists((res_otp.data as any).alreadyExists);
      setTempPhone(phone);
      setShowLogin(false);
      setShowOTP(true);
    } catch (error) {
      console.error("Erreur lors de l'envoi du code OTP:", error);
      toast.error("Une erreur est survenue lors de l’envoi du code OTP.");
    }
  };

  const handleOTPVerify = async (otp: string) => {
    try {
      const auth = await loginOrSignUp({
        number: tempPhone,
        otp,
        customerAlreadyExists,
      });

      if (!auth.status) {
        toast.error("Le code est invalide ou expiré.");
        return;
      }

      setShowOTP(false);
      setShowSuccess(true);
      toast.success("Bienvenue ! Vous êtes connecté avec succès.");
    } catch (error) {
      console.error("Erreur lors de la vérification du code OTP:", error);
      toast.error("Erreur lors de la vérification du code.");
    }
  };

  const handleSuccess = () => {
    setShowSuccess(false);
  };

  const handleProfile = () => {
    setShowSuccess(false);
    router.push("/profile");
  };

  if (user) {
    return (
      <div className="flex items-center space-x-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/profile")}
              className={`hover:bg-accent ${
                pathname === "/profile" ? "border border-primary" : ""
              }`}
            >
              <User className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Mon compte</TooltipContent>
        </Tooltip>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" className="hover:bg-accent">
              <LogOut className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Vous êtes sur le point de vous déconnecter
              </AlertDialogTitle>
              <AlertDialogDescription>
                Voulez-vous vraiment vous d&eacute;connecter ?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  logout();
                  router.push("/");
                  toast.success("Vous êtes déconnecté avec succès.");
                }}
              >
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowLogin(true)}
        className="hover:bg-accent"
      >
        <User className="h-4 w-4" />
      </Button>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onPhoneSubmit={handlePhoneSubmit}
      />

      <OTPModal
        isOpen={showOTP}
        onClose={() => setShowOTP(false)}
        onBack={() => {
          setShowOTP(false);
          setShowLogin(true);
        }}
        onVerify={handleOTPVerify}
        phone={tempPhone}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={handleSuccess}
        onContinue={handleSuccess}
        onProfile={handleProfile}
      />
    </>
  );
};

export default AuthButton;
