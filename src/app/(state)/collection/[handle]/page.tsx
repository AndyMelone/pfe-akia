import CollectionInfoCard from "@/app/(state)/collection/_folders/components/CollectionInfoCard";
import type { Metadata } from "next";

type Props = {
  params: Promise<{
    handle: string;
  }>;
};

export const metadata: Metadata = {
  title: "Akia - Nos Collections de vêtements",
  description: "Explorez les collections exclusives d'Akia.",
  keywords: [
    "collections vêtements",
    "produits vêtements",
    "vêtements femme",
    "vêtements de luxe",
    "soutien-gorge",
    "culotte",
    "ensemble vêtements",
    "nuisette",
    "body vêtements",
    "corset",
    "porte-jarretelles",
    "Côte d'Ivoire",
    "Afrique",
  ],
};

const Page = async ({ params }: Props) => {
  const { handle } = await params;

  return (
    <div className="container mx-auto px-4 ">
      <CollectionInfoCard handle={handle} />
    </div>
  );
};

export default Page;
