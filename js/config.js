// ============================================================
//  CONFIGURATION DE LA BOUTIQUE
// ============================================================
const CONFIG = {
  nomBoutique: "Savoir Numérique",
  devise: "EUR", // code devise PayPal (EUR, USD, CAD...)
  symbole: "€",
  // Remplacez par votre Client ID PayPal (developer.paypal.com > Apps & Credentials).
  // Utilisez d'abord le Client ID "Sandbox" pour tester, puis celui "Live".
  paypalClientId: "BAAYQKKhfpFcZ7q8dOHKOQCBsMS7h58bWpP2jnxdxgT2Wow8JEOXVndRbfEtdYQYQVLJ48Ak-6h8a15PqU", // Live, application « SavoirNumerique »
  // Mode de secours (PayPal Standard), utilisé seulement si le Client ID est vide ou à sa valeur par défaut.
  // Adresse e-mail du compte PayPal qui reçoit les paiements.
  paypalEmail: "", // non utilisé : le Client ID ci-dessus est prioritaire

  // ------------------------------------------------------------
  //  INFORMATIONS LÉGALES DU VENDEUR (mentions légales, CGV, contact)
  //  Complétez ces champs : tant qu'un champ est vide, la mention
  //  « À compléter » apparaît en jaune sur les pages concernées.
  //  Conseil : utilisez une adresse e-mail dédiée à la boutique
  //  (par exemple contact@...), pas votre adresse personnelle.
  // ------------------------------------------------------------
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
