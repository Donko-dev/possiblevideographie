# Administration locale — Possible Vidéographie

Ce sont les fichiers qui permettent de modifier **tout le contenu du site**
(textes FR/EN, couleurs, polices, photos, sections, portfolio, tarifs, réseaux...)
sans toucher au code : `admin.html` — un fichier unique et autonome (le CSS
et le JS sont intégrés directement dedans, il ne dépend d'aucun autre
fichier pour s'afficher).

⚠️ **Ce fichier ne doit JAMAIS être envoyé sur GitHub.** Gardez-le
uniquement sur votre ordinateur/téléphone. Le `.gitignore` fourni l'exclut
automatiquement si vous utilisez `git add`/`git push` — mais si vous
téléversez à la main (glisser-déposer sur github.com), c'est à VOUS de ne
pas le sélectionner (voir la liste dans le `README.md` principal).

## Comment l'ouvrir

**En double-cliquant directement sur `admin.html`** : l'écran de mot de
passe s'affiche désormais correctement (plus de mise en page cassée). Mais
une fois connecté, le tableau de bord a besoin de lire `data.json` — et ça,
tous les navigateurs le bloquent en ouverture directe (`file://`), sans
exception. Pour éditer réellement le contenu, il faut donc lancer un petit
serveur local, depuis le dossier du site (celui qui contient `index.html`
ET `admin.html`, côte à côte) :

**Avec Python (déjà installé sur Mac/Linux, souvent sur Windows) :**
```
cd chemin/vers/possible-videographie
python3 -m http.server 8000
```
Puis ouvrez : http://localhost:8000/admin.html

**Avec l'extension "Live Server" de VS Code :**
Ouvrez le dossier du projet dans VS Code, clic droit sur
`admin.html` → "Open with Live Server".

## Mot de passe

Mot de passe par défaut : **Allah123@@@**

Il est stocké uniquement dans le navigateur de votre ordinateur (jamais
envoyé nulle part, puisque tout l'outil fonctionne sans serveur distant).
Vous pouvez le changer depuis le panneau "Mot de passe" une fois connecté.

⚠️ Ce mot de passe protège l'accès sur CET appareil uniquement — ce n'est pas
une sécurité forte (aucun outil purement local/navigateur ne peut l'être).
La vraie protection, c'est que ces fichiers ne quittent jamais votre appareil.

## Comment publier vos changements

1. Modifiez votre contenu — l'aperçu à droite se met à jour en direct.
2. Cliquez sur **"⬇ Télécharger data.json"**.
3. Remplacez le fichier `data.json` du projet par celui téléchargé.
4. Envoyez UNIQUEMENT ce fichier `data.json` mis à jour sur GitHub
   (glisser-déposer sur github.com, en remplaçant l'ancien fichier —
   pas besoin de renvoyer tout le reste).
5. GitHub Pages se met à jour automatiquement en 1 à 2 minutes.

Tant que vous n'avez pas fait ces étapes, vos changements ne sont visibles
que dans VOTRE navigateur (mode aperçu local) — vos visiteurs voient
toujours la version publiée.

## Ajouter/changer une photo ou une vidéo du portfolio

Dans le panneau **"Réalisations"**, chaque projet a un champ "Nom du fichier"
— deux façons de le remplir :

- **📷 Photo** : soit vous cliquez sur **"Importer directement une photo"**
  (elle est alors intégrée dans `data.json`, rien d'autre à faire), soit vous
  déposez le fichier à la racine du site et tapez juste son nom.
- **🎥 Vidéo** : uniquement la seconde méthode — déposez le fichier vidéo à
  la racine du site (à côté de `index.html`), tapez son nom ici, puis
  envoyez CE fichier vidéo sur GitHub en plus de `data.json` (une vidéo est
  toujours trop lourde pour être intégrée dans `data.json`).
