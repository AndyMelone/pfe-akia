"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCustomerOrders } from "@/data/order";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { HttpTypes } from "@medusajs/types";
import { Download, Package } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CommandeHistorique() {
  const [orders, setOrders] = useState<HttpTypes.StoreOrder[]>([]);
  const { format } = useFormattedPrice();

  useEffect(() => {
    async function fetchOrders() {
      try {
        const fetchedOrders = await getCustomerOrders();
        console.log("Fetched orders:", fetchedOrders);
        setOrders(fetchedOrders.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    }
    fetchOrders();
  }, []);

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "secondary",
      shipped: "default",
      delivered: "default",
      canceled: "destructive",
    };
    const labels = {
      pending: "En attente",
      shipped: "Expédié",
      delivered: "Livré",
      canceled: "Annulé",
    };
    return (
      <Badge variant={variants[status as keyof typeof variants] as any}>
        {labels[status as keyof typeof labels] || status}{" "}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto py-8">
      <Card id="orders">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Mes commandes ({orders.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg text-muted-foreground">
                Aucune commande pour le moment
              </p>
              <Button asChild className="mt-4">
                <Link href="/products">Découvrir nos produits</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.toReversed().map((order) => (
                <Card key={order.id} className="border">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold">
                          Commande #{order.id.slice(-4)}-
                          {order.display_id || order.id.slice(6)}
                        </h3>{" "}
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.created_at).toLocaleDateString(
                            "fr-FR",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(order.status)}
                        <p className="text-lg font-semibold mt-1">
                          {format({ amount: order.total })}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items &&
                        order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 text-sm"
                          >
                            <Image
                              width={40}
                              height={40}
                              src={
                                item.thumbnail ||
                                "/placeholder.svg?height=40&width=40"
                              }
                              alt={item.title}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium">{item.title}</p>
                              <p className="text-muted-foreground">
                                Qté: {item.quantity} •{" "}
                                {(item.metadata as any) &&
                                  item.metadata?.size &&
                                  String(item.metadata.size)}{" "}
                                {item.metadata &&
                                  item.metadata.color &&
                                  `• ${String(item.metadata.color)}`}
                              </p>
                            </div>
                            <p className="font-medium">
                              {format({
                                amount: item.total,
                              })}
                            </p>
                          </div>
                        ))}
                    </div>
                    {order.fulfillment_status === "delivered" && (
                      <Button>
                        <Download className="h-4 w-4 mr-2" />
                        Facture PDF
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
