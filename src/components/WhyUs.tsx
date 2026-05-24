import { PILLARS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function WhyUs() {
  return (
    <section className="section-pad border-t border-border" id="pourquoi">
      <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl border border-border">
            <img
              src="/equipe-tanit.png"
              alt="Équipe Tanit Rénové sur chantier"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-xl md:-bottom-6 md:-right-6">
            <p className="font-display text-3xl font-bold text-primary">4,9</p>
            <p className="text-xs text-muted-foreground">
              Note moyenne · 180+ avis
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <SectionLabel>Pourquoi Tanit</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl md:leading-tight">
            Précision, soin et design moderne
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Nous associons savoir-faire artisanal et exécution rigoureuse pour
            des espaces durables, fonctionnels et impeccables.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-muted p-4"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
