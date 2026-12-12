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
};
