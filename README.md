# Possible Vidéographie — Site portfolio (PWA, hors-ligne, piloté par data.json)

Site vitrine statique pour **Possible Vidéographie** (vidéaste, cadreur,
photographe, monteur, réalisateur), prêt pour GitHub Pages : 100% front-end,
aucun serveur, fonctionne hors-ligne, installable comme application (PWA),
bilingue FR/EN, thèmes clair/sombre, et **entièrement modifiable depuis un
outil d'administration local sans toucher au code**.

📱 **Structure APLATIE** : contrairement à un site classique organisé en
sous-dossiers (`css/`, `js/`, `assets/...`), tous les fichiers sont ici
au même niveau, à la racine. C'est fait exprès, pour pouvoir tout envoyer
sur GitHub **depuis un téléphone**, en une seule sélection multiple de
fichiers (les téléphones ne permettent pas d'envoyer un dossier entier).

---

## 1. Structure du projet (tout est à plat, aucun sous-dossier)

```
possible-videographie/
├── index.html                ← page unique du site
├── style.css                  ← tout le design
├── app.js                     ← charge data.json et construit toute la page
├── data.json                  ← TOUT le contenu du site (textes, couleurs, portfolio, prix, réseaux...)
├── manifest.json               ← fiche d'identité PWA
├── sw.js                       ← Service Worker (cache hors-ligne)
├── favicon.ico
├── logo.png / logo-white.png / og-image.png
├── favicon-16x16.png / favicon-32x32.png / apple-touch-icon.png
├── icon-192.png / icon-512.png / icon-maskable-192.png / icon-maskable-512.png
├── hero-photographer.jpg / about-main.jpg / about-inset.jpg / quote-main.jpg / quote-inset.jpg
├── LISEZ-MOI-photos.txt        ← où mettre VOS photos (voir section 5)
├── LISEZ-MOI-videos.txt        ← où mettre VOS vidéos (voir section 5)
├── .gitignore                  ← exclut les fichiers admin.* de GitHub (si vous utilisez git)
│
└── 🔒 Fichiers d'administration — JAMAIS envoyés sur GitHub :
    ├── admin.html
    ├── admin.js
    ├── admin.css
    └── ADMIN-LISEZ-MOI.md      ← instructions détaillées de l'admin
```

**Le principe clé : `data.json` est la seule source de vérité du contenu.**
`index.html` ne contient (presque) aucun texte en dur — tout est injecté par
`app.js` au chargement, à partir de `data.json`.

---

## 2. Envoyer le site sur GitHub depuis un téléphone

1. Créez un nouveau dépôt GitHub (ex. `possible-videographie`), depuis
   l'app ou le site GitHub sur votre téléphone.
2. Ouvrez le dépôt → **Add file → Upload files**.
3. Depuis le sélecteur de fichiers de votre téléphone, ouvrez le dossier
   où vous avez extrait ce zip, et **sélectionnez tous les fichiers SAUF
   ces 4-là** :
   - ❌ `admin.html`
   - ❌ `admin.js`
   - ❌ `admin.css`
   - ❌ `ADMIN-LISEZ-MOI.md`
4. Validez l'envoi ("Commit changes"). Comme il n'y a plus aucun
   sous-dossier, tout tient en une seule sélection multiple.
5. **Settings → Pages → Source : "Deploy from a branch"**, branche `main`,
   dossier `/ (root)` → Save.
6. Votre site sera disponible à
   `https://VOTRE-UTILISATEUR.github.io/possible-videographie/` après
   1 à 2 minutes.
7. Ouvrez `data.json` sur GitHub et mettez à jour le champ `meta.siteUrl`
   avec cette adresse exacte (utile pour les aperçus de lien WhatsApp/Instagram).

*(Si votre sélecteur de fichiers limite le nombre de fichiers choisis en
une fois, faites l'envoi en 2 ou 3 fois — GitHub complète le dépôt à
chaque envoi, il n'écrase pas ce qui existe déjà.)*

---

## 3. Tester le site en local

⚠️ Les navigateurs bloquent la lecture de fichiers JSON en local quand on
ouvre `index.html` par double-clic (protocole `file://`). Lancez un petit
serveur local :
```bash
cd possible-videographie
python3 -m http.server 8000
```
puis ouvrez **http://localhost:8000/**

(Alternative sans terminal : extension "Live Server" dans VS Code.)

---

## 4. Modifier le contenu (sans toucher au code)

Tout se passe avec **`admin.html`** (+ `admin.js` + `admin.css`), un outil
séparé qui reste sur votre appareil — **jamais publié sur GitHub**.

**Résumé rapide** (détails complets dans `ADMIN-LISEZ-MOI.md`) :
1. Lancez un serveur local depuis ce dossier (`python3 -m http.server 8000`).
2. Ouvrez **http://localhost:8000/admin.html**
3. Mot de passe par défaut : **`Allah123@@@`** (modifiable dans l'admin).
4. Modifiez textes, couleurs, polices, photos, portfolio, tarifs, réseaux...
   — l'aperçu à droite se met à jour en direct.
5. Cliquez **"⬇ Télécharger data.json"**, remplacez le fichier `data.json`
   du projet par celui téléchargé, et renvoyez UNIQUEMENT ce fichier sur
   GitHub (glisser-déposer en remplacement de l'ancien).

Tant que vous n'avez pas téléchargé + republié, vos modifications ne sont
visibles que dans votre propre navigateur : vos visiteurs continuent de
voir la version en ligne actuelle.

---

## 5. Ajouter vos vraies vidéos / photos

Le portfolio est livré avec 9 emplacements de démonstration. Pour les
remplacer, déposez vos fichiers **directement à la racine du site** (à
côté de `index.html`, plus de sous-dossier `assets/`) :
- `photo1.jpg`, `photo2.jpg`, `photo3.jpg`
- `video1.mp4` à `video6.mp4`

(voir `LISEZ-MOI-photos.txt` et `LISEZ-MOI-videos.txt` pour le détail),
ou changez les noms de fichiers depuis l'admin (panneau "Réalisations",
champ "Nom du fichier") pour qu'ils correspondent aux vôtres. Une fois
ajoutés, envoyez-les sur GitHub comme les autres fichiers (étape 2).

---

## 6. Points techniques à connaître

- **PWA / Installation** : le bouton "Installer l'app" apparaît automatiquement
  quand le navigateur le permet (Chrome/Edge Android & desktop). Sur iPhone/iPad,
  Safari ne propose pas d'installation automatique : le bouton ouvre des
  instructions ("Partager" → "Sur l'écran d'accueil"), c'est une limite d'iOS.
- **Aperçu de lien avec logo (WhatsApp, Instagram Story, etc.)** : géré via les
  balises Open Graph dans `index.html` + `og-image.png`. Ça ne fonctionne
  qu'une fois le site réellement en ligne — pensez à mettre à jour
  `meta.siteUrl` dans `data.json` (étape 2.7 ci-dessus).
- **Vidéos TikTok intégrées** : utilise le module officiel `embed.js` de
  TikTok (chargé uniquement quand la section devient visible, et seulement
  en ligne). Le reste du site (portfolio, tarifs, contact...) fonctionne
  parfaitement hors-ligne.
- **Conversion de devises (FCFA/EUR/USD)** : taux indicatifs stockés dans
  `data.json` (`sections.pricing.fx`). Le FCFA/EUR est fixe, mais le taux
  USD flotte réellement — pensez à le rafraîchir de temps en temps depuis
  l'admin (panneau "Tarifs").
- **Couleurs / polices** : tout se change dans l'admin (panneau "Général"),
  sans toucher au CSS.
- **Hors-ligne** : le Service Worker (`sw.js`) met en cache l'app (HTML/CSS/JS/
  images) à la première visite. Comme la structure est aplatie, il distingue
  désormais les "gros médias à mettre en cache à la demande" (vos
  vidéos/photos) des "fichiers essentiels" par leur nom plutôt que par un
  sous-dossier — le comportement reste identique pour vos visiteurs.
  `data.json` est rechargé en priorité depuis le réseau quand vous êtes en
  ligne, et servi depuis le cache si vous êtes hors-ligne.

---

## 7. Icônes et favicons

Générés à partir de votre logo : favicon 16×16 et 32×32, icône Apple Touch
(180×180), icônes PWA 192×192 et 512×512, plus des versions "maskable" pour
Android. Si vous changez de logo depuis l'admin, seul le logo affiché sur
le site change — pour régénérer aussi les favicons/icônes à partir d'un
nouveau logo, ce sera avec plaisir sur demande.

---

**Powered by EMPIRE DONKO**
