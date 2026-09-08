import type { Region } from "./types";

// ─────────────────────────────────────────────────────────────────────────
//  SECTEURS COUVERTS PAR L'ÉQUIPE — à remplir par déploiement.
//
//  Utilisé par le champ de recherche de secteur (dernière question) :
//  - recherche insensible aux accents et à la casse
//  - si le secteur tapé n'y figure pas, l'utilisateur peut toujours saisir
//    du texte libre (« Utiliser "…" ») — donc la liste n'a pas besoin d'être
//    exhaustive, mais couvrir toutes les municipalités du territoire améliore
//    l'expérience.
//  Aucune coordonnée (lat/lng) n'est requise : seul `name` est affiché.
//
//  Ci-dessous : exemple générique. Remplace par les vraies municipalités.
// ─────────────────────────────────────────────────────────────────────────
export const REGIONS: Region[] = [
  { id: "secteur-1", name: "Secteur 1" },
  { id: "secteur-2", name: "Secteur 2" },
  { id: "secteur-3", name: "Secteur 3" },
  { id: "secteur-4", name: "Secteur 4" },
  { id: "secteur-5", name: "Secteur 5" },
];
