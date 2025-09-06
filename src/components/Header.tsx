"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { useCartStore } from "@/stores/cartStore";
import { useCategoryStore } from "@/stores/categoryStore";
import { useCollectionStore } from "@/stores/collectionStore";
import { useProductStore } from "@/stores/productsStore";
import { Menu, Moon, ShoppingBag, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { MdOutlineSecurity } from "react-icons/md";
import AuthButton from "./AuthButton";
import CartDrawer from "./CartDrawer";
import LocaleSelector from "./LocaleSelector";
import ChatbootMain from "./chatboot-main";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const pathname = usePathname();

  const { fetchCollections } = useCollectionStore();
  const { fetchProducts } = useProductStore();
  const { locale } = useLocale();
  const { fetchAllCategories } = useCategoryStore();
  const { cartItems } = useCartStore();

  useEffect(() => {
    fetchAllCategories();
  }, [fetchAllCategories]);

  useEffect(() => {
    fetchProducts({ countryCode: locale.country || "ci", reset: true });
  }, [fetchProducts, locale.country]);

  useEffect(() => {
    fetchCollections();
  }, [fetchCollections]);

  const navigation = [
    { name: "Produits", href: "/products" },
    { name: "Collection", href: "/collection" },
    { name: "Galerie", href: "/gallery" },
    { name: "À propos", href: "/about" },
  ];

  const isActivePath = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  const logoSrc =
    theme === "dark"
      ? "/logo/akia-logo-white.svg"
      : "/logo/akia-logo-black.svg";

  return (
    <TooltipProvider>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src={logoSrc}
                  alt="Akia  Logo"
                  width={0}
                  height={0}
                  className="h-10 w-10 lg:h-12 lg:w-12"
                />
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                const isActive = isActivePath(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-medium transition-colors relative group ${
                      isActive
                        ? "text-primary font-semibold"
                        : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <LocaleSelector />

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    className="hover:bg-accent"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {theme === "dark" ? "Mode clair" : "Mode sombre"}
                </TooltipContent>
              </Tooltip>

              <AuthButton />

              <Tooltip>
                <TooltipTrigger asChild>
                  <CartDrawer>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative hover:bg-accent"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {cartItems.length > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center animate-scale-in">
                          {cartItems.length}
                        </span>
                      )}
                    </Button>
                  </CartDrawer>
                </TooltipTrigger>
                <TooltipContent>Mon panier ({cartItems.length})</TooltipContent>
              </Tooltip>
              <Sheet>
                <SheetTrigger>
                  <HiOutlineChatBubbleLeftRight size={20} />
                </SheetTrigger>

                <SheetContent className="w-full sm:w-2/3 lg:w-1/2 xl:w-1/3">
                  <SheetHeader>
                    <SheetTitle className="flex items-center space-x-2">
                      <span>Demandez n'importe quoi</span>
                      <MdOutlineSecurity />
                    </SheetTitle>
                  </SheetHeader>
                  <ChatbootMain />
                </SheetContent>
              </Sheet>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-accent"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t animate-slide-up">
              <nav className="flex flex-col space-y-4">
                {navigation.map((item) => {
                  const isActive = isActivePath(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`text-sm font-medium transition-colors px-2 py-1 rounded-md ${
                        isActive
                          ? "text-primary font-semibold bg-primary/10"
                          : "text-foreground/80 hover:text-foreground hover:bg-accent"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>
    </TooltipProvider>
  );
};

export default Header;
