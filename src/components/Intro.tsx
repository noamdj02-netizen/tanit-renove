import { CheckIcon } from "lucide-react";
import { INTRO_POINTS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Intro() {
  return (
    <section className="section-pad border-t border-border" id="about">
      <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <SectionLabel>Notre approche</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl md:leading-tight">
            La rénovation,
            <br />
            autrement
          </h2>
          <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-muted-foreground">
            Tanit Rénové allie savoir-faire artisanal et gestion de chantier
            rigoureuse. Pas de délais flous, pas de factures surprises — du
            premier diagnostic à la remise des clés.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="flex flex-col gap-4">
            {INTRO_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-border bg-background px-4 py-3"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <CheckIcon />
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
