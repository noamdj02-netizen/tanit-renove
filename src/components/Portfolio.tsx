import { PROJECTS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const CATEGORY_STYLES: Record<
  (typeof PROJECTS)[number]["category"],
  string
> = {
  Rénovation: "bg-primary text-primary-foreground",
  Nettoyage: "bg-foreground text-background",
  Sinistre: "bg-foreground/75 text-background",
};

export function Portfolio() {
  return (
    <section className="section-pad border-t border-border" id="realisations">
      <div className="section-container">
        <Reveal className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Réalisations</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Chaque projet
              <br />
              raconte une histoire
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Aperçu de chantiers récents en Normandie — rénovation, nettoyage et
            remise en état.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROJECTS.map((project, i) => {
            const badgeClass = CATEGORY_STYLES[project.category];

            return (
              <Reveal key={project.title} delay={i * 0.08}>
                <article className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 pt-16">
                      <span
                        className={cn(
                          "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
                          badgeClass,
                        )}
                      >
                        {project.category}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-background">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-background/75">
                        {project.caption}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
