"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const STEP_DURATION_MS = 2800;

export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(() => {
      setActive((current) =>
        current >= PROCESS_STEPS.length - 1 ? 0 : current + 1,
      );
    }, STEP_DURATION_MS);

    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="section-pad border-t border-border" id="process">
      <div className="section-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Notre méthode</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            5 étapes,
            <br />
            zéro zone d&apos;ombre
          </h2>
          <p className="mt-4 text-muted-foreground">
            Chaque projet suit le même cadre — vous savez toujours où nous en
            sommes.
          </p>
          <MagneticButton href="#devis" className="mt-8">
            Demander un devis
          </MagneticButton>
        </Reveal>

        <div
          className="mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Barre de progression 01 → 05 */}
          <div className="mb-8 hidden lg:flex lg:items-center">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step} className="flex flex-1 items-center">
                <motion.div
                  animate={{
                    scale: i === active ? 1.08 : 1,
                    backgroundColor:
                      i <= active
                        ? "var(--primary)"
                        : "var(--muted)",
                    color:
                      i <= active
                        ? "var(--primary-foreground)"
                        : "var(--muted-foreground)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                  }}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold"
                >
                  {step.step}
                </motion.div>
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="relative mx-2 h-1 flex-1 overflow-hidden rounded-full bg-border">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full bg-primary"
                      initial={false}
                      animate={{
                        width:
                          i < active
                            ? "100%"
                            : i === active
                              ? "35%"
                              : "0%",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 22,
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, i) => {
              const isActive = i === active;
              const isPast = i < active;

              return (
                <motion.article
                  key={step.step}
                  layout
                  role="button"
                  tabIndex={0}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActive(i);
                  }}
                  animate={{
                    borderColor: isActive
                      ? "var(--primary)"
                      : "var(--border)",
                    backgroundColor: isActive
                      ? "color-mix(in oklch, var(--primary) 8%, var(--background))"
                      : "var(--background)",
                    y: isActive ? -4 : 0,
                    opacity: isPast || isActive ? 1 : 0.72,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                  }}
                  className={cn(
                    "flex h-full cursor-pointer flex-col rounded-2xl border p-6 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive && "shadow-md",
                  )}
                >
                  <motion.span
                    animate={{
                      color: isActive || isPast
                        ? "var(--primary)"
                        : "var(--muted-foreground)",
                    }}
                    className="font-mono text-xs font-medium"
                  >
                    Étape {step.step}
                  </motion.span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 flex-1 text-sm leading-relaxed text-muted-foreground transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-80",
                    )}
                  >
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Étape {PROCESS_STEPS[active].step} — {PROCESS_STEPS[active].title}
            {paused ? " · pause" : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
