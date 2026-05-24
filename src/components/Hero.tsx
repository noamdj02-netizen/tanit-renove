"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/button";
import { TrustBar } from "@/components/TrustBar";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <video
          className="absolute left-1/2 top-1/2 h-full w-full min-h-[115%] min-w-[115%] -translate-x-1/2 -translate-y-[48%] object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Voile léger à gauche : lisibilité sans masquer la vidéo */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/75 from-0% via-background/40 via-38% to-transparent to-80%"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background/60 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[1] h-14 w-28 bg-gradient-to-tr from-background/70 to-transparent md:w-36"
        aria-hidden
      />

      <div className="section-container relative z-10 flex min-h-[100dvh] items-center justify-start pb-12 pt-28 md:pb-16 md:pt-32">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 22 }}
          className="flex w-full max-w-xl flex-col items-start md:max-w-2xl lg:max-w-[34rem]"
        >
          <h1 className="font-hero text-4xl font-black tracking-tighter text-foreground [text-shadow:0_1px_24px_rgba(255,255,255,0.85)] md:text-5xl md:leading-[1.05] lg:text-6xl">
            Rénovation &amp; nettoyage
            <br />
            <span className="text-primary">professionnel</span>
          </h1>

          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-foreground/90 [text-shadow:0_1px_16px_rgba(255,255,255,0.8)] md:text-lg">
            Entreprise de rénovation et de nettoyage professionnelle, au
            service des particuliers et des entreprises sur Rouen, Elbeuf et
            leurs alentours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#devis">
              Devis gratuit
              <ArrowUpRightIcon data-icon="inline-end" />
            </MagneticButton>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full border-border bg-background px-6 shadow-sm"
              render={<a href="#services" />}
            >
              Nos prestations
            </Button>
          </div>

          <div className="mt-8">
            <TrustBar />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
