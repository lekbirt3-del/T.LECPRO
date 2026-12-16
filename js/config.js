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
  vendeur: {
    nom: "T.LEC PRO",        // nom et prénom, ou nom de l'entreprise
    statut: "SAS",            // ex. : « Entrepreneur individuel (micro-entreprise) »
    adresse: "47 rue Vivienne, 75002 Paris",           // adresse postale (siège ou domiciliation)
    siret: "RCS Paris 109 492 512",           // numéro SIRET
    email: "kibir3@gmail.com",           // adresse e-mail de contact de la boutique
    telephone: "06 09 69 79 00",         // facultatif
    tva: "", // mention TVA : à compléter (n° de TVA intracommunautaire, ou « TVA non applicable, art. 293 B du CGI »)
    directeurPublication: "le représentant légal de T.LEC PRO",// en général : vous-même
    mediateur: "",           // nom et site du médiateur de la consommation choisi
  },
};
