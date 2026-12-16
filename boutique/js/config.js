// ============================================================
//  CONFIGURATION DE LA BOUTIQUE
// ============================================================
const CONFIG = {
  nomBoutique: "Savoir Numérique",
  devise: "EUR",
  symbole: "€",
  // Plateforme qui encaisse le paiement et livre les fichiers (Payhip conseillé, ou Gumroad).
  // Les liens d'achat de chaque produit se mettent dans js/produits.js (champ lienAchat).
  plateforme: "Payhip",
  // Informations du vendeur, affichées dans les mentions légales et les CGV.
  // Laissez "" tant que vous n'avez pas l'information : la page affichera [À compléter].
  vendeur: {
    nom: "",                  // ex. "Prénom NOM" ou nom de l'entreprise
    statut: "",               // ex. "Entrepreneur individuel (micro-entreprise)"
    adresse: "",
    siret: "",
    email: "",
    telephone: "",            // facultatif
    tva: "",                  // ex. "TVA non applicable, article 293 B du CGI"
    directeurPublication: "",
    mediateur: "",            // médiateur de la consommation (obligatoire pour vendre à des particuliers)
  },
};
