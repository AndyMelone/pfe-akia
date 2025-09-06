"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocale } from "@/hooks/useLocale";
import { useAppStore } from "@/stores/appStore";
import { useRegionStore } from "@/stores/regionStore";
import { ChevronDown, Globe } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

const LocaleSelector = () => {
  const { locale, setLocale } = useLocale();
  const { regions, fetchRegions } = useRegionStore();

  const { setIsUpdating } = useAppStore();

  useEffect(() => {
    fetchRegions();
  }, [fetchRegions]);

  const countries = [
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮" },
    { code: "FR", name: "France", flag: "🇫🇷" },
    { code: "US", name: "États-Unis", flag: "🇺🇸" },
    { code: "ES", name: "Espagne", flag: "🇪🇸" },
  ];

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

  const currentCountry = countries.find((c) => c.code === locale.country);
  const currentCurrency = currencies.find((c) => c.code === locale.currency);

  const handleChangeLocale = async (updatedValues: Partial<typeof locale>) => {
    setIsUpdating(true);
    setLocale({ ...locale, ...updatedValues });

    setTimeout(() => {
      setIsUpdating(false);
    }, 1000);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2 hover:bg-accent border"
          >
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline text-xs">
              {currentCountry?.flag} {currentCurrency?.symbol}
            </span>
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-64 bg-background/95 backdrop-blur"
        >
          {/* Pays */}
          <div className="p-2">
            <div className="text-sm font-medium mb-2">Pays</div>
            {regions
              ?.flatMap((region) => region.countries || [])
              .map((country) => (
                <DropdownMenuItem
                  key={`${country.iso_2}-${country.id}`}
                  onClick={() =>
                    handleChangeLocale({ country: country.iso_2 as string })
                  }
                  className={`cursor-pointer ${
                    locale.country === country.iso_2 ? "bg-accent" : ""
                  }`}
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
                  {country.name}
                </DropdownMenuItem>
              ))}
          </div>

          <DropdownMenuSeparator />

          {/* Langue */}
          <div className="p-2">
            <div className="text-sm font-medium mb-2">Langue</div>
            {languages.map((language) => (
              <DropdownMenuItem
                key={language.code}
                onClick={() => handleChangeLocale({ language: language.code })}
                className={`cursor-pointer ${
                  locale.language === language.code ? "bg-accent" : ""
                }`}
              >
                {language.name}
              </DropdownMenuItem>
            ))}
          </div>

          <DropdownMenuSeparator />

          {/* Devise */}
          <div className="p-2">
            <div className="text-sm font-medium mb-2">Devise</div>
            {currencies.map((currency) => (
              <DropdownMenuItem
                key={currency.code}
                onClick={() => handleChangeLocale({ currency: currency.code })}
                className={`cursor-pointer ${
                  locale.currency === currency.code ? "bg-accent" : ""
                }`}
              >
                <span className="mr-2">{currency.symbol}</span>
                {currency.name}
              </DropdownMenuItem>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default LocaleSelector;
