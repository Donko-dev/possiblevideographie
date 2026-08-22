/* ============================================================================
   POSSIBLE VIDÉOGRAPHIE — app.js
   Site 100% piloté par data.json : tout le contenu (textes, sections,
   portfolio, prix, réseaux, couleurs, polices) est chargé puis rendu ici.
   Ne modifiez PAS ce fichier pour changer du contenu — utilisez admin.html.
   ============================================================================ */
(() => {
  "use strict";

  /* --------------------------- Stockage sécurisé --------------------------- */
  const store = {
    get(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
    set(key, val) { try { window.localStorage.setItem(key, val); } catch (e) {} },
    remove(key) { try { window.localStorage.removeItem(key); } catch (e) {} },
  };

  const PREVIEW_KEY = "pv-preview-data";

  /* ============================================================================
     TEXTES D'INTERFACE (chrome applicatif — pas du contenu métier)
     ============================================================================ */
  const ui = {
    fr: {
      "pc.placeholder": "Aperçu — remplacez par votre média",
      "tiktok.fallback.offline": "Connectez-vous à internet pour voir mes dernières vidéos TikTok en direct.",
      "install.button": "Installer l'app",
      "install.toast.title": "Installer Possible Vidéographie",
      "install.toast.desc": "Ajoutez le site à votre écran d'accueil pour un accès rapide, même hors-ligne.",
      "install.toast.accept": "Installer",
      "install.toast.dismiss": "Plus tard",
      "install.ios.title": "Installation sur iPhone / iPad",
      "install.ios.step1": "Appuyez sur le bouton Partager",
      "install.ios.step2": "Choisissez « Sur l'écran d'accueil »",
      "install.ios.close": "Fermer",
      "update.toast": "Une nouvelle version du site est disponible.",
      "update.reload": "Actualiser",
      "offline.banner": "Vous êtes hors-ligne — le site continue de fonctionner normalement.",
      "preview.banner": "Mode aperçu (brouillon local) — ces changements ne sont pas encore publiés.",
      "preview.exit": "Revenir à la version publiée",
      "theme.aria": "Changer de thème",
      "menu.aria": "Ouvrir le menu",
      "play.aria": "Lire la vidéo",
      "block.contact.whatsapp": "Discuter sur WhatsApp",
      "block.contact.call": "Appeler",
      "block.contact.email": "Envoyer un e-mail",
      "lightbox.close": "Fermer",
      "loading": "Chargement…",
      "data.error": "Impossible de charger data.json. Si vous testez le site en local (double-clic sur index.html), ouvrez-le plutôt via un petit serveur local (ex. VS Code « Live Server », ou `python3 -m http.server`) — les navigateurs bloquent la lecture de fichiers JSON en file://.",
    },
    en: {
      "pc.placeholder": "Preview — replace with your media",
      "tiktok.fallback.offline": "Connect to the internet to see my latest TikTok videos live.",
      "install.button": "Install app",
      "install.toast.title": "Install Possible Vidéographie",
      "install.toast.desc": "Add the site to your home screen for quick access, even offline.",
      "install.toast.accept": "Install",
      "install.toast.dismiss": "Later",
      "install.ios.title": "Install on iPhone / iPad",
      "install.ios.step1": "Tap the Share button",
      "install.ios.step2": "Choose 'Add to Home Screen'",
      "install.ios.close": "Close",
      "update.toast": "A new version of the site is available.",
      "update.reload": "Refresh",
      "offline.banner": "You're offline — the site keeps working normally.",
      "preview.banner": "Preview mode (local draft) — these changes are not published yet.",
      "preview.exit": "Return to published version",
      "theme.aria": "Toggle theme",
      "menu.aria": "Open menu",
      "play.aria": "Play video",
      "block.contact.whatsapp": "Chat on WhatsApp",
      "block.contact.call": "Call",
      "block.contact.email": "Send an email",
      "lightbox.close": "Close",
      "loading": "Loading…",
      "data.error": "Could not load data.json. If you're testing the site locally (double-clicking index.html), open it through a small local server instead (e.g. VS Code \"Live Server\", or `python3 -m http.server`) — browsers block reading local JSON files over file://.",
    },
  };
  function t(key, lang) { return (ui[lang] && ui[lang][key]) || ui.fr[key] || key; }

  /* ============================================================================
     ICÔNES (SVG en ligne — aucune dépendance réseau)
     ============================================================================ */
  const ICONS = {
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.4"/></svg>',
    viewfinder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9V6a2 2 0 0 1 2-2h3M20 9V6a2 2 0 0 0-2-2h-3M4 15v3a2 2 0 0 0 2 2h3M20 15v3a2 2 0 0 1-2 2h-3"/><circle cx="12" cy="12" r="3"/></svg>',
    aperture: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M12 2.5 15 9M21.2 8.2 14.5 10M20 17.5l-7-2M12 21.5 9 15M2.8 15.8 9.5 14M4 6.5l7 2"/></svg>',
    timeline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="4" rx="1"/><rect x="3" y="11" width="11" height="4" rx="1"/><rect x="3" y="17" width="15" height="4" rx="1"/></svg>',
    clapper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5 19 8l.6 3L5 13.5Z"/><path d="M3 12h18v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="m7 6 2.5 3M12 5l2.5 3M17 4.2l2.5 3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12.5 9.5 18 20 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.01 3C9.38 3 4 8.36 4 14.98c0 2.2.6 4.26 1.63 6.03L3 29l8.2-2.55a12.9 12.9 0 0 0 4.8.94h.01c6.63 0 12-5.36 12-11.98C28.01 8.36 22.64 3 16.01 3Zm7.03 17.06c-.3.83-1.7 1.58-2.36 1.68-.6.09-1.36.13-2.2-.14-.5-.16-1.15-.37-1.98-.73-3.5-1.51-5.78-5.02-5.96-5.25-.17-.23-1.42-1.89-1.42-3.6s.9-2.56 1.22-2.91c.32-.35.7-.44.93-.44.23 0 .47 0 .67.01.21.01.5-.08.78.6.3.71 1 2.46 1.09 2.64.09.18.15.39.03.62-.12.23-.18.37-.36.57-.18.2-.38.44-.54.6-.18.18-.37.37-.16.72.21.35.94 1.55 2.02 2.51 1.39 1.24 2.56 1.63 2.91 1.81.35.18.56.15.76-.09.21-.24.88-1.03 1.12-1.38.23-.35.47-.29.78-.17.32.12 2.02.95 2.37 1.12.35.18.58.26.67.41.09.15.09.85-.21 1.68Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 3c.3 2 1.8 3.6 4 3.9V10c-1.4 0-2.8-.4-4-1.2v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.05v3.2a2.5 2.5 0 1 0 1.9 2.4V3Z"/></svg>',
    snapchat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.7c2.6 0 4.4 2 4.5 4.4.05.9 0 1.7-.03 2.3.5.28 1 .1 1.3-.05.4-.18 1 0 1.05.6.04.5-.35.8-.8 1-.3.15-.7.3-.7.6 0 .5.9 1.9 2.6 2.2.25.05.4.35.28.6-.3.65-1.5.9-2.3 1.05-.1.3-.2.75-.3 1-.1.25-.35.3-.65.25-.5-.08-1-.2-1.7 0-.6.18-1.1.75-2.25.75s-1.6-.55-2.2-.75c-.7-.2-1.2-.08-1.7 0-.3.05-.55 0-.65-.25-.1-.25-.2-.7-.3-1-.8-.15-2-.4-2.3-1.05-.12-.25.03-.55.28-.6 1.7-.3 2.6-1.7 2.6-2.2 0-.3-.4-.45-.7-.6-.45-.2-.84-.5-.8-1 .05-.6.65-.78 1.05-.6.3.15.8.33 1.3.05-.03-.6-.08-1.4-.03-2.3.1-2.4 1.9-4.4 4.5-4.4Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h3.5l1.3 4.5-2 1.6a13 13 0 0 0 6.1 6.1l1.6-2 4.5 1.3V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-1Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 6.5 8 6 8-6"/></svg>',
  };
  function icon(name) { return ICONS[name] || ""; }

  /* ============================================================================
     UTILITAIRES DOM
     ============================================================================ */
  function el(tag, className, html) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function textField(field, lang) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.fr || field.en || "";
  }
  function clear(node) { if (node) node.innerHTML = ""; }

  function placeholderMedia(label, seed) {
    const hues = ["#0A2A6B,#1656D6", "#0A1B3D,#4F86F2", "#08265C,#F4B740"];
    const pair = hues[(seed || 0) % hues.length].split(",");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
      <defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${pair[0]}"/><stop offset="1" stop-color="${pair[1]}"/>
      </linearGradient></defs>
      <rect width="800" height="1000" fill="url(#g${seed})"/>
      <circle cx="400" cy="450" r="56" fill="rgba(255,255,255,0.16)"/>
      <polygon points="384,424 384,476 432,450" fill="#F4B740"/>
      <text x="400" y="555" font-family="sans-serif" font-size="24" fill="#FFD866" text-anchor="middle">${label}</text>
    </svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  /* ============================================================================
     ÉTAT
     ============================================================================ */
  let siteData = null;
  let currentLang = "fr";
  let currentTheme = "dark";
  let usingPreview = false;

  /* ============================================================================
     CHARGEMENT DES DONNÉES
     ============================================================================ */
  async function loadData() {
    const preview = store.get(PREVIEW_KEY);
    if (preview) {
      try {
        usingPreview = true;
        return JSON.parse(preview);
      } catch (e) { /* JSON de secours corrompu -> on retente le fichier publié */ }
    }
    usingPreview = false;
    const res = await fetch("data.json", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  }

  function detectInitialLang(data) {
    const saved = store.get("pv-lang");
    if (saved === "fr" || saved === "en") return saved;
    const nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    if (nav === "en") return "en";
    return (data && data.meta && data.meta.defaultLang) || "fr";
  }
  function detectInitialTheme(data) {
    const saved = store.get("pv-theme");
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
    return (data && data.meta && data.meta.defaultTheme) || "dark";
  }

  /* ============================================================================
     THÈME / POLICES (variables CSS pilotées par data.json)
     ============================================================================ */
  function applyThemeTokens(data, theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const rootStyle = document.documentElement.style;
    const set = (name, val) => { if (val) rootStyle.setProperty(name, val); };
    const themeCfg = (data && data.theme) || {};
    const palette = themeCfg[theme] || {};
    const brand = themeCfg.brand || {};

    set("--bg", palette.bg); set("--bg-elevated", palette.bgElevated); set("--bg-alt", palette.bgAlt);
    set("--text", palette.text); set("--text-soft", palette.textSoft);
    set("--navy", brand.navy); set("--blue-deep", brand.blueDeep); set("--blue", brand.blue);
    set("--blue-light", brand.blueLight); set("--gold", brand.gold); set("--gold-bright", brand.goldBright);

    const navy = brand.navy || "#0A1B3D", blueDeep = brand.blueDeep || "#0A2A6B", blue = brand.blue || "#1656D6";
    const heroGrad = theme === "dark"
      ? `linear-gradient(160deg, #050F24 0%, ${blueDeep} 55%, ${blue} 120%)`
      : `linear-gradient(160deg, ${navy} 0%, ${blueDeep} 46%, ${blue} 100%)`;
    rootStyle.setProperty("--hero-grad", heroGrad);

    const presetKey = themeCfg.activePreset || "moderne";
    const preset = (data.fontPresets && data.fontPresets[presetKey]) || {};
    if (preset.display) rootStyle.setProperty("--font-display", preset.display);
    if (preset.body) rootStyle.setProperty("--font-body", preset.body);

    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? (palette.bg || "#0A1B3D") : (brand.blue || "#1656D6"));
  }

  function setTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    store.set("pv-theme", currentTheme);
    applyThemeTokens(siteData, currentTheme);
  }

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "fr";
    store.set("pv-lang", currentLang);
    renderAll();
  }

  /* ============================================================================
     META (titre, description, OG, lang)
     ============================================================================ */
  function applyMetaTags(data, lang) {
    const meta = data.meta || {};
    document.documentElement.setAttribute("lang", lang);
    const title = textField(meta.metaTitle, lang) || meta.brandName;
    if (title) document.title = title;
    const desc = textField(meta.metaDescription, lang);
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag && desc) descTag.setAttribute("content", desc);

    const siteUrl = (meta.siteUrl || "").trim();
    const absoluteImg = meta.ogImage
      ? (/^https?:\/\//i.test(meta.ogImage) ? meta.ogImage : (siteUrl ? siteUrl.replace(/\/$/, "") + "/" + meta.ogImage.replace(/^\.?\//, "") : meta.ogImage))
      : "";

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) ogTitle.setAttribute("content", title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && desc) ogDesc.setAttribute("content", desc);
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && absoluteImg) ogImg.setAttribute("content", absoluteImg);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && siteUrl) ogUrl.setAttribute("content", siteUrl);
    const ogSiteName = document.querySelector('meta[property="og:site_name"]');
    if (ogSiteName && meta.brandName) ogSiteName.setAttribute("content", meta.brandName);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "fr_FR");

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle && title) twTitle.setAttribute("content", title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc && desc) twDesc.setAttribute("content", desc);
    const twImg = document.querySelector('meta[name="twitter:image"]');
    if (twImg && absoluteImg) twImg.setAttribute("content", absoluteImg);

    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  /* ============================================================================
     RENDU : NAVIGATION
     ============================================================================ */
  function renderNavInto(container, items, lang, isDrawer) {
    if (!container) return;
    clear(container);
    (items || []).filter((i) => i.enabled !== false).forEach((item) => {
      const li = el("li");
      const a = el("a", null);
      a.href = item.href || "#";
      a.textContent = textField(item.label, lang);
      li.appendChild(a);
      container.appendChild(li);
    });
    if (isDrawer) {
      container.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileDrawer));
    }
  }
  function renderNav(data, lang) {
    renderNavInto(document.getElementById("mainNavList"), data.nav, lang, false);
    renderNavInto(document.getElementById("mobileNavList"), data.nav, lang, true);
  }

  /* ============================================================================
     RENDU : HERO
     ============================================================================ */
  function renderHero(data, lang) {
    const sec = document.getElementById("accueil");
    const cfg = (data.sections && data.sections.hero) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("heroEyebrow", textField(cfg.eyebrow, lang));
    setText("heroTitle", cfg.title || data.meta.brandName || "");
    setText("heroTagline", textField(cfg.tagline, lang));
    setText("heroLede", textField(cfg.lede, lang));

    const p = document.getElementById("heroCtaPrimary");
    if (p) { p.textContent = textField(cfg.ctaPrimaryLabel, lang); p.href = cfg.ctaPrimaryHref || "#realisations"; }
    const s = document.getElementById("heroCtaSecondary");
    if (s) { s.innerHTML = icon("whatsapp").replace("<svg ", '<svg style="width:1.15em;height:1.15em;margin-right:.5rem;vertical-align:-2px" ') + '<span>' + textField(cfg.ctaSecondaryLabel, lang) + '</span>'; s.href = cfg.ctaSecondaryHref || "#"; }

    const img = document.getElementById("heroPhoto");
    if (img) { img.src = cfg.photo || ""; img.alt = textField(cfg.photoAlt, lang); }
    setText("heroPhotoTag", textField(cfg.photoTag, lang));
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value || "";
  }

  /* ============================================================================
     RENDU : PORTFOLIO
     ============================================================================ */
  function renderPortfolio(data, lang) {
    const sec = document.getElementById("realisations");
    const cfg = (data.sections && data.sections.portfolio) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("portfolioEyebrow", textField(cfg.eyebrow, lang));
    setText("portfolioTitle", textField(cfg.title, lang));
    setText("portfolioLede", textField(cfg.lede, lang));

    const filtersWrap = document.getElementById("portfolioFilters");
    clear(filtersWrap);
    (cfg.filters || []).forEach((f, idx) => {
      const btn = el("button", "filter-btn" + (idx === 0 ? " is-active" : ""), textField(f.label, lang));
      btn.type = "button";
      btn.setAttribute("data-filter", f.id);
      filtersWrap.appendChild(btn);
    });

    const grid = document.getElementById("portfolioGrid");
    clear(grid);
    (cfg.items || []).filter((it) => it.enabled !== false).forEach((item, idx) => {
      grid.appendChild(buildPortfolioCard(item, lang, idx, data));
    });
  }

  function buildPortfolioCard(item, lang, idx, data) {
    const ratioClass = item.ratio === "horizontal" ? "ratio-horizontal" : item.ratio === "square" ? "ratio-square" : "ratio-vertical";
    const card = el("article", "portfolio-card reveal");
    card.setAttribute("data-category", item.category || "all");

    const media = el("div", `pc-media ${ratioClass} vf-frame`);
    const social = data.social || {};
    const filterLabel = (data.sections.portfolio.filters || []).find((f) => f.id === item.category);

    if (item.media && item.media.type === "image") {
      const img = el("img");
      img.src = item.media.src || placeholderMedia(t("pc.placeholder", lang), idx);
      img.alt = textField(item.title, lang);
      img.loading = "lazy";
      img.onerror = function () { this.onerror = null; this.src = placeholderMedia(t("pc.placeholder", lang), idx); };
      media.appendChild(img);
      media.dataset.mediaType = "image";
      media.dataset.mediaSrc = item.media.src || "";
    } else if (item.media && item.media.type === "tiktok") {
      // Vidéo hébergée sur TikTok (pas de fichier local) : vignette + badge, redirige
      // vers la vraie vidéo TikTok au clic (nécessite une connexion internet).
      const img = el("img");
      img.src = (item.media && item.media.poster) || placeholderMedia(t("pc.placeholder", lang), idx);
      img.alt = textField(item.title, lang);
      img.loading = "lazy";
      img.onerror = function () { this.onerror = null; this.src = placeholderMedia(t("pc.placeholder", lang), idx); };
      media.appendChild(img);
      const tiktokBadge = el("span", "pc-tiktok-badge", icon("tiktok") + '<em>TikTok</em>');
      media.appendChild(tiktokBadge);
      const playBtn = el("button", "pc-play", icon("play"));
      playBtn.type = "button";
      playBtn.setAttribute("aria-label", t("play.aria", lang));
      media.appendChild(playBtn);
      media.dataset.mediaType = "tiktok";
      media.dataset.mediaSrc = (item.media && item.media.src) || "";
    } else {
      const video = el("video");
      video.muted = true; video.loop = true; video.playsInline = true; video.preload = "metadata";
      // Posés aussi en tant qu'attributs HTML (pas seulement propriétés JS) :
      // Safari/iOS est strict et vérifie parfois l'attribut lui-même avant
      // d'autoriser la lecture d'une vidéo en ligne (inline) et coupée.
      video.setAttribute("muted", ""); video.setAttribute("playsinline", ""); video.setAttribute("webkit-playsinline", "");
      video.poster = (item.media && item.media.poster) || placeholderMedia(t("pc.placeholder", lang), idx);
      const source = el("source");
      source.src = (item.media && item.media.src) || "";
      source.type = "video/mp4";
      video.appendChild(source);
      media.appendChild(video);
      const playBtn = el("button", "pc-play", icon("play"));
      playBtn.type = "button";
      playBtn.setAttribute("aria-label", t("play.aria", lang));
      media.appendChild(playBtn);
      media.dataset.mediaType = "video";
      media.dataset.mediaSrc = (item.media && item.media.src) || "";
    }
    media.dataset.mediaTitle = textField(item.title, lang);

    if (filterLabel) media.appendChild(el("span", "pc-tag", textField(filterLabel.label, lang)));
    card.appendChild(media);

    const body = el("div", "pc-body");
    body.appendChild(el("h3", null, textField(item.title, lang)));
    body.appendChild(el("p", null, textField(item.desc, lang)));
    const links = el("div", "pc-social-links");
    [["tiktok", social.tiktok], ["instagram", social.instagram], ["snapchat", social.snapchat]].forEach(([name, href]) => {
      if (!href) return;
      const a = el("a", null, icon(name));
      a.href = href; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", name);
      links.appendChild(a);
    });
    body.appendChild(links);
    card.appendChild(body);
    return card;
  }

  /* ============================================================================
     RENDU : TIKTOK
     ============================================================================ */
  function renderTikTok(data, lang) {
    const sec = document.getElementById("tiktok");
    const cfg = (data.sections && data.sections.tiktok) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("tiktokEyebrow", textField(cfg.eyebrow, lang));
    setText("tiktokTitle", textField(cfg.title, lang));
    setText("tiktokLede", textField(cfg.lede, lang));
    setText("tiktokNote", textField(cfg.note, lang));

    const handle = (data.social && data.social.tiktokHandle) || "";
    const profileUrl = (data.social && data.social.tiktok) || ("https://www.tiktok.com/@" + handle);
    const cta = document.getElementById("tiktokCta");
    if (cta) {
      cta.href = profileUrl;
      const label = cta.querySelector(".cta-label");
      if (label) label.textContent = textField(cfg.ctaLabel, lang);
    }

    const wrap = document.getElementById("tiktokEmbedWrap");
    if (wrap) {
      clear(wrap);
      const bq = document.createElement("blockquote");
      bq.className = "tiktok-embed";
      bq.setAttribute("cite", profileUrl);
      bq.setAttribute("data-unique-id", handle);
      bq.setAttribute("data-embed-type", "creator");
      bq.style.maxWidth = "780px"; bq.style.minWidth = "288px";
      bq.innerHTML = `<section><a target="_blank" href="${profileUrl}">@${handle}</a></section>`;
      wrap.appendChild(bq);
    }
  }

  /* ============================================================================
     RENDU : À PROPOS
     ============================================================================ */
  /* ============================================================================
     ROTATION PHOTO (fondu enchaîné continu, pour les zones photo à plusieurs images)
     ============================================================================ */
  function renderPhotoRotator(container, images, alt) {
    if (!container) return;
    if (container._rotationTimer) { clearInterval(container._rotationTimer); container._rotationTimer = null; }
    const list = (Array.isArray(images) ? images : images ? [images] : []).filter(Boolean);
    container.innerHTML = "";
    if (!list.length) return;
    list.forEach((src, i) => {
      const img = el("img", "photo-layer" + (i === 0 ? " is-active" : ""));
      img.src = src;
      img.alt = i === 0 ? (alt || "") : "";
      img.loading = i === 0 ? "eager" : "lazy";
      container.appendChild(img);
    });
    if (list.length > 1) startPhotoRotation(container);
  }
  function startPhotoRotation(container) {
    let idx = 0;
    container._rotationTimer = setInterval(() => {
      const layers = container.querySelectorAll(".photo-layer");
      if (layers.length < 2) return;
      layers[idx].classList.remove("is-active");
      idx = (idx + 1) % layers.length;
      layers[idx].classList.add("is-active");
    }, 4500);
  }

  function renderAbout(data, lang) {
    const sec = document.getElementById("a-propos");
    const cfg = (data.sections && data.sections.about) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("aboutEyebrow", textField(cfg.eyebrow, lang));
    setText("aboutTitle", textField(cfg.title, lang));
    setText("aboutLede", textField(cfg.lede, lang));

    const mainImg = document.getElementById("aboutPhotoMain");
    renderPhotoRotator(mainImg, cfg.photoMain, textField(cfg.photoAlt, lang));
    const insetImg = document.getElementById("aboutPhotoInset");
    const hasInset = Array.isArray(cfg.photoInset) ? cfg.photoInset.filter(Boolean).length > 0 : Boolean(cfg.photoInset);
    if (hasInset) renderPhotoRotator(insetImg, cfg.photoInset, "");
    const insetWrap = document.getElementById("aboutPhotoInsetWrap");
    if (insetWrap) insetWrap.hidden = !hasInset;

    const grid = document.getElementById("skillsGrid");
    clear(grid);
    (cfg.skills || []).filter((s) => s.enabled !== false).forEach((skill) => {
      const card = el("div", "skill-card reveal");
      card.appendChild(el("div", "skill-icon", icon(skill.icon) || icon("camera")));
      card.appendChild(el("h3", null, textField(skill.title, lang)));
      card.appendChild(el("p", null, textField(skill.desc, lang)));
      grid.appendChild(card);
    });
  }

  /* ============================================================================
     RENDU : CITATION
     ============================================================================ */
  function renderQuote(data, lang) {
    const sec = document.getElementById("citation");
    const cfg = (data.sections && data.sections.quote) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("quoteEyebrow", textField(cfg.eyebrow, lang));
    setText("quoteText", "\u201C" + textField(cfg.quote, lang) + "\u201D");
    setText("quoteAuthor", cfg.author || "");
    setText("quoteAuthorRole", textField(cfg.authorRole, lang));

    const mainImg = document.getElementById("quotePhotoMain");
    renderPhotoRotator(mainImg, cfg.photoMain, textField(cfg.photoAlt, lang));
    const insetImg = document.getElementById("quotePhotoInset");
    const hasInset = Array.isArray(cfg.photoInset) ? cfg.photoInset.filter(Boolean).length > 0 : Boolean(cfg.photoInset);
    if (hasInset) renderPhotoRotator(insetImg, cfg.photoInset, "");
    const insetWrap = document.getElementById("quotePhotoInsetWrap");
    if (insetWrap) insetWrap.hidden = !hasInset;
  }

  /* ============================================================================
     RENDU : BLOCS PERSONNALISÉS
     ============================================================================ */
  function renderCustomBlocks(data, lang) {
    const container = document.getElementById("customBlocksContainer");
    if (!container) return;
    clear(container);
    (data.customBlocks || []).filter((b) => b.enabled !== false).forEach((block) => {
      const section = el("section", "section reveal");
      const wrap = el("div", "container");
      if (block.image) {
        const img = el("img");
        img.src = block.image; img.alt = textField(block.imageAlt, lang);
        img.style.cssText = "max-width:640px;margin:0 auto 2rem;border-radius:var(--radius-lg);box-shadow:var(--shadow-md);display:block;";
        wrap.appendChild(img);
      }
      const head = el("div", "section-head center");
      head.appendChild(el("h2", null, textField(block.title, lang)));
      if (block.text) head.appendChild(el("p", "lede", textField(block.text, lang)));
      wrap.appendChild(head);
      if (block.buttonLabel && block.buttonHref) {
        const btnWrap = el("div"); btnWrap.style.textAlign = "center";
        const a = el("a", "btn btn-gold", textField(block.buttonLabel, lang));
        a.href = block.buttonHref;
        btnWrap.appendChild(a);
        wrap.appendChild(btnWrap);
      }
      if (block.showContactButtons) {
        const social = data.social || {};
        const row = el("div", "custom-block-contact-btns");
        if (social.whatsapp) {
          const a = el("a", "btn btn-whatsapp", t("block.contact.whatsapp", lang));
          a.href = social.whatsapp; a.target = "_blank"; a.rel = "noopener";
          row.appendChild(a);
        }
        if (social.phone) {
          const a = el("a", "btn btn-outline", t("block.contact.call", lang));
          a.href = "tel:" + social.phone;
          row.appendChild(a);
        }
        if (social.email) {
          const a = el("a", "btn btn-outline", t("block.contact.email", lang));
          a.href = "mailto:" + social.email;
          row.appendChild(a);
        }
        wrap.appendChild(row);
      }
      section.appendChild(wrap);
      container.appendChild(section);
    });
  }

  /* ============================================================================
     RENDU : TARIFS
     ============================================================================ */
  function renderPricing(data, lang) {
    const sec = document.getElementById("tarifs");
    const cfg = (data.sections && data.sections.pricing) || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("pricingEyebrow", textField(cfg.eyebrow, lang));
    setText("pricingTitle", textField(cfg.title, lang));
    setText("pricingLede", textField(cfg.lede, lang));
    setText("priceLabel", textField(cfg.priceLabel, lang));
    setText("priceNote", textField(cfg.priceNote, lang));
    setText("priceFxNote", textField(cfg.fxNote, lang));

    const cta = document.getElementById("priceCta");
    if (cta) { cta.textContent = textField(cfg.ctaLabel, lang); cta.href = (data.social && data.social.whatsapp) || "#"; }

    const figure = document.getElementById("priceFigure");
    if (figure) figure.setAttribute("data-xof", cfg.basePriceXOF || 15000);

    const list = document.getElementById("pricingList");
    clear(list);
    (cfg.bullets || []).filter((b) => b.enabled !== false).forEach((b) => {
      const li = el("li");
      li.appendChild(el("span", null, icon("check")));
      const textWrap = el("div");
      textWrap.appendChild(el("strong", null, textField(b.title, lang)));
      textWrap.appendChild(el("span", null, textField(b.desc, lang)));
      li.appendChild(textWrap);
      list.appendChild(li);
    });
  }

  /* ============================================================================
     RENDU : CONTACT
     ============================================================================ */
  function renderContact(data, lang) {
    const sec = document.getElementById("contact");
    const cfg = (data.sections && data.sections.contact) || {};
    const social = data.social || {};
    if (!sec) return;
    sec.hidden = cfg.enabled === false;
    if (cfg.enabled === false) return;

    setText("contactEyebrow", textField(cfg.eyebrow, lang));
    setText("contactTitle", textField(cfg.title, lang));
    setText("contactLede", textField(cfg.lede, lang));

    setText("contactWhatsappTitle", textField(cfg.whatsappTitle, lang));
    setText("contactWhatsappDesc", textField(cfg.whatsappDesc, lang));
    setText("contactWhatsappValue", social.whatsappDisplay || "");
    const waLink = document.getElementById("contactWhatsappLink"); if (waLink) waLink.href = social.whatsapp || "#";

    setText("contactCallTitle", textField(cfg.callTitle, lang));
    setText("contactCallDesc", textField(cfg.callDesc, lang));
    setText("contactCallValue", social.phoneDisplay || "");
    const callLink = document.getElementById("contactCallLink"); if (callLink) callLink.href = "tel:" + (social.phone || "");

    setText("contactEmailTitle", textField(cfg.emailTitle, lang));
    setText("contactEmailDesc", textField(cfg.emailDesc, lang));
    setText("contactEmailValue", social.email || "");
    const emailLink = document.getElementById("contactEmailLink"); if (emailLink) emailLink.href = "mailto:" + (social.email || "");

    setText("contactSocialsTitle", textField(cfg.socialsTitle, lang));
    const socialsRow = document.getElementById("contactSocialsRow");
    clear(socialsRow);
    [
      ["whatsapp", social.whatsapp], ["instagram", social.instagram],
      ["tiktok", social.tiktok], ["snapchat", social.snapchat],
    ].forEach(([name, href]) => {
      if (!href) return;
      const a = el("a", `social-btn ${name}`, icon(name) + '<span class="pulse-ring" aria-hidden="true"></span>');
      a.href = href; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", name);
      socialsRow.appendChild(a);
    });
  }

  /* ============================================================================
     RENDU : PIED DE PAGE
     ============================================================================ */
  function renderFooter(data, lang) {
    const cfg = data.footer || {};
    const social = data.social || {};
    setText("footerTagline", textField(cfg.tagline, lang));
    setText("footerNavTitle", textField(cfg.navTitle, lang));
    setText("footerContactTitle", textField(cfg.contactTitle, lang));
    setText("footerFollowTitle", textField(cfg.followTitle, lang));
    setText("footerRights", textField(cfg.rights, lang));
    setText("footerPoweredBy", data.meta ? data.meta.poweredBy : "EMPIRE DONKO");

    const logo = document.getElementById("footerLogo");
    if (logo && data.meta) logo.src = data.meta.logo || "";

    renderNavInto(document.getElementById("footerNavList"), data.nav, lang, false);

    const contactList = document.getElementById("footerContactList");
    clear(contactList);
    [
      [social.whatsappDisplay, social.whatsapp],
      [social.phoneDisplay, "tel:" + (social.phone || "")],
      [social.email, "mailto:" + (social.email || "")],
    ].forEach(([label, href]) => {
      if (!label) return;
      const li = el("li"); const a = el("a", null, label); a.href = href; li.appendChild(a); contactList.appendChild(li);
    });

    const followRow = document.getElementById("footerFollowRow");
    clear(followRow);
    [["whatsapp", social.whatsapp], ["instagram", social.instagram], ["tiktok", social.tiktok], ["snapchat", social.snapchat]].forEach(([name, href]) => {
      if (!href) return;
      const a = el("a", `social-btn social-btn-sm ${name}`, icon(name));
      a.href = href; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", name);
      followRow.appendChild(a);
    });
  }

  /* ============================================================================
     RENDU GLOBAL
     ============================================================================ */
  function renderAll() {
    if (!siteData) return;
    applyMetaTags(siteData, currentLang);
    renderNav(siteData, currentLang);
    renderHero(siteData, currentLang);
    renderPortfolio(siteData, currentLang);
    renderTikTok(siteData, currentLang);
    renderAbout(siteData, currentLang);
    renderQuote(siteData, currentLang);
    renderCustomBlocks(siteData, currentLang);
    renderPricing(siteData, currentLang);
    renderContact(siteData, currentLang);
    renderFooter(siteData, currentLang);

    initViewfinderFrames();
    initRevealOnScroll();
    initPortfolioFilters();
    initPortfolioVideos();
    initCurrencySwitch(siteData);
    initTikTokEmbed();
    initFooterYear();
    updatePreviewBanner();
  }

  /* ============================================================================
     INTERACTIONS
     ============================================================================ */
  function initLangSwitch() {
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });
  }
  function initThemeToggle() {
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => setTheme(currentTheme === "dark" ? "light" : "dark"));
    });
  }
  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let ticking = false;
    function update() { header.classList.toggle("is-scrolled", window.scrollY > 12); ticking = false; }
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }
  function closeMobileDrawer() {
    document.querySelector(".hamburger")?.classList.remove("is-open");
    document.querySelector(".mobile-drawer")?.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  function initMobileDrawer() {
    const toggle = document.querySelector(".hamburger");
    const drawer = document.querySelector(".mobile-drawer");
    if (!toggle || !drawer) return;
    toggle.addEventListener("click", () => {
      const willOpen = !drawer.classList.contains("is-open");
      toggle.classList.toggle("is-open", willOpen);
      drawer.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      document.body.style.overflow = willOpen ? "hidden" : "";
    });
  }
  function initViewfinderFrames() {
    document.querySelectorAll(".vf-frame").forEach((el2) => {
      if (el2.querySelector(".vf-c")) return;
      ["tl", "tr", "bl", "br"].forEach((pos) => {
        const span = document.createElement("span");
        span.className = `vf-c vf-${pos}`;
        span.setAttribute("aria-hidden", "true");
        el2.appendChild(span);
      });
    });
  }
  function initRevealOnScroll() {
    const items = document.querySelectorAll(".reveal:not(.is-visible), .portfolio-card:not(.is-visible)");
    if (!("IntersectionObserver" in window) || items.length === 0) {
      items.forEach((e) => e.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((e) => io.observe(e));
  }
  function initPortfolioFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".portfolio-card");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const filter = btn.getAttribute("data-filter");
        cards.forEach((card) => {
          const match = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("is-hidden-filter", !match);
        });
      });
    });
  }
  function initPortfolioVideos() {
    const canHover = window.matchMedia("(hover: hover)").matches;
    document.querySelectorAll(".pc-media").forEach((wrap) => {
      const video = wrap.querySelector("video");
      if (video && canHover) {
        wrap.addEventListener("mouseenter", () => { video.play().catch(() => {}); });
        wrap.addEventListener("mouseleave", () => { video.pause(); video.currentTime = 0; });
      }
      // Clic : TikTok => ouvre la vraie vidéo sur TikTok (nouvel onglet, nécessite internet).
      // Photo/vidéo locale => ouvre le lightbox en grand, sans quitter la page.
      wrap.addEventListener("click", () => {
        const { mediaType, mediaSrc, mediaTitle } = wrap.dataset;
        if (!mediaSrc) return;
        if (mediaType === "tiktok") {
          window.open(mediaSrc, "_blank", "noopener");
          return;
        }
        if (video) { video.pause(); }
        openMediaLightbox(mediaType, mediaSrc, mediaTitle || "");
      });
    });
  }

  /* ============================================================================
     LIGHTBOX MÉDIA (photos/vidéos du portfolio, en grand, sans quitter la page)
     ============================================================================ */
  function openMediaLightbox(type, src, title) {
    const lb = document.getElementById("mediaLightbox");
    const stage = document.getElementById("mediaLightboxStage");
    if (!lb || !stage || !src) return;
    clear(stage);
    if (type === "image") {
      const img = el("img");
      img.src = src;
      img.alt = title || "";
      stage.appendChild(img);
    } else {
      const video = el("video");
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("playsinline", ""); video.setAttribute("webkit-playsinline", "");
      stage.appendChild(video);
      video.play().catch(() => {});
    }
    lb.classList.add("is-visible");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeMediaLightbox() {
    const lb = document.getElementById("mediaLightbox");
    const stage = document.getElementById("mediaLightboxStage");
    if (!lb || !lb.classList.contains("is-visible")) return;
    lb.classList.remove("is-visible");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (stage) {
      const v = stage.querySelector("video");
      if (v) v.pause();
      clear(stage);
    }
  }
  function initMediaLightbox() {
    const lb = document.getElementById("mediaLightbox");
    if (!lb) return;
    const stage = document.getElementById("mediaLightboxStage");
    const closeBtn = document.getElementById("mediaLightboxClose");
    if (closeBtn) closeBtn.addEventListener("click", closeMediaLightbox);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeMediaLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMediaLightbox(); });
  }

  const FX_SYMBOLS = { XOF: { symbol: "FCFA", position: "after" }, EUR: { symbol: "€", position: "after" }, USD: { symbol: "$", position: "before" } };
  function formatAmount(xofValue, currency, fxRates, lang) {
    const rate = currency === "XOF" ? 1 : (fxRates && fxRates[currency]) || 0;
    const value = xofValue * rate;
    const rounded = currency === "XOF" ? Math.round(value) : Math.round(value * 10) / 10;
    const cfg = FX_SYMBOLS[currency] || FX_SYMBOLS.XOF;
    const formatted = rounded.toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: currency === "XOF" ? 0 : 1 });
    return cfg.position === "before" ? `${cfg.symbol}${formatted}` : `${formatted} ${cfg.symbol}`;
  }
  function initCurrencySwitch(data) {
    const buttons = document.querySelectorAll(".currency-switch button");
    const figure = document.getElementById("priceFigure");
    if (!buttons.length || !figure) return;
    const baseXof = parseFloat(figure.getAttribute("data-xof")) || 15000;
    const fx = (data.sections && data.sections.pricing && data.sections.pricing.fx) || {};
    function render(currency) {
      figure.textContent = formatAmount(baseXof, currency, fx, currentLang);
      buttons.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-currency") === currency));
    }
    buttons.forEach((btn) => { btn.onclick = () => render(btn.getAttribute("data-currency")); });
    render("XOF");
  }

  function initInstallPrompt() {
    const installBtns = document.querySelectorAll(".install-btn");
    const toast = document.getElementById("installToast");
    const acceptBtn = document.getElementById("installAccept");
    const dismissBtn = document.getElementById("installDismiss");
    const iosModal = document.getElementById("iosInstallModal");
    const iosClose = document.getElementById("iosInstallClose");
    let deferredPrompt = null;
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (isStandalone) return;
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    function showToast() { toast && toast.classList.add("is-visible"); }
    function hideToast() { toast && toast.classList.remove("is-visible"); }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault(); deferredPrompt = e;
      installBtns.forEach((b) => (b.hidden = false));
      showToast();
    });
    function triggerInstall() {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(() => { deferredPrompt = null; hideToast(); installBtns.forEach((b) => (b.hidden = true)); });
      } else if (isIOS && iosModal) { iosModal.classList.add("is-visible"); }
    }
    installBtns.forEach((b) => b.addEventListener("click", triggerInstall));
    if (acceptBtn) acceptBtn.addEventListener("click", triggerInstall);
    if (dismissBtn) dismissBtn.addEventListener("click", hideToast);
    if (iosClose) iosClose.addEventListener("click", () => iosModal.classList.remove("is-visible"));
    window.addEventListener("appinstalled", () => { installBtns.forEach((b) => (b.hidden = true)); hideToast(); });
    if (isIOS && !isStandalone) installBtns.forEach((b) => (b.hidden = false));
  }

  function initTikTokEmbed() {
    const section = document.getElementById("tiktokEmbedWrap");
    if (!section) return;
    function loadEmbedScript() {
      if (document.getElementById("tiktokEmbedScript") || !navigator.onLine) return;
      const script = document.createElement("script");
      script.id = "tiktokEmbedScript"; script.async = true; script.src = "https://www.tiktok.com/embed.js";
      document.body.appendChild(script);
    }
    if (!("IntersectionObserver" in window)) { loadEmbedScript(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { loadEmbedScript(); io.disconnect(); } });
    }, { rootMargin: "200px" });
    io.observe(section);
    window.addEventListener("online", loadEmbedScript);
  }

  function initOfflineBanner() {
    const banner = document.getElementById("offlineBanner");
    if (!banner) return;
    function update() {
      banner.textContent = t("offline.banner", currentLang);
      banner.classList.toggle("is-visible", !navigator.onLine);
    }
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
  }

  function updatePreviewBanner() {
    const banner = document.getElementById("previewBanner");
    if (!banner) return;
    banner.hidden = !usingPreview;
    if (usingPreview) {
      const textNode = banner.querySelector(".preview-text");
      if (textNode) textNode.textContent = t("preview.banner", currentLang);
      const exitBtn = banner.querySelector(".preview-exit");
      if (exitBtn) {
        exitBtn.textContent = t("preview.exit", currentLang);
        exitBtn.onclick = () => { store.remove(PREVIEW_KEY); window.location.reload(); };
      }
    }
  }

  function initFooterYear() {
    const e = document.getElementById("footerYear");
    if (e) e.textContent = new Date().getFullYear();
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", async () => {
      try {
        const reg = await navigator.serviceWorker.register("sw.js");
        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) showUpdateToast(reg);
          });
        });
      } catch (err) { console.warn("[SW] échec d'enregistrement :", err); }
    });
  }
  function showUpdateToast(registration) {
    const toast = document.getElementById("updateToast");
    const reloadBtn = document.getElementById("updateReload");
    if (!toast) return;
    const textNode = toast.querySelector(".update-text");
    if (textNode) textNode.textContent = t("update.toast", currentLang);
    if (reloadBtn) reloadBtn.textContent = t("update.reload", currentLang);
    toast.classList.add("is-visible");
    if (reloadBtn) reloadBtn.addEventListener("click", () => {
      if (registration.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    });
  }

  function applyStaticUiStrings() {
    document.querySelectorAll("[data-ui]").forEach((n) => { n.textContent = t(n.getAttribute("data-ui"), currentLang); });
    document.querySelectorAll("[data-ui-aria]").forEach((n) => { n.setAttribute("aria-label", t(n.getAttribute("data-ui-aria"), currentLang)); });
  }

  /* Permet à la fenêtre d'admin (onglet ou iframe) de déclencher un re-rendu
     instantané ici dès qu'elle modifie l'aperçu local. */
  window.addEventListener("storage", (e) => {
    if (e.key === PREVIEW_KEY || e.key === null) {
      loadData().then((data) => { siteData = data; renderAll(); applyStaticUiStrings(); });
    }
  });
  window.addEventListener("message", (e) => {
    if (e && e.data && e.data.type === "PV_PREVIEW_UPDATED") {
      loadData().then((data) => { siteData = data; renderAll(); applyStaticUiStrings(); });
    }
  });

  /* ============================================================================
     INITIALISATION
     ============================================================================ */
  document.addEventListener("DOMContentLoaded", async () => {
    initLangSwitch();
    initThemeToggle();
    initHeaderScroll();
    initMobileDrawer();
    initMediaLightbox();
    initInstallPrompt();
    initOfflineBanner();
    registerServiceWorker();

    try {
      siteData = await loadData();
      currentLang = detectInitialLang(siteData);
      currentTheme = detectInitialTheme(siteData);
      applyThemeTokens(siteData, currentTheme);
      applyStaticUiStrings();
      renderAll();
      const loader = document.getElementById("appLoader");
      if (loader) loader.classList.add("is-hidden");
    } catch (err) {
      console.error(err);
      const loader = document.getElementById("appLoader");
      if (loader) {
        loader.innerHTML = '<p style="max-width:32rem;text-align:center;padding:0 1.5rem;color:#fff;font-size:.95rem;line-height:1.6">' + t("data.error", currentLang) + '</p>';
      }
    }
  });
})();
