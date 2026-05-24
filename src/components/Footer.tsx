import { LOCATIONS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/constants";
import { Logo } from "@/components/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = [
  { href: "#about", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Processus" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#devis", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted">
      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo variant="footer" />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Rénovation et nettoyage professionnel pour particuliers et
              entreprises en Normandie.
            </p>
            <MagneticButton href="#devis" className="mt-6">
              Devis gratuit
            </MagneticButton>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground/80 transition hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Contact
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-foreground/80">
              <li>
                <a href={PHONE_HREF} className="hover:text-primary">
                  {PHONE_DISPLAY}
                </a>
              </li>
              {LOCATIONS.map((loc) => (
                <li key={loc.city} className="text-muted-foreground">
                  <span className="text-foreground/90">{loc.city}</span>
                  <br />
                  {loc.address}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <p className="text-center text-xs text-muted-foreground">
          © {year} Tanit Rénové — Assuré &amp; certifié · Rouen &amp; Elbeuf
        </p>
      </div>
    </footer>
  );
}
