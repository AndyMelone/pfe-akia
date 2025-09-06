"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Cookie, X } from "lucide-react";
import { useEffect, useState } from "react";

export function CookieModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("cookie-consent");
    if (!cookieConsent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
    console.log("Cookies acceptés");
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setIsVisible(false);
    console.log("Cookies refusés");
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      {/* Modal */}
      <Card className="animate-in slide-in-from-right-4 shadow-lg border-2 rounded-xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cookie className="h-5 w-5 text-amber-600" />
              <CardTitle className="text-lg">Cookies</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            Nous utilisons des cookies pour améliorer votre expérience sur notre
            site.
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-3">
          <p className="text-sm text-muted-foreground">
            En acceptant, vous nous aidez à analyser le trafic et à
            personnaliser votre expérience. Vous pouvez modifier vos préférences
            à tout moment.
          </p>
        </CardContent>

        <CardFooter className="flex gap-2 pt-0">
          <Button
            variant="outline"
            onClick={handleReject}
            className="flex-1 bg-transparent"
          >
            Refuser
          </Button>
          <Button onClick={handleAccept} className="flex-1">
            Accepter
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
