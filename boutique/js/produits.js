// ============================================================
//  CATALOGUE — modifiez ici vos produits.
//  id       : identifiant unique (utilisé dans l'URL)
//  prix      : en euros (nombre), le même que sur la plateforme
//  lienAchat : lien de la page du produit sur Payhip (ou Gumroad),
//              par exemple "https://payhip.com/b/AbCd".
//              Tant qu'il est vide, le produit s'affiche « Bientôt disponible ».
//  Les fichiers ZIP ne sont PAS sur ce site : déposez-les sur la plateforme,
//  qui ne les livre qu'après un paiement réussi.
// ============================================================
const PRODUITS = [
  {
    id: "tlecpro-devis-factures",
    titre: "T.LEC PRO – Devis et factures pour artisans",
    categorie: "Logiciel",
    prix: 7.0,
    couleur: "#1F2A44",
    icone: "🧾",
    images: [
      { src: "images/tlecpro/1-devis.jpg", legende: "Créez un devis complet en quelques minutes" },
      { src: "images/tlecpro/7-devis-imprime.jpg", legende: "Un document propre, prêt à imprimer ou à enregistrer en PDF" },
      { src: "images/tlecpro/2-facture.jpg", legende: "Transformez un devis en facture d'un clic" },
      { src: "images/tlecpro/3-bon.jpg", legende: "Bons d'intervention avec calcul des heures" },
      { src: "images/tlecpro/4-prix.jpg", legende: "Votre bibliothèque de prix réutilisable" },
      { src: "images/tlecpro/5-clients.jpg", legende: "Votre fichier clients toujours à portée de main" },
    ],
    resume: "Le logiciel Windows pour faire vos devis, factures, bons d'intervention et PV de réception, sans abonnement.",
    description:
      "T.LEC PRO est un logiciel simple pensé pour les électriciens et les artisans du bâtiment. Préparez un devis avec votre bibliothèque de prix, transformez-le en facture d'un clic, calculez automatiquement la TVA, l'acompte et le solde, puis imprimez ou enregistrez en PDF. Vos données restent sur votre ordinateur, sans abonnement ni connexion Internet.",
    contenu: [
      "Devis, factures, bons d'intervention et réceptions de travaux",
      "Calcul automatique : total HT, remise, TVA par taux, acompte, solde",
      "Bibliothèque de prix et fichier clients réutilisables",
      "Mentions légales, assurance décennale et zones de signature",
      "Installation en un double-clic, raccourci sur le Bureau",
      "Fonctionne sous Windows 10 et 11 (avec Edge ou Chrome)",
      "Paiement unique, sans abonnement",
    ],
    lienAchat: "",
  },
  {
    id: "maitriser-excel",
    titre: "Maîtriser Excel de A à Z",
    categorie: "Logiciel",
    prix: 5.0,
    couleur: "#1f7a4d",
    icone: "📊",
    portrait: true,
    images: [
      { src: "images/excel/1-couverture.jpg", legende: "Le guide complet : 12 chapitres pour passer de débutant à expert" },
      { src: "images/excel/2-classeur.jpg", legende: "Des classeurs d'exercices et leurs corrigés, prêts à l'emploi" },
      { src: "images/excel/3-tcd.jpg", legende: "Les tableaux croisés dynamiques expliqués en 5 étapes" },
      { src: "images/excel/4-formules-logiques.jpg", legende: "SI, ET, OU, SI.CONDITIONS : des exemples concrets" },
      { src: "images/excel/5-recherche.jpg", legende: "RECHERCHEX, RECHERCHEV et INDEX + EQUIV sans prise de tête" },
      { src: "images/excel/6-sommaire.jpg", legende: "Le sommaire du guide" },
    ],
    resume: "Formules, tableaux croisés dynamiques et automatisation pour gagner des heures chaque semaine.",
    description:
      "Un guide pratique en français pour enfin maîtriser Excel. Chaque chapitre explique une notion simplement, montre un exemple concret puis propose un exercice à faire dans le classeur fourni. Des formules de base aux tableaux croisés dynamiques, jusqu'à l'automatisation avec FILTRE, Power Query et les macros VBA.",
    contenu: [
      "Guide PDF de 14 pages, 12 chapitres illustrés",
      "Classeur d'exercices .xlsx (200 ventes d'exemple, un onglet par chapitre)",
      "Classeur des corrigés avec toutes les formules",
      "Macro VBA prête à importer (mise en forme automatique)",
      "Plus de 50 exemples de formules et 16 raccourcis clavier",
      "Compatible Excel 2019, 2021 et Microsoft 365",
    ],
    lienAchat: "",
  },
  {
    id: "photoshop-debutant",
    titre: "Photoshop pour débutants",
    categorie: "Logiciel",
    prix: 5.0,
    couleur: "#1c5fa8",
    icone: "🎨",
    portrait: true,
    images: [
      { src: "images/photoshop/1-couverture.jpg", legende: "Le guide complet : 12 chapitres pour bien démarrer" },
      { src: "images/photoshop/2-avant-apres.jpg", legende: "Corriger une photo terne en 2 réglages (image d'entraînement fournie)" },
      { src: "images/photoshop/3-projet-reseaux-sociaux.jpg", legende: "Projet guidé : un visuel promo pour Instagram" },
      { src: "images/photoshop/4-detourage.jpg", legende: "Sélections et détourage expliqués pas à pas" },
      { src: "images/photoshop/5-memo-raccourcis.jpg", legende: "Bonus : le mémo des raccourcis à imprimer" },
      { src: "images/photoshop/6-sommaire.jpg", legende: "Le sommaire du guide" },
    ],
    resume: "Retouche photo, calques et montages : les bases solides pour créer des visuels professionnels.",
    description:
      "Un guide clair pour apprendre Photoshop sans se perdre. Vous découvrez l'interface, les calques, la correction de la lumière et des couleurs, le nettoyage d'une photo, le détourage, les masques et le texte, puis vous réalisez un vrai visuel pour les réseaux sociaux. Trois images d'entraînement sont fournies pour pratiquer chaque chapitre.",
    contenu: [
      "Guide PDF de 14 pages, 12 chapitres illustrés",
      "3 images d'entraînement (photo à corriger, produit à détourer, photo à nettoyer)",
      "Mémo des raccourcis et outils à imprimer",
      "Projet guidé : un visuel promo pour Instagram",
      "Formats d'export pour le web, les réseaux sociaux et l'impression",
      "Pour débutants, versions récentes de Photoshop (Windows et Mac)",
    ],
    lienAchat: "",
  },
  {
    id: "marketing-digital",
    titre: "Formation Marketing digital",
    categorie: "Formation",
    prix: 5.0,
    couleur: "#b5462b",
    icone: "📣",
    portrait: true,
    images: [
      { src: "images/marketing/1-couverture.jpg", legende: "La formation complète : 12 chapitres pour trouver des clients en ligne" },
      { src: "images/marketing/2-calendrier-editorial.jpg", legende: "Bonus : le calendrier éditorial Excel prêt à remplir" },
      { src: "images/marketing/3-methode.jpg", legende: "La méthode : attirer, intéresser, convertir, fidéliser" },
      { src: "images/marketing/4-contenus.jpg", legende: "Créer des publications qui attirent" },
      { src: "images/marketing/5-plan-30-jours.jpg", legende: "Votre plan d'action sur 30 jours" },
      { src: "images/marketing/6-sommaire.jpg", legende: "Le sommaire de la formation" },
    ],
    resume: "Réseaux sociaux, publicité en ligne et e-mailing : une méthode complète pour trouver des clients.",
    description:
      "Une méthode simple et complète pour faire connaître votre activité en ligne et trouver des clients. Définir sa cible et son message, choisir ses réseaux, créer des contenus qui attirent, être visible sur Google, lancer ses premières publicités sans gaspiller, fidéliser par e-mail et mesurer ses résultats. Avec un plan d'action sur 30 jours et des modèles prêts à l'emploi.",
    contenu: [
      "Guide PDF de 14 pages, 12 chapitres",
      "Calendrier éditorial Excel : persona, planning, idées, suivi des résultats",
      "Plan d'action sur 30 jours à cocher",
      "15 modèles de publications prêts à adapter",
      "Séquence de 3 e-mails de bienvenue",
      "Pour entrepreneurs, commerçants, indépendants et associations",
    ],
    lienAchat: "",
  },
  {
    id: "wordpress-site",
    titre: "Créer son site avec WordPress",
    categorie: "Formation",
    prix: 5.0,
    couleur: "#5b3ea6",
    icone: "🌐",
    portrait: true,
    images: [
      { src: "images/wordpress/1-couverture.jpg", legende: "Le guide complet : 13 chapitres, de l'installation à la mise en ligne" },
      { src: "images/wordpress/2-exemple-de-site.jpg", legende: "Le type de site vitrine que vous apprendrez à créer (exemple fictif)" },
      { src: "images/wordpress/3-installation.jpg", legende: "Installer WordPress pas à pas, en 10 minutes" },
      { src: "images/wordpress/4-extensions.jpg", legende: "Les extensions indispensables, et seulement elles" },
      { src: "images/wordpress/5-checklist.jpg", legende: "Bonus : la checklist de mise en ligne à imprimer" },
      { src: "images/wordpress/6-sommaire.jpg", legende: "Le sommaire du guide" },
    ],
    resume: "De l'installation à la mise en ligne : construisez un site professionnel sans coder.",
    description:
      "Une formation pas à pas pour créer vous-même un site vitrine professionnel avec WordPress, sans écrire une ligne de code. Choisir son nom de domaine et son hébergement, installer WordPress, construire ses pages avec l'éditeur de blocs, sécuriser, être trouvé sur Google et respecter les obligations légales : tout est expliqué simplement, avec des exemples concrets.",
    contenu: [
      "Guide PDF de 15 pages, 13 chapitres illustrés",
      "Checklist de mise en ligne à imprimer (38 points)",
      "Modèles de textes : accueil, à propos, contact, mentions légales, SEO",
      "Planificateur Excel : plan des pages, calendrier en 3 semaines, carnet d'accès",
      "Sécurité, sauvegardes, référencement et RGPD expliqués simplement",
      "Pour débutants, aucune compétence technique requise",
    ],
    lienAchat: "",
  },
  {
    id: "bases-electricite",
    titre: "Bases de l'électricité et normes en France",
    categorie: "Formation",
    prix: 5.0,
    couleur: "#d9820b",
    icone: "⚡",
    portrait: true,
    images: [
      { src: "images/electricite/1-couverture.jpg", legende: "La formation complète : 13 chapitres, à jour de la NF C 15-100 (édition 2024)" },
      { src: "images/electricite/2-aide-memoire.jpg", legende: "Bonus : l'aide-mémoire NF C 15-100 sur une page" },
      { src: "images/electricite/3-tableau-electrique.jpg", legende: "Le tableau électrique et ses règles essentielles" },
      { src: "images/electricite/4-salle-de-bain.jpg", legende: "La salle de bain : les volumes expliqués simplement" },
      { src: "images/electricite/5-securite.jpg", legende: "La sécurité avant tout : travailler hors tension" },
      { src: "images/electricite/6-checklist.jpg", legende: "Bonus : la checklist de conformité du logement (36 points)" },
      { src: "images/electricite/7-sommaire.jpg", legende: "Le sommaire de la formation" },
    ],
    resume: "Comprendre une installation électrique, travailler en sécurité et connaître les règles de la NF C 15-100.",
    description:
      "Une formation claire pour comprendre l'électricité du bâtiment et les règles qui s'appliquent en France. Tension, courant et puissance, dangers et consignation, composants du tableau, mise à la terre, sections et calibres, prises par pièce, salle de bain, Consuel, diagnostic et habilitation : l'essentiel est expliqué simplement, à jour de la norme NF C 15-100 (édition 2024, obligatoire depuis le 1er septembre 2025). Support de formation et d'information : il ne remplace ni la norme officielle, ni une habilitation, ni l'intervention d'un électricien qualifié.",
    contenu: [
      "Guide PDF de 15 pages, 13 chapitres illustrés",
      "Aide-mémoire NF C 15-100 sur une page",
      "Checklist de conformité du logement à imprimer (36 points)",
      "Calculateur Excel : loi d'Ohm, bilan de puissance, plan des circuits",
      "Sécurité, consignation et habilitation expliquées simplement",
      "Pour débutants, apprentis, artisans et propriétaires",
    ],
    lienAchat: "",
  },
];

function trouverProduit(id) {
  return PRODUITS.find((p) => p.id === id);
}
