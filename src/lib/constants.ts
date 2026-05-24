export const PHONE = "0752773153";
export const PHONE_HREF = "tel:+33752773153";
export const PHONE_DISPLAY = "07 52 77 31 53";

export const TRUST_BADGES = [
  "Note 4,9/5",
  "Assuré & certifié",
  "Rouen · Elbeuf",
  "Devis sous 24 h",
] as const;

export const STATS = [
  {
    value: "340+",
    label: "Projets réalisés",
    hint: "Rénovation, nettoyage et remise en état",
  },
  {
    value: "12+",
    label: "Années d'expérience",
    hint: "Équipes locales en Normandie",
  },
  {
    value: "97%",
    label: "Clients satisfaits",
    hint: "Suivi qualité avant livraison",
  },
  {
    value: "48 h",
    label: "Délai d'intervention",
    hint: "Urgences après sinistre",
  },
] as const;

export const INTRO_POINTS = [
  "Chantiers propres — nous respectons votre logement",
  "Communication claire — aucune surprise",
  "Finitions durables et soignées",
  "Respect des délais annoncés",
  "Équipe assurée et expérimentée",
] as const;

export const PILLARS = [
  {
    title: "Sérieux & transparence",
    description:
      "Devis détaillé, délais tenus, aucun supplément caché en cours de chantier.",
  },
  {
    title: "Intervention rapide",
    description:
      "Créneaux sous 48 h sur Rouen et Elbeuf pour les urgences après sinistre.",
  },
  {
    title: "Devis gratuit",
    description:
      "Visite sur place ou estimation à distance — réponse sous 24 h.",
  },
  {
    title: "Prestations garanties",
    description:
      "Contrôle qualité systématique avant remise des clés ou fin de bail.",
  },
] as const;

const SERVICE_IMAGE = "/pexels-pierre-blache-651604-5794705.jpg";

export const SERVICES = [
  {
    id: "nettoyage",
    title: "Nettoyage professionnel",
    short: "Nettoyage",
    description:
      "Ménage complet, fin de chantier, après sinistre, désinfection, remise en état, nettoyage fin de bail.",
    image: SERVICE_IMAGE,
  },
  {
    id: "renovation",
    title: "Rénovation intérieure",
    short: "Rénovation",
    description:
      "Peinture, enduit, revêtements, petites réparations et rafraîchissement de logements ou bureaux.",
    image: SERVICE_IMAGE,
  },
  {
    id: "debarras",
    title: "Débarras & remise en état",
    short: "Débarras",
    description:
      "Évacuation d'encombrants, tri, caves, garages et logements encombrés ou insalubres.",
    image: SERVICE_IMAGE,
  },
  {
    id: "corps-etat",
    title: "Tous corps d'état",
    short: "Corps d'état",
    description:
      "Plomberie, électricité, petite maçonnerie, sols et murs — coordination ou sous-traitance.",
    image: SERVICE_IMAGE,
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation gratuite",
    description:
      "Visite sur place à Rouen ou Elbeuf pour comprendre votre besoin et évaluer l'espace.",
  },
  {
    step: "02",
    title: "Devis détaillé",
    description:
      "Proposition transparente, poste par poste, remise sous 24 h sans frais cachés.",
  },
  {
    step: "03",
    title: "Préparation du chantier",
    description:
      "Protection des zones, démontage si nécessaire, planning validé avec vous.",
  },
  {
    step: "04",
    title: "Réalisation",
    description:
      "Travaux ou nettoyage par nos équipes, avec points d'étape réguliers.",
  },
  {
    step: "05",
    title: "Contrôle final",
    description:
      "Visite de réception ensemble avant remise des clés ou fin de bail.",
  },
] as const;

export const PROJECTS = [
  {
    title: "Appartement — Rouen centre",
    category: "Rénovation",
    image: "/pexels-kseniachernaya-5691533.jpg",
    caption: "Rénovation complète d'un T3 des années 70",
  },
  {
    title: "Local commercial — Elbeuf",
    category: "Nettoyage",
    image: "/pexels-ian-panelo-5777344.jpg",
    caption: "Nettoyage fin de chantier après travaux de façade",
  },
  {
    title: "Maison — Mont-Saint-Aignan",
    category: "Sinistre",
    image: "/remise-en-etat-apres-sinistre.jpeg",
    caption: "Remise en état après dégât des eaux",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Claire Fontenay",
    location: "Rouen",
    text: "Intervention en 24 h après dégât des eaux. Logement rendu habitable en trois jours, équipe ponctuelle et soignée.",
    avatar: "https://picsum.photos/seed/claire-f/120/120",
  },
  {
    name: "Marc Delaunay",
    location: "Elbeuf",
    text: "Devis clair, travaux de peinture et sols impeccables. Je recommande pour les particuliers exigeants.",
    avatar: "https://picsum.photos/seed/marc-d/120/120",
  },
  {
    name: "Sophie Arnaud",
    location: "Sotteville-lès-Rouen",
    text: "Débarras de cave et nettoyage fin de bail réalisés dans les délais annoncés. Très professionnel.",
    avatar: "https://picsum.photos/seed/sophie-a/120/120",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Comment se déroule votre processus ?",
    a: "Consultation gratuite, devis sous 24 h, préparation du chantier, réalisation puis contrôle final avec vous.",
  },
  {
    q: "Quel est le délai moyen d'un projet ?",
    a: "Un nettoyage fin de chantier prend 1 à 3 jours. Une rénovation partielle varie de 1 à 4 semaines selon l'ampleur.",
  },
  {
    q: "Intervenez-vous en urgence ?",
    a: "Oui, nous pouvons intervenir sous 48 h sur Rouen et Elbeuf pour les sinistres et remises en état urgentes.",
  },
  {
    q: "Le devis est-il vraiment gratuit ?",
    a: "Oui, sans engagement. Nous détaillons chaque poste pour éviter toute mauvaise surprise en cours de chantier.",
  },
  {
    q: "Quelles zones couvrez-vous ?",
    a: "Rouen, Elbeuf, Sotteville-lès-Rouen, Mont-Saint-Aignan et la métropole rouennaise.",
  },
] as const;

export const LOCATIONS = [
  {
    city: "Elbeuf",
    address: "14 rue Cousin Corblin, 76500 Elbeuf",
  },
  {
    city: "Rouen",
    address: "Rue de la Dinanderie, 76000 Rouen",
  },
] as const;

export const BUDGET_OPTIONS = [
  "0 – 500 €",
  "500 – 1 000 €",
  "1 000 – 2 500 €",
  "2 500 € et plus",
] as const;

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);
