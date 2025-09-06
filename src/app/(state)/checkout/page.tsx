"use client";

import { workflowPaystackPayment } from "@/action/payment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { useLocale } from "@/hooks/useLocale";
import { sdk } from "@/lib/config";
import { cn } from "@/lib/utils";
import useAuthStore from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  Lock,
  Shield,
  Truck,
  User,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CheckoutFormData, checkoutSchema } from "./_folders/utils/schema";

export default function CheckoutPage() {
  const router = useRouter();
  const { clearCart, cartItems } = useCartStore();
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [paystackPop, setPaystackPop] = useState<any>(null);
  const { format } = useFormattedPrice();
  const { locale } = useLocale();

  // Load PaystackPop only on the client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("paystack-inline-ts").then((module) => {
        setPaystackPop(() => module.default);
      });
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const shippingMethod =
    watch("country") === "pp_system_default"
      ? "pp_system_default"
      : "pp_paystack";
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const onSubmit = async (data: CheckoutFormData) => {
    if (!paystackPop) {
      toast.error("Paystack n'est pas encore chargé. Veuillez réessayer.");
      return;
    }

    setIsProcessing(true);

    const formattedItems = cartItems.map((item) => ({
      variant_id: item.variantId || "",
      quantity: item.quantity,
      metadata: {
        size: item.size,
        color: item.color,
      },
    }));
    data.items = formattedItems;
    data.userEmail = user?.email || "";
    data.region = locale.country;

    const response = await workflowPaystackPayment({ data });

    if (
      !response.success ||
      !response.data?.accessCode ||
      !response.data?.cartId
    ) {
      toast.error(response.error || "Échec de l'initiation du paiement.");
      setIsProcessing(false);
      return;
    }

    // Client-side payment handling
    const paystack = new paystackPop();
    paystack.resumeTransaction({
      accessCode: response.data.accessCode,
      onSuccess: async () => {
        try {
          const updatedCart = await sdk.store.cart.complete(
            response.data!.cartId || ""
          );

          if (updatedCart.type === "order") {
            toast.success(
              "Commande créée avec succès, vous serez contacté sous peu."
            );
            setIsProcessing(false);
            setOrderComplete(true);
            clearCart();
          } else {
            toast.error(
              "Le panier n'a pas été converti en commande, veuillez réessayer."
            );
            setIsProcessing(false);
          }
        } catch (error) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Erreur lors de la finalisation du paiement."
          );
          setIsProcessing(false);
        }
      },
      onCancel: () => {
        toast.error("La transaction a été annulée par l'utilisateur.");
        setIsProcessing(false);
      },
      onError: () => {
        setIsProcessing(false);
      },
    });
  };

  // Rest of the component remains unchanged
  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-green-600" />
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Commande confirmée !
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Merci pour votre commande. Vous recevrez un email de confirmation
            dans quelques minutes.
          </p>

          <div className="space-y-4">
            <Button
              onClick={() => router.push("/profile#orders")}
              className="w-full "
            >
              Voir mes commandes
            </Button>

            <Button
              onClick={() => router.push("/")}
              variant="outline"
              className="w-full cursor-pointer"
            >
              Retour à l'accueil
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Votre panier est vide</h1>
          <Button onClick={() => router.push("/products")} className="">
            Découvrir nos produits
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="hidden lg:flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
            <h1 className="text-3xl luxyna font-bold text-center text-gray-900 dark:text-white">
              Passer votre commande
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <Lock className="h-5 w-5 text-green-600" />
            <span className="text-sm text-green-600 font-medium">
              Paiement sécurisé
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 " />
                    Informations de livraison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="fullName">
                        Nom et prénom(s) <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        placeholder="Entrer votre nom complet"
                        {...register("fullName")}
                        className={cn(errors.fullName && "border-red-500")}
                        defaultValue={
                          user ? user?.first_name + " " + user?.last_name : " "
                        }
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Numéro de téléphone a debiter{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex">
                        <div className="border rounded-l-md px-3 flex items-center bg-gray-50 dark:bg-gray-800 border-r-0">
                          <span className="text-sm">🇨🇮</span>
                          <span className="mx-1">+225</span>
                        </div>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="07 00 00 00 00"
                          defaultValue={user?.email.split("@")[0] || ""}
                          className={cn(
                            "rounded-l-none flex-1",
                            errors.phone && "border-red-500"
                          )}
                          {...register("phone")}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="country">
                        Commune / Point de retrait{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        onValueChange={(value) => setValue("country", value)}
                      >
                        <SelectTrigger
                          className={cn(errors.country && "border-red-500")}
                        >
                          <SelectValue placeholder="Choisir une option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pp_system_default">
                            Point de retrait 1
                          </SelectItem>
                          <SelectItem value="commune_1">Commune 1</SelectItem>
                          <SelectItem value="commune_2">Commune 2</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.country && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.country.message}
                        </p>
                      )}
                    </div>

                    {shippingMethod === "pp_paystack" && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="city">Quartier</Label>
                          <Input
                            id="city"
                            placeholder="Entrer le quartier"
                            {...register("city")}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="state">Secteur</Label>
                          <Input
                            id="state"
                            placeholder="Entrer le secteur"
                            {...register("state")}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">
                            Message pour le livreur
                          </Label>
                          <Textarea
                            id="message"
                            placeholder="Un mot pour le livreur"
                            {...register("message")}
                          />
                        </div>
                      </>
                    )}
                    <div className="justify-center flex">
                      <Button
                        type="submit"
                        disabled={isProcessing || !paystackPop}
                        variant="outline"
                        className={cn(
                          "py-3 bg-[#cb9555] rounded-none font-medium text-",
                          (isProcessing || !paystackPop) &&
                            "opacity-50 cursor-not-allowed"
                        )}
                      >
                        {isProcessing
                          ? "Traitement..."
                          : `Payer  (   ${total.toLocaleString("fr-FR", {
                              style: "currency",
                              currency: "XOF",
                            })})`}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Résumé de la commande</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={`${item.id}-${item.size}-${item.color}`}
                        className="flex gap-4"
                      >
                        <Image
                          src={item.image || "/images/akia/akia6.webp"}
                          alt={item.name}
                          className="w-16 h-16 object-cover "
                          width={64}
                          height={64}
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <p className="text-xs text-gray-500">
                            {item.color} • {item.size}
                          </p>
                          <p className="text-xs text-gray-500">
                            Qté: {item.quantity}
                          </p>
                        </div>
                        <div className="text-right">
                          {format({
                            amount: item.price * item.quantity,
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Sous-total</span>
                      <span>
                        {format({
                          amount: total,
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Livraison</span>
                      <span>Non inclus</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      {format({
                        amount: total,
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-gray-100 flex flex-col justify-center items-center">
                    <div className="flex items-center gap-2 text-sm text-green-600 ">
                      <Shield className="h-4 w-4" />
                      <span>Paiement 100% sécurisé</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <Truck className="h-4 w-4" />
                      <span>Livraison rapide</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
