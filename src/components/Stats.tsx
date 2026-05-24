import { STATS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Stats() {
  return (
    <section className="section-pad surface-muted">
      <div className="section-container">
        <Reveal className="mb-14 text-center md:mb-16">
          <SectionLabel>En chiffres</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Un historique qui inspire confiance
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07} className="text-center">
              <p className="font-display text-5xl font-bold tracking-tight text-primary md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
