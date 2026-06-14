/* ============================================================
   HOWNER / ARKO — source de contenu
   Règles de marque ABSOLUES respectées : aucun terme interdit
   (CCMI, LSF, acier, hors-site, modulaire, préfabriqué, tiny house,
   conteneur, catalogue, micro-maison). « notre architecte intégrée »
   sans prénom. Fondateur = Puigbo (sans accent).
   ============================================================ */

// Acompte : jamais en dur — lu depuis l'environnement (fallback 1500).
const DEPOSIT_EUR = Number(
  process.env.NEXT_PUBLIC_RESERVATION_DEPOSIT_EUR ?? 1500,
);

export const BRAND = {
  maker: "HOWNER",
  model: "ARKO",
  baseline: "Une maison. Réduite. Pas diminuée.",
  series: "Série 01",
  total: 12,
  reserved: 4, // jauge live (placeholder Phase 1, Supabase Realtime en Phase 4)
  deposit: DEPOSIT_EUR,
  area: "40 m²",
  footprint: "4 × 10 m",
} as const;

export const NAV = [
  { label: "Découvrir", href: "#decouvrir" },
  { label: "Configurer", href: "#configurer" },
  { label: "Caractéristiques", href: "#specs" },
  { label: "Votre terrain", href: "#terrain" },
] as const;

/* — Découvrir : le seul endroit à plusieurs visuels — */
export const GALLERY = [
  {
    id: "sejour",
    src: "/assets/arko/interior/kitchen.jpg",
    tag: "Séjour-cuisine",
    title: "Le cœur, ouvert sur dehors",
    text: "Cuisine îlot, plan en marbre, bandeau vitré qui cadre la forêt. Le bois clair tient tout l'espace.",
  },
  {
    id: "ilot",
    src: "/assets/arko/interior/bathroom-detail.jpg",
    tag: "Le détail",
    title: "Matières justes",
    text: "Vasque pleine masse, chêne huilé, robinetterie fine. Rien de superflu, tout se touche.",
  },
  {
    id: "chambre",
    src: "/assets/arko/interior/bedroom.jpg",
    tag: "La chambre",
    title: "Dormir dans le paysage",
    text: "Une fenêtre cadrée comme un tableau, un lit qui flotte, la lumière du matin qui entre seule.",
  },
  {
    id: "bain",
    src: "/assets/arko/interior/bathroom.jpg",
    tag: "La salle de bain",
    title: "Un sas de calme",
    text: "Miroir rond, plan suspendu, porte coulissante sombre. Compacte, jamais étriquée.",
  },
  {
    id: "angle",
    src: "/assets/arko/exterior/arko-corner.jpg",
    tag: "L'angle vitré",
    title: "La loggia en retrait",
    text: "L'angle se creuse et s'ouvre en grand. Le dedans et le dehors n'ont plus de frontière.",
  },
  {
    id: "terrasse",
    src: "/assets/arko/exterior/arko-rear.jpg",
    tag: "La terrasse",
    title: "Posée sur la pente",
    text: "Terrasse bois sur pilotis, bandeau de fenêtres, volume net. Elle s'installe sans s'imposer.",
  },
] as const;

/* — Comment ça se passe — (terrasse JAMAIS visible en transport/levage) */
export const PROCESS = [
  {
    step: "01",
    title: "À l'atelier",
    text: "Votre ARKO est assemblée et finie au sol, en intérieur. Vous suivez l'avancement.",
    note: "Tout est posé : sols, cuisine, salle de bain.",
  },
  {
    step: "02",
    title: "Sur la route",
    text: "Le volume part en une pièce, protégé, vers votre terrain. La terrasse voyage à part.",
    note: "Aucun chantier long chez vous.",
  },
  {
    step: "03",
    title: "À la grue",
    text: "Levage et pose sur fondations en quelques heures. Précis, propre, rapide.",
    note: "Le terrain reste intact autour.",
  },
  {
    step: "04",
    title: "Posée. Vivante.",
    text: "La terrasse est installée, les raccordements faits. Vous entrez. C'est chez vous.",
    note: "Livrée prête à vivre.",
  },
] as const;

/* — Caractéristiques — */
export const SPECS = [
  { k: "Surface habitable", v: "40 m²" },
  { k: "Emprise", v: "4 × 10 m" },
  { k: "Configuration", v: "T2 — séjour-cuisine, 1 chambre, salle de bain" },
  { k: "Hauteur intérieure", v: "2,55 m" },
  { k: "Toiture", v: "Plate, étanchéité multicouche" },
  { k: "Bardage", v: "Lames verticales, 4 teintes" },
  { k: "Vitrages", v: "Triple, angle vitré en retrait" },
  { k: "Isolation", v: "Renforcée, confort 4 saisons" },
  { k: "Terrasse", v: "Bois sur pilotis, intégrée" },
  { k: "Fondations", v: "Plots ou longrines selon terrain" },
  { k: "Livraison", v: "Prête à vivre, en une pose" },
  { k: "Série", v: "01 — 12 exemplaires numérotés" },
] as const;

export const INCLUDED = [
  "La maison finie : sols, murs, plafonds bois",
  "Cuisine équipée, îlot et plan de travail",
  "Salle de bain complète et WC",
  "Vitrages, baie coulissante, angle en retrait",
  "Isolation et étanchéité, confort 4 saisons",
  "Terrasse bois et sa structure",
  "Transport et levage à la grue",
  "Pré-étude de faisabilité de votre terrain",
] as const;

export const ON_YOU = [
  "Le terrain et son accès pour la grue",
  "Les fondations (plots ou longrines)",
  "Les raccordements aux réseaux en limite",
  "Les démarches d'urbanisme (on vous guide)",
  "L'aménagement extérieur autour de la maison",
] as const;

/* — Configurateur — */
export const CONFIG = {
  // Recoloration fidèle : teinte en mix-blend « color » (luminance
  // préservée) + « lift » blanc masqué pour les teintes claires.
  cladding: [
    { id: "anthracite", label: "Anthracite", hex: "#3a3f3c", tint: null, lift: 0 },
    { id: "gris", label: "Gris clair", hex: "#bcbeb9", tint: "#c7c9c4", lift: 0.46 },
    { id: "bleu", label: "Bleu pigeon", hex: "#5d7d8f", tint: "#5d7d8f", lift: 0.12 },
    { id: "vert", label: "Vert", hex: "#5a6a43", tint: "#62733f", lift: 0.07 },
  ],
  kitchen: [
    { id: "fonce", label: "Îlot façade foncée" },
    { id: "clair", label: "Îlot façade claire" },
  ],
  bar: [
    { id: "avec", label: "Îlot avec barre" },
    { id: "sans", label: "Îlot sans barre" },
  ],
  bedroom: [
    { id: "naturel", label: "Chêne naturel", filter: "none" },
    { id: "ardoise", label: "Reflet ardoise", filter: "saturate(0.7) brightness(0.97)" },
    { id: "olive", label: "Touche olive", filter: "saturate(1.15) hue-rotate(-8deg)" },
  ],
  interior: [
    { id: "bois", label: "Intérieur bois", filter: "none" },
    { id: "placo", label: "Intérieur clair", filter: "brightness(1.12) saturate(0.6)" },
  ],
} as const;
