"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Services() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];

  return (
    <section className="section-pad" id="services">
      <div className="section-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Prestations</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Des services pensés pour vous
          </h2>
          <p className="mt-4 text-muted-foreground">
            Nettoyage, rénovation, débarras et coordination tous corps
            d&apos;état — une seule équipe de confiance.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2">
          {SERVICES.map((s, i) => (
            <Button
              key={s.id}
              type="button"
              variant={i === active ? "default" : "outline"}
              size="sm"
              className={cn(
                "rounded-full",
                i !== active && "border-border bg-transparent",
              )}
              onClick={() => setActive(i)}
            >
              {s.short}
            </Button>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-8 overflow-hidden rounded-3xl border border-border bg-background shadow-sm lg:grid-cols-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ type: "spring", stiffness: 100, damping: 22 }}
              className="flex flex-col justify-center p-8 md:p-12"
            >
              <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                {service.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <Button
                className="mt-8 w-fit rounded-full"
                render={<a href="#devis" />}
              >
                Demander un devis
              </Button>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${service.id}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative min-h-[280px] lg:min-h-full"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 size-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
