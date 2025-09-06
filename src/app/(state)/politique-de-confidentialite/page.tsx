import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ConfidentialityPolicy = {
  title: "Politique de Confidentialité",
  lastUpdated: new Date().toLocaleDateString("fr-FR"),
  sections: [
    {
      heading: "1. Collecte des informations",
      content: [
        "Chez AKIA, nous collectons les informations suivantes :",
        [
          "Informations personnelles (nom, prénom, adresse e‑mail)",
          "Informations de livraison et de facturation",
          "Historique des commandes et préférences",
          "Données de navigation (cookies, adresse IP)",
        ],
      ],
    },
    {
      heading: "2. Utilisation des données",
      content: [
        "Vos données personnelles sont utilisées pour :",
        [
          "Traiter et expédier vos commandes",
          "Vous contacter concernant votre commande",
          "Personnaliser votre expérience d'achat",
          "Vous envoyer des offres promotionnelles (avec votre accord)",
          "Améliorer nos services et notre site web",
        ],
      ],
    },
    {
      heading: "3. Protection des données",
      content: [
        "Nous mettons en place des mesures de sécurité appropriées pour protéger vos informations personnelles contre l'accès non autorisé, la modification, la divulgation ou la destruction.",
        "Vos données de paiement sont cryptées et sécurisées par nos partenaires de paiement certifiés PCI DSS.",
      ],
    },
    {
      heading: "4. Partage des données",
      content: [
        "Nous ne vendons, n'échangeons ni ne louons vos informations personnelles à des tiers. Nous pouvons partager vos données uniquement avec :",
        [
          "Nos partenaires de livraison pour expédier vos commandes",
          "Nos prestataires de services de paiement",
          "Les autorités légales si requis par la loi",
        ],
      ],
    },
    {
      heading: "5. Vos droits",
      content: [
        "Conformément au RGPD, vous disposez des droits suivants :",
        [
          "Droit d'accès à vos données personnelles",
          "Droit de rectification de vos informations",
          "Droit à l'effacement de vos données",
          "Droit de portabilité de vos données",
          "Droit d'opposition au traitement",
        ],
        "Pour exercer ces droits, contactez-nous à : privacy@akia.com",
      ],
    },
    {
      heading: "6. Cookies",
      content: [
        "Notre site utilise des cookies pour améliorer votre expérience de navigation. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut affecter certaines fonctionnalités du site.",
      ],
    },
    {
      heading: "7. Contact",
      content: [
        "Pour toute question concernant cette politique de confidentialité, contactez-nous à :",
        [
          "Email : privacy@akia.com",
          "Téléphone : +225 XX XX XX XX XX",
          "Adresse : Abidjan, Côte d'Ivoire",
        ],
      ],
    },
  ],
};

export default function Page() {
  const { title, lastUpdated, sections } = ConfidentialityPolicy;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground text-lg">
            Dernière mise à jour : {lastUpdated}
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((sec, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>{sec.heading}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sec.content.map((block, j) =>
                  Array.isArray(block) ? (
                    <ul
                      className="list-disc pl-6 space-y-2 text-foreground/80"
                      key={j}
                    >
                      {block.map((item, k) => (
                        <li key={k}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-foreground/80" key={j}>
                      {block}
                    </p>
                  )
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
