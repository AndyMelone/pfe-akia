import z from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().min(1, "Nom complet requis"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  country: z.string().min(1, "Choisir une commune ou point retrait"),
  city: z.string().optional(),
  state: z.string().optional(),
  userEmail: z.string().email().optional(),
  message: z.string().optional(),
  items: z
    .array(
      z.object({
        variant_id: z.string(),
        quantity: z.number(),
        metadata: z
          .object({
            size: z.string().optional(),
            color: z.string().optional(),
          })
          .optional(),
      })
    )
    .optional(),
  region: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
