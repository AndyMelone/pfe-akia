import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LegalNotice = {
  title: "Mentions Légales",
  subtitle: "Informations légales et conditions d'utilisation",
  sections: [
    {
      heading: "1. Informations sur l'entreprise",
      content: [
        { label: "Nom de l'entreprise", value: "AKIA " },
        { label: "Forme juridique", value: "[À compléter]" },
        { label: "Capital social", value: "[À compléter]" },
        { label: "Numéro RCCM", value: "[À compléter]" },
        { label: "Siège social", value: "Abidjan, Côte d'Ivoire" },
        { label: "Téléphone", value: "+225 XX XX XX XX XX" },
        { label: "Email", value: "contact@akia.com" },
      ],
    },
    {
      heading: "2. Directeur de publication",
      paragraphs: [
        "Le directeur de la publication du site www.akia.com est [Nom du directeur], en qualité de [Fonction].",
      ],
    },
    {
      heading: "3. Hébergement",
      paragraphs: ["Ce site est hébergé par :"],
      content: [
        { label: "Nom de l'hébergeur", value: "[À compléter]" },
        { label: "Adresse", value: "[À compléter]" },
        { label: "Téléphone", value: "[À compléter]" },
      ],
    },
    {
      heading: "4. Propriété intellectuelle",
      paragraphs: [
        "L'ensemble de ce site relève de la législation ivoirienne et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.",
        "La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.",
      ],
    },
    {
      heading: "5. Responsabilité",
      paragraphs: [
        "Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour à différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions.",
        "Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email en décrivant le problème de la manière la plus précise possible.",
      ],
    },
    {
      heading: "6. Conditions générales de vente",
      paragraphs: [
        "Toute commande passée sur le site www.akia.com implique l'acceptation pleine et entière de nos conditions générales de vente.",
      ],
      list: [
        "Les prix sont exprimés en Francs CFA (XOF), Euros (EUR) ou Dollars US (USD)",
        "Les produits demeurent la propriété d'AKIA jusqu'au paiement complet",
        "La livraison s'effectue à l'adresse indiquée lors de la commande",
        "Le délai de rétractation est de 14 jours à compter de la réception",
      ],
    },
    {
      heading: "7. Protection des données personnelles",
      paragraphs: [
        "Conformément à la loi informatique et libertés, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant. Pour plus d'informations, consultez notre politique de confidentialité.",
      ],
    },
    {
      heading: "8. Droit applicable et juridiction",
      paragraphs: [
        "Les présentes conditions sont régies par le droit ivoirien. En cas de litige, et après échec de toute tentative de recherche d'une solution amiable, les tribunaux d'Abidjan seront seuls compétents pour connaître de ce litige.",
      ],
    },
    {
      heading: "9. Contact",
      paragraphs: [
        "Pour toute question concernant les mentions légales, contactez-nous :",
      ],
      content: [
        { label: "Email", value: "legal@akia.com" },
        { label: "Téléphone", value: "+225 XX XX XX XX XX" },
        { label: "Adresse", value: "Abidjan, Côte d'Ivoire" },
      ],
    },
  ],
};

export default function Page() {
  const { title, subtitle, sections } = LegalNotice;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground text-lg">{subtitle}</p>
        </div>

        <div className="space-y-8">
          {sections.map((sec, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>{sec.heading}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-foreground/80">
                {/* Paragraphs */}
                {sec.paragraphs?.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {/* Label + value lines */}
                {sec.content?.map((line, k) => (
                  <p key={k}>
                    <strong>{line.label} :</strong> {line.value}
                  </p>
                ))}
                {/* Bullet list */}
                {sec.list && (
                  <ul className="list-disc pl-6 space-y-2">
                    {sec.list.map((item, k) => (
                      <li key={k}>{item}</li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
