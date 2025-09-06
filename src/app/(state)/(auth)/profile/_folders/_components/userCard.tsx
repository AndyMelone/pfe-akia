"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useAuthStore from "@/stores/authStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Phone, User } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import * as z from "zod";

const userInfoSchema = z.object({
  first_name: z.string().min(1, "Le prénom est requis"),
  last_name: z.string().min(1, "Le nom est requis"),
});

type userFormValues = z.infer<typeof userInfoSchema>;

export default function UserCard() {
  const { user, updateUser } = useAuthStore();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<userFormValues>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
    },
  });

  const onsubmit = async (data: userFormValues) => {
    if (!user) {
      toast.error("Utilisateur non trouvé, veuillez vous reconnecter.", {
        duration: 3000,
        position: "top-center",
      });
      return;
    }

    try {
      if (
        data.first_name === user.first_name &&
        data.last_name === user.last_name
      ) {
        toast.info("Aucune modification détectée.");
        return;
      }

      await updateUser(data);
      toast.success("Informations mises à jour avec succès.");
      reset();
    } catch (err) {
      console.error("Erreur lors de la mise à jour des informations :", err);
      toast.error("Une erreur est survenue lors de la mise à jour.");
    }
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Informations personnelles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Prénom
              </label>
              <p className="text-lg">{user?.last_name || "Non renseigné"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Nom
              </label>
              <p className="text-lg">{user?.first_name || "Non renseigné"}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Téléphone
              </label>
              <p className="text-lg">
                {user?.phone || user?.email.split("@")[0] || "Non renseigné"}
              </p>
            </div>
          </div>
        </div>

        {/* Modale de modification avec Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-6">
              <Edit className="h-4 w-4 mr-2" />
              Modifier mes informations
            </Button>
          </DialogTrigger>

          <DialogContent>
            <form onSubmit={handleSubmit(onsubmit)}>
              <DialogHeader>
                <DialogTitle>Modifier mes informations</DialogTitle>
                <DialogDescription>
                  Mettez à jour vos informations personnelles ci-dessous.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6">
                <div className="mb-4">
                  <Label className="mb-2">Prénom</Label>
                  <Input type="text" {...register("last_name")} />
                  {errors.last_name && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.last_name.message}
                    </p>
                  )}
                </div>
                <div className="mb-4">
                  <Label className="mb-2">Nom</Label>
                  <Input type="text" {...register("first_name")} />
                  {errors.first_name && (
                    <p className="text-sm text-red-500 mt-1">
                      {errors.first_name.message}
                    </p>
                  )}
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button
                    variant="outline"
                    onClick={() => {
                      reset();
                    }}
                  >
                    Annuler
                  </Button>
                </DialogClose>

                <DialogClose asChild>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Enregistrement..." : "Enregistrer"}
                  </Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
