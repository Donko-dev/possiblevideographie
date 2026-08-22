/* ============================================================================
   POSSIBLE VIDÉOGRAPHIE — Service Worker
   Rend le site 100% fonctionnel hors-ligne (offline-first).
   Stratégie :
   - Navigation (HTML), et fichiers de CODE (app.js, style.css, manifest.json) :
     réseau en priorité, repli sur le cache hors-ligne. Ainsi, toute mise à
     jour du site est vue dès le prochain chargement en ligne.
   - Logo/icônes/photos de l'app shell : pré-mis en cache à l'installation,
     puis servis en priorité depuis le cache (rapide + fonctionne sans réseau),
     avec mise à jour silencieuse en arrière-plan (stale-while-revalidate).
   - Médias lourds (vidéos/photos, ajoutés à la racine du site) : mis en
     cache automatiquement au fur et à mesure qu'ils sont consultés (tout
     fichier qui n'est pas dans APP_SHELL ci-dessous), afin de ne pas
     alourdir l'installation initiale.
   - Navigation hors-ligne sans page en cache -> repli automatique sur index.html.

   ⚠️ IMPORTANT : à CHAQUE mise à jour de index.html, app.js, style.css ou de
   la liste APP_SHELL ci-dessous, incrémentez VERSION. C'est ce qui force les
   navigateurs des visiteurs déjà venus à repartir sur une base saine. Sans
   ça, un visiteur déjà venu peut rester bloqué sur un mélange d'anciens et
   de nouveaux fichiers pendant un moment.
   ============================================================================ */

const VERSION = "v1.1.0";
const SHELL_CACHE = `pv-shell-${VERSION}`;
const MEDIA_CACHE = `pv-media-${VERSION}`;
const CACHE_ALLOWLIST = [SHELL_CACHE, MEDIA_CACHE];

/* Fichiers essentiels à mettre en cache dès l'installation.
   Tous les chemins sont RELATIFS (pas de "/" en tête) pour fonctionner
   aussi bien à la racine d'un domaine que dans un sous-dossier GitHub Pages
   (ex : https://utilisateur.github.io/possible-videographie/). */
const APP_SHELL = [
  "./",
  "./index.html",
  "./data.json",
  "./manifest.json",
  "./style.css",
  "./app.js",
  "./favicon.ico",
  "./logo.png",
  "./logo-white.png",
  "./og-image.png",
  "./hero-photographer.jpg",
  "./about-main.jpg",
  "./about-inset.jpg",
  "./quote-main.jpg",
  "./quote-inset.jpg",
  "./favicon-16x16.png",
  "./favicon-32x32.png",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-192.png",
  "./icon-maskable-512.png",
];

/* ---------- INSTALL : pré-cache de l'app shell ---------- */
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      // addAll échoue si UNE seule ressource échoue : on protège l'installation
      // en ajoutant chaque fichier séparément pour ne rien bloquer.
      await Promise.all(
        APP_SHELL.map(async (url) => {
          try {
            await cache.add(url);
          } catch (err) {
            console.warn("[SW] Impossible de pré-cacher :", url, err);
          }
        })
      );
      self.skipWaiting();
    })()
  );
});

