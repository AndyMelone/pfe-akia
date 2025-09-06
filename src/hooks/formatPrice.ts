"use client";

import { useLocale } from "@/hooks/useLocale";
import { useMemo } from "react";

export const useFormattedPrice = () => {
  const { locale } = useLocale();

  const format = useMemo(() => {
    return ({ amount }: { amount: number }) => {
      const currency = locale.currency as "XOF" | "EUR" | "USD";
      const rates: Record<typeof currency, number> = {
        XOF: 1,
        EUR: 0.00152449,
        USD: 0.001799,
      };

      const rawValue = amount * rates[currency];
      const formatted = new Intl.NumberFormat(
        locale.language + "-" + locale.country,
        {
          style: "currency",
          currency,
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      ).format(rawValue);

      return formatted;
    };
  }, [locale.currency, locale.language, locale.country]);

  return {
    format,
  };
};
