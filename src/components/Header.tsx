import { useEffect, useState } from "react";
import { MenuIcon, PhoneIcon } from "lucide-react";
import { PHONE_HREF } from "@/lib/constants";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#about", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#process", label: "Processus" },
  { href: "#devis", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/90 py-3 backdrop-blur-xl"
          : "bg-transparent py-5",
      )}
    >
      <div className="section-container flex items-center justify-between gap-6">
        <a href="#" aria-label="Tanit Rénové — accueil">
          <Logo variant="header" showTagline={false} />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
            render={<a href={PHONE_HREF} />}
          >
            <PhoneIcon data-icon="inline-start" />
            Appeler
          </Button>
          <MagneticButton href="#devis">Devis gratuit</MagneticButton>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Ouvrir le menu"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm">
            <SheetHeader className="items-start border-b border-border pb-4">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo variant="header" showTagline={false} />
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {LINKS.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <a
                      href={link.href}
                      className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              ))}
              <Separator className="my-3" />
              <MagneticButton href="#devis" className="w-full justify-center">
                Devis gratuit
              </MagneticButton>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