/* ---------- ACTIVATE : nettoyage des anciens caches ---------- */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !CACHE_ALLOWLIST.includes(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

/* Noms de fichiers de l'app shell (sans le "./"), pour comparaison rapide */
const SHELL_FILENAMES = new Set(
  APP_SHELL.filter((p) => p !== "./").map((p) => p.replace(/^\.\//, ""))
);

/* Détermine si une requête vise un média volumineux (vidéos/photos).
   Structure aplatie : plus de sous-dossier assets/videos ou assets/photos
   pour les distinguer. On considère donc "média à mettre en cache à la
   volée" tout fichier qui n'appartient PAS à l'app shell pré-cachée
   ci-dessus (donc : vos vidéos/photos ajoutées après coup, quel que soit
   leur nom). */
function isMediaRequest(url) {
  const filename = url.pathname.split("/").pop();
  return Boolean(filename) && !SHELL_FILENAMES.has(filename) && filename !== "data.json";
}

/* ---------- FETCH ---------- */
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // On ne gère que les requêtes GET (upload / API POST éventuels ignorés)
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // On ignore les origines externes (TikTok embed, etc.) : elles doivent
  // toujours passer par le réseau normalement et ne sont jamais mises en cache
  // par ce service worker (elles ont leur propre gestion CORS/cache).
  if (url.origin !== self.location.origin) return;

  // Navigation HTML : réseau en priorité, repli sur cache, puis sur index.html
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request);
          const cache = await caches.open(SHELL_CACHE);
          cache.put(request, fresh.clone());
          return fresh;
        } catch (err) {
          const cached = await caches.match(request);
          return (
            cached ||
            (await caches.match("./index.html")) ||
            (await caches.match("./"))
          );
        }
      })()
    );
    return;
  }

  // data.json : c'est le contenu éditable du site (via l'outil d'admin local).
  // Réseau en priorité pour que les visiteurs en ligne voient toujours la
  // dernière version publiée ; repli sur le cache seulement hors-ligne.
  if (url.pathname.endsWith("/data.json") || url.pathname.endsWith("data.json")) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request, { cache: "no-store" });
          const cache = await caches.open(SHELL_CACHE);
          if (fresh && fresh.status === 200) cache.put(request, fresh.clone());
          return fresh;
        } catch (err) {
          const cached = await caches.match(request);
          if (cached) return cached;
          throw err;
        }
      })()
    );
    return;
  }

  // Médias (vidéos/photos) : cache-first + mise en cache à la volée
  if (isMediaRequest(url)) {
    // CORRECTIF LECTURE VIDÉO : les navigateurs demandent les vidéos par
    // "tranches" (en-tête Range : bytes=...) pour la lecture et le
    // défilement — c'est ainsi que <video> charge et saute dans le temps.
    // L'API Cache ne sait pas stocker ni resservir une réponse partielle
    // (statut 206) : si un Service Worker intercepte ces requêtes, la
    // vidéo reste bloquée / ne se lance jamais (particulièrement sur
    // iOS/Safari, très strict là-dessus). On laisse donc ces requêtes
    // suivre leur chemin réseau normal, sans passer par le Service Worker.
    if (request.headers.has("range")) return;

    event.respondWith(
      (async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && response.status === 200) {
            const cache = await caches.open(MEDIA_CACHE);
            cache.put(request, response.clone());
          }
          return response;
        } catch (err) {
          return cached; // undefined -> le navigateur affichera l'état hors-ligne natif
        }
      })()
    );
    return;
  }

  // Fichiers de CODE de l'app shell (JS, CSS, manifest) : réseau en priorité,
  // comme data.json et la navigation. RAISON : contrairement aux images, ces
  // fichiers changent à chaque mise à jour du site — les servir depuis le
  // cache sans revérifier le réseau peut bloquer un visiteur sur une ancienne
  // version pendant plusieurs visites (le Service Worker ne se met à jour que
  // lorsque sw.js LUI-MÊME change ; sinon il continue de tourner tel quel).
  if (url.pathname.endsWith("/app.js") || url.pathname.endsWith("app.js") ||
      url.pathname.endsWith("/style.css") || url.pathname.endsWith("style.css") ||
      url.pathname.endsWith("/manifest.json") || url.pathname.endsWith("manifest.json")) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(request, { cache: "no-store" });
          const cache = await caches.open(SHELL_CACHE);
          if (fresh && fresh.status === 200) cache.put(request, fresh.clone());
          return fresh;
        } catch (err) {
          const cached = await caches.match(request);
          if (cached) return cached;
          throw err;
        }
      })()
    );
    return;
  }

  // Tout le reste de l'app shell (images, logo, icônes) :
  // stale-while-revalidate = réponse immédiate depuis le cache si dispo,
  // puis rafraîchissement silencieux en arrière-plan. Ces fichiers changent
  // rarement et l'affichage instantané depuis le cache est un vrai gain.
  event.respondWith(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(request);
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })()
  );
});

/* Permet à la page d'ordonner une activation immédiate après une mise à jour
   (utilisé par le bandeau "Nouvelle version disponible" dans app.js) */
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
