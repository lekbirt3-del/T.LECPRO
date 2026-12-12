# Boutique d'e-books (HTML, CSS, JavaScript)

Site statique de vente d'e-books de formation, avec paiement PayPal et téléchargement d'un ZIP après l'achat. Hébergeable sur GitHub Pages.

## Pages
- `index.html` : catalogue avec filtres (Formations / Logiciels)
- `produit.html?id=...` : fiche produit
- `panier.html` : panier et boutons PayPal
- `merci.html` : remerciement et liens de téléchargement

## Personnaliser
1. **Produits** : modifiez `js/produits.js` (titre, prix, description, chemin du ZIP).
2. **Fichiers** : placez vos ZIP dans `telechargements/` avec le nom indiqué dans `fichier`.
3. **PayPal** : dans `js/config.js`, remplacez `VOTRE_CLIENT_ID_PAYPAL` par votre Client ID
   (https://developer.paypal.com > Apps & Credentials). Testez d'abord avec le Client ID *Sandbox*.
   Tant que le Client ID n'est pas renseigné, le panier affiche un bouton « Simuler un paiement réussi ».
   **Mode simple actuel** : tant que le Client ID n'est pas renseigné, le site utilise PayPal Standard avec
   l'adresse `paypalEmail` de `js/config.js` (le compte qui reçoit l'argent). Dans PayPal > Paramètres du compte >
   Paiements sur site web, activez le « Retour automatique » vers `https://lekbirt3-del.github.io/T.LECPRO/merci.html`.
4. **Nom et devise** : également dans `js/config.js`.
5. **Informations légales** : complétez le bloc `vendeur` de `js/config.js` (nom, statut, adresse, SIRET,
   e-mail de contact de la boutique, médiateur de la consommation). Tant qu'un champ est vide, la mention
   « À compléter » s'affiche en jaune sur les pages Mentions légales, CGV, Confidentialité et Contact.

## ⚠️ Limite importante : protection des téléchargements
Le site est 100 % statique : les fichiers ZIP sont publics. Quelqu'un qui devine ou partage l'adresse
`telechargements/xxx.zip` peut les récupérer sans payer. Pour une vraie protection, il faut un petit
serveur (ou une fonction serverless, ex. Netlify/Cloudflare/Vercel) qui vérifie le paiement auprès de PayPal
puis génère un lien temporaire, ou bien une plateforme de livraison (Gumroad, Payhip, Sellfy, SendOwl...).
