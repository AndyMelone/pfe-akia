import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Navigation",
      links: [
        { name: "Produits", href: "/products" },
        { name: "Collection", href: "/collection" },
        { name: "Galerie", href: "/gallery" },
        { name: "À propos", href: "/about" },
      ],
    },
    {
      title: "Aide & Support",
      links: [
        { name: "Guide des tailles", href: "/size-guide" },
        { name: "Livraison", href: "#" },
      ],
    },
    {
      title: "Légal",
      links: [
        {
          name: "Politique de confidentialité",
          href: "/politique-de-confidentialite",
        },
        { name: "Mentions légales", href: "/mentions-legales" },
      ],
    },
  ];

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex items-center">
                <Image
                  src="/logo/akia-logo-black.svg"
                  alt="Akia  Logo"
                  width={0}
                  height={0}
                  className="h-10 w-10 lg:h-12 lg:w-12"
                />
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Votre boutique de vêtements haut de gamme. Nous célébrons la
                beauté et la féminité à travers des créations exceptionnelles
                alliant confort, élégance et sensualité.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Abidjan, Côte d&apos;Ivoire</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+225 07 12 33 49 89</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>akia@gmail.com</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://www.facebook.com/profile.php?id=61556092613291"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-full transition-colors"
              >
                <Facebook className="h-4 w-4 text-primary" />
              </a>
              <a
                href="https://www.instagram.com/akia_lingerie/?fbclid=IwY2xjawK_xDZleHRuA2FlbQIxMABicmlkETFuT3lEelFZd1NGRGpUaHI0AR54-lF35sSt0_u9pSeSteDCK8ie7KAGTnkniixcWdCDMx4lzmHZZ7COb3QBKg_aem_0z476eBHzdyJkKI97K6rIw#"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-full transition-colors"
              >
                <Instagram className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Akia. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
