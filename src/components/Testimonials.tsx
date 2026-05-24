"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section className="section-pad surface-muted" id="avis">
      <div className="section-container">
        <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Témoignages</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Ils nous ont fait confiance
            </h2>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={prev}
              aria-label="Avis précédent"
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={next}
              aria-label="Avis suivant"
            >
              <ChevronRightIcon />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-background p-8 shadow-sm md:p-12">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ type: "spring", stiffness: 100, damping: 22 }}
                className="mx-auto max-w-3xl text-center"
              >
                <p className="text-lg leading-relaxed text-foreground md:text-xl">
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="mt-8 flex flex-col items-center gap-3">
                  <img
                    src={t.avatar}
                    alt=""
                    className="size-14 rounded-full object-cover ring-2 ring-primary/30"
                  />
                  <cite className="not-italic">
                    <span className="block font-semibold text-foreground">
                      {t.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {t.location}
                    </span>
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
