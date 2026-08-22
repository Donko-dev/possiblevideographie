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

> **🆕 Dernière mise à jour :**
> - **🐛 Correctif important (cache)** : les mises à jour du site (comme la rotation photo ci-dessous) pouvaient rester invisibles pour les visiteurs déjà venus sur le site, parfois indéfiniment. Corrigé — voir la section 7 "Mise à jour du site" pour le détail.
> - Les photos "À propos" et "Citation" (grande + médaillon) peuvent maintenant **défiler automatiquement en fondu enchaîné**, en continu, si vous en ajoutez plusieurs par emplacement (admin, panneaux "À propos" / "Citation").
> - Confirmation Open Graph : le logo au partage était déjà correctement configuré (voir section 7) — vérifiez juste que la correction a bien été appliquée sur GitHub.
> - Les **8 vraies vidéos TikTok** sont intégrées dans le portfolio — au clic, redirection vers la vidéo sur TikTok.
> - Nouvelle section **Contrats & Partenariats** (boutons WhatsApp/Appel/Email connectés à vos coordonnées).
> - Vidéos et photos du portfolio désormais **visualisables en grand directement sur la page** (lightbox), sans quitter le site.
> - Correction : les vidéos ne se lançaient pas une fois le site en ligne (conflit entre le mode hors-ligne et la lecture vidéo).
> - Correction : sur iPhone, une fois l'app **installée** sur l'écran d'accueil, le logo et le bouton menu passaient sous l'heure/la batterie.
> - Correction : le logo n'apparaissait pas quand quelqu'un partageait le lien du site sur WhatsApp/Instagram.
> - Admin : les **photos du portfolio** peuvent maintenant être importées directement depuis votre téléphone (comme le logo ou les autres photos du site).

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
    ├── admin.html               ← autonome : CSS + JS intégrés dans le fichier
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
   ces 2-là** :
   - ❌ `admin.html`
   - ❌ `ADMIN-LISEZ-MOI.md`
4. Validez l'envoi ("Commit changes"). Comme il n'y a plus aucun
   sous-dossier, tout tient en une seule sélection multiple.
5. **Settings → Pages → Source : "Deploy from a branch"**, branche `main`,
   dossier `/ (root)` → Save.
6. Votre site sera disponible à
   `https://donko-dev.github.io/possiblevideographie/` après
   1 à 2 minutes.
7. Cette adresse est déjà renseignée dans `index.html` (balises de partage)
   et dans `meta.siteUrl` (`data.json`) — si vous recréez un jour le dépôt
   sous un autre nom, pensez à mettre à jour ces deux endroits.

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

Tout se passe avec **`admin.html`**, un fichier unique et autonome (CSS et
JS intégrés dedans — rien d'autre à charger) qui reste sur votre appareil —
**jamais publié sur GitHub**.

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

> **ℹ️ Ouvrir `admin.html` par un simple double-clic ?** L'écran de mot de
> passe s'affichera désormais correctement dans tous les cas (tout est
> intégré dans le fichier). Mais une fois connecté, le tableau de bord a
> besoin de lire `data.json` — et ça, les navigateurs le bloquent
> systématiquement en ouverture directe (`file://`), quel que soit
> l'appareil. Le petit serveur local (étape 1 ci-dessus) reste donc
> nécessaire pour éditer réellement le contenu — ce n'est pas contournable,
> c'est une protection du navigateur, pas un bug de l'outil.

> **🔄 Photos qui défilent automatiquement (À propos / Citation) :** dans
> l'admin, les photos "principale" et "en médaillon" de ces deux sections
> acceptent maintenant **plusieurs images**. Une seule = photo fixe, comme
> avant. Deux ou plus = elles défilent automatiquement en fondu enchaîné,
> en continu (environ toutes les 4,5 secondes), sans jamais montrer la même
> photo dans les deux cadres en même temps. Ajoutez/retirez des photos
> depuis le panneau "À propos" ou "Citation" comme n'importe quelle image.

---

## 5. Ajouter vos vraies vidéos / photos

Le portfolio contient 11 emplacements : **8 vidéos TikTok** (vos vraies
vidéos, déjà en place) et **3 photos** de démonstration à remplacer.

**🎥 Vidéos TikTok — déjà configurées :**
Les 8 vidéos pointent vers vos vrais liens TikTok. Au clic, le visiteur est
redirigé vers la vidéo sur TikTok (nouvel onglet, connexion internet
nécessaire) — rien à héberger, rien à envoyer sur GitHub pour celles-ci.
Pour changer un lien, son titre, sa catégorie, ou ajouter/retirer une
vidéo TikTok : admin, panneau "Réalisations", type de média "Vidéo TikTok
(lien externe)".

*Vous préférez héberger une vidéo directement sur le site plutôt que via
TikTok ?* C'est toujours possible (type "Vidéo (fichier hébergé sur le
site)" dans l'admin) — voir `LISEZ-MOI-videos.txt` pour la marche à suivre.

**📷 Photos — deux façons de faire :**
1. **Le plus simple** : dans l'admin, panneau "Réalisations", ouvrez le
   projet concerné et utilisez le bouton **"Importer directement une
   photo"** — elle est alors intégrée directement dans `data.json` (aucun
   fichier séparé à envoyer sur GitHub). Pratique, mais alourdit un peu
   `data.json`.
2. **Le plus léger** : déposez le fichier **à la racine du site** (ex.
   `photo1.jpg`), puis indiquez juste son nom dans le champ "Nom du
   fichier" de l'admin. Envoyez ensuite le fichier sur GitHub comme les
   autres (étape 2).

