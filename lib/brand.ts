// ─────────────────────────────────────────────────────────────────────────
//  CONFIG DE MARQUE — WHITE LABEL
//  Le SEUL fichier à éditer pour rebrander l'app à un nouveau client.
//  (+ lib/regions.ts pour la liste des secteurs, + les images dans /public,
//   + les variables d'environnement pour les intégrations : voir .env.local.example)
//
//  Palette : noir / doré / blanc. Les couleurs se règlent dans app/globals.css
//  (bloc @theme) — cherche les variables --color-brand-* et --color-gold.
// ─────────────────────────────────────────────────────────────────────────

export interface BrokerConfig {
  name: string;
  title: string;
  /** Chemin de la photo dans /public (ex. "/broker-1.jpg") */
  photo: string;
  /** Cadrage de la photo dans le rond du badge (ex. "50% 18%") */
  objectPosition: string;
  /** Téléphone affiché (ex. "514 000-0000") */
  phoneDisplay: string;
  /** Téléphone au format tel: (ex. "+15140000000") */
  phoneTel: string;
}

export interface BrandConfig {
  /** Identifiant court du déploiement — sert de "source" au CRM et de projet Clarity Scanner par défaut. */
  slug: string;

  /** Nom de l'équipe (affiché en filigrane dans le formulaire, le footer, le consentement). */
  teamName: string;

  /** Région / territoire couvert (textes marketing, rapport de repli, footer). */
  region: string;
  /** Ville centrale (utilisée dans les textes du rapport de repli). */
  city: string;

  /** Carte décorative du hero. */
  map: {
    center: [number, number]; // [lat, lng]
    zoom: number;
  };

  /** Textes du hero. */
  hero: {
    chip: string;
    title: string;
    subtitle: string;
    signature: string; // "Boosté par l'IA"
    cta: string;
    ctaHint: string;
    scrollHint: string;
  };

  /** Logos fixes en haut (équipe à gauche, bannière à droite). */
  logos: {
    team: { src: string; alt: string; width: number; height: number };
    banner: { src: string; alt: string; width: number; height: number };
  };

  /** Les deux courtiers de l'équipe — le badge flottant en tire un au hasard par visite. */
  brokers: BrokerConfig[];
}

export const BRAND: BrandConfig = {
  slug: "eval-equipe",

  teamName: "Nom de l'équipe",

  region: "ta région",
  city: "ta ville",

  map: {
    // Par défaut : Montréal. Remplace par les coordonnées de la ville du client.
    center: [45.5019, -73.5674],
    zoom: 13,
  },

  hero: {
    chip: "Estimation personnalisée",
    title: "Est-ce le bon moment pour vendre votre propriété ?",
    subtitle:
      "Réponds à une dizaine de questions et reçois une analyse honnête et confidentielle de ton timing, basée sur ta plus-value, ton équité et ta situation.",
    signature: "Boosté par l'IA",
    cta: "Commencer mon évaluation",
    ctaHint: "3 minutes — gratuit et confidentiel",
    scrollHint: "Confidentiel · Sans engagement",
  },

  logos: {
    team: {
      src: "/logo-equipe.svg",
      alt: "Nom de l'équipe",
      width: 750,
      height: 194,
    },
    banner: {
      src: "/logo-banniere.svg",
      alt: "Bannière",
      width: 1414,
      height: 903,
    },
  },

  brokers: [
    {
      name: "Prénom Nom",
      title: "Courtier immobilier",
      photo: "/broker-1.svg",
      objectPosition: "50% 18%",
      phoneDisplay: "000 000-0000",
      phoneTel: "+10000000000",
    },
    {
      name: "Prénom Nom",
      title: "Courtière immobilière",
      photo: "/broker-2.svg",
      objectPosition: "50% 16%",
      phoneDisplay: "000 000-0000",
      phoneTel: "+10000000000",
    },
  ],
};

/** "Prénom ou Prénom" — utilisé dans les textes qui nomment l'équipe. */
export function brokersInlineNames(): string {
  const firsts = BRAND.brokers.map((b) => b.name.split(/\s+/)[0]).filter(Boolean);
  if (firsts.length === 0) return "un courtier";
  if (firsts.length === 1) return firsts[0];
  return `${firsts.slice(0, -1).join(", ")} ou ${firsts[firsts.length - 1]}`;
}
