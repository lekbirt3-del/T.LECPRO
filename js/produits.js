// ============================================================
//  CATALOGUE — modifiez ici vos produits.
//  id       : identifiant unique (utilisé dans l'URL)
//  prix     : en euros (nombre)
//  fichier  : chemin du ZIP livré après paiement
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
    fichier: "telechargements/TLECPRO_Installation_Windows.zip",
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
    fichier: "telechargements/maitriser-excel.zip",
  },
  {
    id: "photoshop-debutant",
    bientot: true, // pas encore en vente : contenu en préparation
    titre: "Photoshop pour débutants",
    categorie: "Logiciel",
    prix: 24.0,
    couleur: "#1c5fa8",
    icone: "🎨",
    resume: "Retouche photo, calques et montages : les bases solides pour créer des visuels professionnels.",
    description:
      "Apprenez à utiliser Photoshop avec des projets concrets : retouche de portrait, affiche publicitaire et visuels pour les réseaux sociaux.",
    contenu: ["95 pages au format PDF", "Fichiers PSD des projets", "Raccourcis clavier essentiels", "Mises à jour gratuites"],
    fichier: "telechargements/photoshop-debutant.zip",
  },
  {
    id: "marketing-digital",
    bientot: true, // pas encore en vente : contenu en préparation
    titre: "Formation Marketing digital",
    categorie: "Formation",
    prix: 29.0,
    couleur: "#b5462b",
    icone: "📣",
    resume: "Réseaux sociaux, publicité en ligne et e-mailing : une méthode complète pour trouver des clients.",
    description:
      "Le support complet de la formation marketing digital : stratégie, création de contenu, publicité Facebook et Google, et suivi des résultats.",
    contenu: ["140 pages au format PDF", "Modèles de calendrier éditorial", "Checklists de campagne", "Études de cas"],
    fichier: "telechargements/marketing-digital.zip",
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
    fichier: "telechargements/wordpress-site.zip",
  },
];

function trouverProduit(id) {
  return PRODUITS.find((p) => p.id === id);
}
