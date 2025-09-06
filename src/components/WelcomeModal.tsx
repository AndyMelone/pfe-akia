"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocale } from "@/hooks/useLocale";
import { useRegionStore } from "@/stores/regionStore";
import Image from "next/image";
import { useState } from "react";

const WelcomeModal = () => {
  const { locale, setLocale, isFirstVisit } = useLocale();

  const { regions } = useRegionStore();

  const [selectedCountry, setSelectedCountry] = useState(locale.country || "");
  const [selectedLanguage, setSelectedLanguage] = useState(
    locale.language || ""
  );
  const [selectedCurrency, setSelectedCurrency] = useState(
    locale.currency || ""
  );

  const languages = [
    { code: "fr", name: "Français" },
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
  ];

  const currencies = [
    { code: "XOF", symbol: "CFA", name: "Franc CFA" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "USD", symbol: "$", name: "Dollar US" },
  ];

  const canProceed = selectedCountry && selectedLanguage && selectedCurrency;

  const handleSave = () => {
    if (canProceed) {
      setLocale({
        country: selectedCountry,
        language: selectedLanguage,
        currency: selectedCurrency,
      });
    }
  };

  return (
    <Dialog open={isFirstVisit} onOpenChange={() => {}}>
      <DialogContent className="max-w-md mx-auto rounded-none glass-effect max-h-svh overflow-y-auto">
        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl dancing-script text-primary mb-2">
            Bienvenue chez Akia
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Personnalisez votre expérience de shopping
          </p>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <label className="text-sm font-medium mb-3 block">Votre pays</label>
            <div className="flex flex-wrap gap-2">
              {regions
                ?.flatMap((region) => region.countries || [])
                .map((country) => (
                  <Button
                    key={`${country.iso_2}-${country.id}`}
                    variant={
                      selectedCountry === country.iso_2 ? "default" : "outline"
                    }
                    onClick={() => {
                      setSelectedCountry(country.iso_2 as string);
                    }}
                    className="justify-start h-auto p-3 text-left flex items-center"
                  >
                    {country.iso_2 && (
                      <Image
                        src={`https://flagcdn.com/24x18/${country.iso_2.toLowerCase()}.png`}
                        alt={country.display_name || ""}
                        width={24}
                        height={18}
                        className="mr-2 rounded-sm"
                      />
                    )}
                    <span className="text-xs break-words whitespace-normal max-w-[calc(100%-40px)]">
                      {country.display_name}
                    </span>
                  </Button>
                ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">Langue</label>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((language) => (
                <Button
                  key={language.code}
                  variant={
                    selectedLanguage === language.code ? "default" : "outline"
                  }
                  onClick={() => setSelectedLanguage(language.code)}
                  className="text-xs"
                  size="sm"
                >
                  {language.name}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">Devise</label>
            <div className="grid grid-cols-3 gap-2">
              {currencies.map((currency) => (
                <Button
                  key={currency.code}
                  variant={
                    selectedCurrency === currency.code ? "default" : "outline"
                  }
                  onClick={() => setSelectedCurrency(currency.code)}
                  className="text-xs flex items-center justify-center"
                  size="sm"
                >
                  <span className="mr-1">{currency.symbol}</span>
                  {currency.code}
                </Button>
              ))}
            </div>
          </div>

          {!canProceed && (
            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                Veuillez sélectionner votre pays, langue et devise pour
                continuer
              </p>
            </div>
          )}
        </div>

        <Button
          onClick={handleSave}
          disabled={!canProceed}
          className={`w-full transition-all duration-300 ${
            canProceed
              ? "bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          {canProceed ? "Commencer mes achats" : "Sélectionnez vos préférences"}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeModal;
