// ============================================================
//  CONFIGURATION DE LA BOUTIQUE
// ============================================================
const CONFIG = {
  nomBoutique: "Savoir Numérique",
  devise: "EUR", // code devise PayPal (EUR, USD, CAD...)
  symbole: "€",
  // Remplacez par votre Client ID PayPal (developer.paypal.com > Apps & Credentials).
  // Utilisez d'abord le Client ID "Sandbox" pour tester, puis celui "Live".
  paypalClientId: "AVcmt8BrKEaw-r3I-gsF01XdPyaLixjQa3UOCMRs6_kgS6pS6rTNdTI56136GE1n4A2rvb4IrlCr_7GO",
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
    statut: "",              // ex. : « Entrepreneur individuel (micro-entreprise) »
    adresse: "",             // adresse postale (siège ou domiciliation)
    siret: "",               // numéro SIRET
    email: "",               // adresse e-mail de contact de la boutique
    telephone: "",           // facultatif
    tva: "TVA non applicable, article 293 B du CGI", // à adapter si vous facturez la TVA
    directeurPublication: "",// en général : vous-même
    mediateur: "",           // nom et site du médiateur de la consommation choisi
  },
};
