"use client";

import { useState } from "react";
import { SendIcon } from "lucide-react";
import {
  BUDGET_OPTIONS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_OPTIONS,
} from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

type FormState = "idle" | "loading" | "success" | "error";

const initial = {
  name: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  description: "",
  budget: "",
};

const PERKS = [
  "Consultation gratuite sur place",
  "Aucun frais caché",
  "Réponse sous 24 h",
];

export function QuoteForm() {
  const [form, setForm] = useState(initial);
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof initial, string>>
  >({});

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Indiquez votre nom complet.";
    if (!form.phone.trim()) next.phone = "Un numéro de téléphone est requis.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Adresse e-mail invalide.";
    if (!form.city.trim()) next.city = "Indiquez votre ville.";
    if (!form.service) next.service = "Choisissez une prestation.";
    if (!form.description.trim())
      next.description = "Décrivez brièvement votre besoin.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setState("loading");
    await new Promise((r) => setTimeout(r, 1200));
    try {
      setState("success");
      setForm(initial);
    } catch {
      setState("error");
    }
  };

  const update = (field: keyof typeof initial, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  return (
    <section className="section-pad border-t border-border" id="devis">
      <div className="section-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Prêt à transformer votre espace ?
          </h2>
          <p className="mt-4 max-w-[45ch] text-muted-foreground">
            Devis gratuit et sans engagement. Décrivez votre projet — nous
            revenons vers vous sous 24 h.
          </p>

          <p className="mt-6 text-sm text-muted-foreground">
            Préférez appeler ?
          </p>
          <a
            href={PHONE_HREF}
            className="mt-1 inline-block font-display text-xl font-semibold text-primary hover:underline"
          >
            {PHONE_DISPLAY}
          </a>

          <ul className="mt-8 flex flex-col gap-3">
            {PERKS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-foreground/90"
              >
                <span className="size-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="border-border shadow-sm">
            {state === "success" ? (
              <CardContent className="flex min-h-[320px] flex-col items-center justify-center py-12 text-center">
                <CardTitle className="font-display text-2xl">
                  Demande envoyée
                </CardTitle>
                <CardDescription className="mt-2 max-w-sm">
                  Nous vous contactons sous 24 h.
                </CardDescription>
                <MagneticButton
                  type="button"
                  className="mt-6"
                  onClick={() => setState("idle")}
                >
                  Nouvelle demande
                </MagneticButton>
              </CardContent>
            ) : (
              <>
                <CardHeader>
                  <CardTitle className="font-display">
                    Parlons de votre projet
                  </CardTitle>
                  <CardDescription>
                    Tous les champs marqués d&apos;un astérisque sont
                    obligatoires.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} noValidate>
                    <FieldGroup>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field data-invalid={!!errors.name}>
                          <FieldLabel htmlFor="name">
                            Nom <span className="text-primary">*</span>
                          </FieldLabel>
                          <Input
                            id="name"
                            value={form.name}
                            onChange={(e) => update("name", e.target.value)}
                            aria-invalid={!!errors.name}
                            className="w-full"
                          />
                          <FieldError>{errors.name}</FieldError>
                        </Field>
                        <Field data-invalid={!!errors.phone}>
                          <FieldLabel htmlFor="phone">
                            Téléphone <span className="text-primary">*</span>
                          </FieldLabel>
                          <Input
                            id="phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            aria-invalid={!!errors.phone}
                            className="w-full"
                          />
                          <FieldError>{errors.phone}</FieldError>
                        </Field>
                        <Field data-invalid={!!errors.email}>
                          <FieldLabel htmlFor="email">
                            Email <span className="text-primary">*</span>
                          </FieldLabel>
                          <Input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => update("email", e.target.value)}
                            aria-invalid={!!errors.email}
                            className="w-full"
                          />
                          <FieldError>{errors.email}</FieldError>
                        </Field>
                        <Field data-invalid={!!errors.city}>
                          <FieldLabel htmlFor="city">
                            Ville <span className="text-primary">*</span>
                          </FieldLabel>
                          <Input
                            id="city"
                            value={form.city}
                            onChange={(e) => update("city", e.target.value)}
                            aria-invalid={!!errors.city}
                            className="w-full"
                          />
                          <FieldError>{errors.city}</FieldError>
                        </Field>
                      </div>

                      <Field data-invalid={!!errors.service}>
                        <FieldLabel>
                          Prestation <span className="text-primary">*</span>
                        </FieldLabel>
                        <Select
                          value={form.service || null}
                          onValueChange={(v) => update("service", v ?? "")}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Sélectionnez un service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {SERVICE_OPTIONS.map((s) => (
                                <SelectItem key={s} value={s}>
                                  {s}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FieldError>{errors.service}</FieldError>
                      </Field>

                      <Field data-invalid={!!errors.description}>
                        <FieldLabel htmlFor="description">
                          Message <span className="text-primary">*</span>
                        </FieldLabel>
                        <Textarea
                          id="description"
                          rows={4}
                          value={form.description}
                          onChange={(e) =>
                            update("description", e.target.value)
                          }
                          aria-invalid={!!errors.description}
                          className="min-h-[120px] w-full resize-y"
                        />
                        <FieldError>{errors.description}</FieldError>
                      </Field>

                      <Field>
                        <FieldLabel>Budget approximatif</FieldLabel>
                        <Select
                          value={form.budget || null}
                          onValueChange={(v) => update("budget", v ?? "")}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Sélectionnez une tranche" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {BUDGET_OPTIONS.map((b) => (
                                <SelectItem key={b} value={b}>
                                  {b}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FieldDescription>Optionnel</FieldDescription>
                      </Field>

                      {state === "error" && (
                        <Alert variant="destructive">
                          <AlertDescription>
                            Envoi impossible. Réessayez ou appelez-nous.
                          </AlertDescription>
                        </Alert>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="h-11 w-full rounded-full sm:w-auto"
                        disabled={state === "loading"}
                      >
                        {state === "loading" ? (
                          <>
                            <Spinner data-icon="inline-start" />
                            Envoi…
                          </>
                        ) : (
                          <>
                            Envoyer ma demande
                            <SendIcon data-icon="inline-end" />
                          </>
                        )}
                      </Button>
                    </FieldGroup>
                  </form>
                </CardContent>
              </>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
