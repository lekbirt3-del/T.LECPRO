// ============================================================
//  Fonctions communes : formats, vendeur, en-tête
// ============================================================
// Un produit est achetable quand son lien de paiement (Payhip, Gumroad…) est renseigné.
function disponible(p) {
  return !p.bientot && /^https:\/\//.test(p.lienAchat || "");
}

function prix(n) {
  return n.toFixed(2).replace(".", ",") + " " + CONFIG.symbole;
}

function echapper(t) {
  const d = document.createElement("div");
  d.textContent = t;
  return d.innerHTML;
}

function afficherToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("visible");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("visible"), 3000);
}

function couverture(p) {
  if (p.images && p.images.length) {
    return `<div class="couverture photo${p.portrait ? " portrait" : ""}" style="--c:${p.couleur}">
      <img src="${p.images[0].src}" alt="${echapper(p.images[0].legende)}" loading="lazy">
    </div>`;
  }
  return `<div class="couverture" style="--c:${p.couleur}">
    <span class="couverture-icone">${p.icone}</span>
    <span class="couverture-titre">${echapper(p.titre)}</span>
  </div>`;
}

function miniature(p) {
  return p.images && p.images.length
    ? `<span class="mini" style="--c:${p.couleur}"><img src="${p.images[0].src}" alt=""></span>`
    : `<span class="mini" style="--c:${p.couleur}">${p.icone}</span>`;
}

// Remplit les informations du vendeur ([data-v="champ"]) depuis CONFIG.vendeur.
function remplirVendeur() {
  const v = CONFIG.vendeur || {};
  const libelles = { nom: "nom ou raison sociale", statut: "statut juridique", adresse: "adresse postale",
    siret: "numéro SIRET", email: "e-mail de contact", telephone: "téléphone", tva: "mention TVA",
    directeurPublication: "directeur de la publication", mediateur: "médiateur de la consommation" };
  document.querySelectorAll("[data-v]").forEach((el) => {
    const champ = el.dataset.v;
    const val = (v[champ] || "").trim();
    if (val) {
      if (champ === "email") el.innerHTML = `<a href="mailto:${echapper(val)}">${echapper(val)}</a>`;
      else el.textContent = val;
    } else if (el.hasAttribute("data-facultatif")) {
      const bloc = el.closest("[data-bloc]");
      if (bloc) bloc.hidden = true;
    } else {
      el.innerHTML = `<mark class="a-completer">[À compléter : ${libelles[champ] || champ}]</mark>`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  remplirVendeur();
  document.querySelectorAll("[data-nom-boutique]").forEach((el) => (el.textContent = CONFIG.nomBoutique));
  document.querySelectorAll("[data-plateforme]").forEach((el) => (el.textContent = CONFIG.plateforme || "notre prestataire"));
  const annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();
});