**📸 Photos de la séance ("À propos" / "Citation") — comment les nommer :**
Ces deux sections défilent maintenant automatiquement (voir section 4) —
chaque nouvelle photo que vous ajoutez enrichit le défilement, au même
rythme que les photos déjà en place. Deux façons de les ajouter, comme
pour les photos du portfolio :

- **Le plus simple** : admin → panneau "À propos" ou "Citation" → bouton
  d'import de fichier sous chaque zone photo. Aucun nom à choisir, elle
  s'intègre directement.
- **Le plus léger** : déposez le fichier à la racine du site, puis tapez
  son nom dans le même panneau. Dans ce cas, un nom clair aide à s'y
  retrouver — suggestion : continuez la numérotation déjà en place :
  - Pour "À propos" (photo grande) : `about-3.jpg`, `about-4.jpg`...
  - Pour "À propos" (médaillon) : `about-inset-2.jpg`, `about-inset-3.jpg`...
  - Pour "Citation" (photo grande) : `quote-3.jpg`, `quote-4.jpg`...
  - Pour "Citation" (médaillon) : `quote-inset-2.jpg`, `quote-inset-3.jpg`...

  Ce n'est qu'une suggestion pour rester organisé — n'importe quel nom de
  fichier fonctionne tant qu'il correspond exactement à ce que vous tapez
  dans l'admin (et que vous envoyez bien le fichier sur GitHub avec ce nom).

---

## 6. Remplacer un fichier directement sur GitHub (sans passer par data.json ni l'admin)

Pour les fichiers ci-dessous, **il suffit de renvoyer un fichier portant
EXACTEMENT le même nom** depuis GitHub (Add file → Upload files) : GitHub
le détecte comme un remplacement de l'existant, pas un ajout — aucune autre
manipulation n'est nécessaire, ni dans `data.json`, ni dans l'admin.

| Fichier à remplacer | Rôle |
|---|---|
| `logo.png` | Logo affiché sur le site |
| `logo-white.png` | Logo (version blanche, écran de chargement) |
| `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png` | Icône d'onglet du navigateur |
| `apple-touch-icon.png` | Icône si installé sur iPhone/iPad |
| `icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png` | Icône si installé sur Android |
| `og-image.png` | Image affichée au partage du lien (WhatsApp, Instagram...) |

⚠️ **Nuance pour les photos du portfolio** (`photo1.jpg`...) :
remplacer le fichier (même nom) met bien à jour instantanément la photo
affichée — ça marche sans toucher à `data.json`. Mais le **titre et la
catégorie** affichés à côté restent ceux d'origine, puisqu'ils sont écrits
séparément dans `data.json`. Si le nouveau contenu n'a plus rien à voir
avec ce titre, un petit tour par l'admin (panneau "Réalisations") pour
l'ajuster reste recommandé — mais ce n'est qu'un texte à corriger, pas une
obligation technique. *(Les 8 vidéos, elles, n'ont pas de fichier à
remplacer sur GitHub — voir section 5.)*

---

## 7. Points techniques à connaître

- **🔄 Mise à jour du site (important)** : ce site fonctionne hors-ligne
  grâce à un Service Worker qui met certains fichiers en cache sur l'appareil
  du visiteur. Un **bug a été corrigé** dans cette mise à jour : jusqu'ici,
  un visiteur déjà venu sur le site pouvait rester bloqué sur une ancienne
  version (ancien code, sans les nouveautés) pendant un moment après chaque
  mise à jour — parfois indéfiniment. Désormais, `index.html`, `app.js`,
  `style.css` et `manifest.json` vérifient toujours le réseau en priorité :
  un visiteur déjà venu voit vos mises à jour dès sa prochaine visite en
  ligne (photos, logos, icônes restent servis instantanément depuis le
  cache, pour un chargement rapide, avec mise à jour discrète en fond).
  **Pour vous, côté site : rien à faire**, c'est automatique. Si un
  changement semble ne pas s'appliquer chez vous, un simple rechargement de
  la page suffit maintenant (`Ctrl+F5` / tirer vers le bas sur mobile) — plus
  besoin de vider le cache du navigateur.
- **PWA / Installation** : le bouton "Installer l'app" apparaît automatiquement
  quand le navigateur le permet (Chrome/Edge Android & desktop). Sur iPhone/iPad,
  Safari ne propose pas d'installation automatique : le bouton ouvre des
  instructions ("Partager" → "Sur l'écran d'accueil"), c'est une limite d'iOS.
- **Aperçu de lien avec logo (WhatsApp, Instagram Story, etc.)** : géré via les
  balises Open Graph dans `index.html` (og:image, og:url, twitter:image) +
  `og-image.png`. **C'est déjà configuré avec votre vraie adresse**
  (`https://donko-dev.github.io/possiblevideographie/`) — vérifiez juste que
  cette version d'`index.html` est bien celle publiée sur GitHub. Ça ne
  fonctionne que sur le site réellement en ligne (pas en local), et WhatsApp
  peut mettre 1 à 2 jours à rafraîchir l'aperçu la toute première fois.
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
- **Hors-ligne** : le Service Worker (`sw.js`) met en cache l'app à la
  première visite, pour qu'elle fonctionne sans connexion. Les gros médias
  (vos vidéos/photos ajoutées) sont mis en cache à la demande, au fur et à
  mesure qu'ils sont consultés.

---

## 8. Icônes et favicons

Générés à partir de votre logo : favicon 16×16 et 32×32, icône Apple Touch
(180×180), icônes PWA 192×192 et 512×512, plus des versions "maskable" pour
Android. Si vous changez de logo depuis l'admin, seul le logo affiché sur
le site change — pour régénérer aussi les favicons/icônes à partir d'un
nouveau logo, ce sera avec plaisir sur demande.

---

**Powered by EMPIRE DONKO**
