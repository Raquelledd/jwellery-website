/* ============================================================
   MELODY JEWELLERS — Interactive Frontend, Bilingual (ENG/ने) & WhatsApp Enquiry
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    bag: "melody_jewellers_bag_v1",
    wishlist: "melody_jewellers_wishlist_v1",
    checkout: "melody_jewellers_checkout_v1",
    lang: "melody_jewellers_lang_v1",
    adminContent: "melody_admin_content_v1"
  };

  let freeDeliveryThreshold = 20000;
  let adminTopics = null;

  /* ---------------- Admin / Database Content Loader ---------------- */
  // DB HOOK: Replace this localStorage read with an async fetch when connecting a database.
  function applyAdminOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.adminContent);
      if (!raw) return;
      const saved = JSON.parse(raw);

      if (Array.isArray(saved.heroSlides) && saved.heroSlides.length) {
        HERO_SLIDES.length = 0;
        saved.heroSlides.forEach((s) => HERO_SLIDES.push(s));
      }
      if (saved.heroSlidesNe && typeof saved.heroSlidesNe === "object") {
        Object.keys(saved.heroSlidesNe).forEach((k) => {
          HERO_SLIDES_NE[k] = saved.heroSlidesNe[k];
        });
      }
      if (saved.campaignBanner) {
        const cb = saved.campaignBanner;
        const campImg = document.querySelector(".campaign-media img");
        if (campImg && cb.image) campImg.src = cb.image;
        if (cb.en) {
          if (cb.en.title1) UI_I18N.en.campaign_title_1 = cb.en.title1;
          if (cb.en.title2) UI_I18N.en.campaign_title_2 = cb.en.title2;
          if (cb.en.copy) UI_I18N.en.campaign_copy = cb.en.copy;
          if (cb.en.cta) UI_I18N.en.campaign_cta = cb.en.cta;
        }
        if (cb.ne) {
          if (cb.ne.title1) UI_I18N.ne.campaign_title_1 = cb.ne.title1;
          if (cb.ne.title2) UI_I18N.ne.campaign_title_2 = cb.ne.title2;
          if (cb.ne.copy) UI_I18N.ne.campaign_copy = cb.ne.copy;
          if (cb.ne.cta) UI_I18N.ne.campaign_cta = cb.ne.cta;
        }
      }
      if (Array.isArray(saved.products) && saved.products.length) {
        PRODUCTS.length = 0;
        saved.products.forEach((p) => PRODUCTS.push(p));
      }
      if (saved.productsNe && typeof saved.productsNe === "object") {
        Object.keys(PRODUCTS_NE).forEach((k) => delete PRODUCTS_NE[k]);
        Object.keys(saved.productsNe).forEach((k) => {
          PRODUCTS_NE[k] = saved.productsNe[k];
        });
      }
      if (saved.boutique) {
        const b = saved.boutique;
        if (typeof b.freeDeliveryThreshold === "number") {
          freeDeliveryThreshold = b.freeDeliveryThreshold;
        }
        if (b.en) {
          const mapEn = {
            concierge_eyebrow: b.en.eyebrow, concierge_title_1: b.en.title1, concierge_title_2: b.en.title2, concierge_subtitle: b.en.subtitle,
            service_1_title: b.en.s1Title, service_1_desc: b.en.s1Desc, service_1_meta: b.en.s1Meta,
            service_2_title: b.en.s2Title, service_2_desc: b.en.s2Desc, service_2_meta: b.en.s2Meta,
            service_3_title: b.en.s3Title, service_3_desc: b.en.s3Desc
          };
          Object.entries(mapEn).forEach(([k, v]) => { if (v) UI_I18N.en[k] = v; });
        }
        if (b.ne) {
          const mapNe = {
            concierge_eyebrow: b.ne.eyebrow, concierge_title_1: b.ne.title1, concierge_title_2: b.ne.title2, concierge_subtitle: b.ne.subtitle,
            service_1_title: b.ne.s1Title, service_1_desc: b.ne.s1Desc, service_1_meta: b.ne.s1Meta,
            service_2_title: b.ne.s2Title, service_2_desc: b.ne.s2Desc, service_2_meta: b.ne.s2Meta,
            service_3_title: b.ne.s3Title, service_3_desc: b.ne.s3Desc
          };
          Object.entries(mapNe).forEach(([k, v]) => { if (v) UI_I18N.ne[k] = v; });
        }
        if (Array.isArray(b.topics) && b.topics.length) {
          adminTopics = b.topics;
        }
      }
    } catch {
      // Ignore malformed admin cache and keep built-in defaults
    }
  }

  function refreshEnquiryTopics() {
    if (!adminTopics) return;
    const topicSelect = document.getElementById("enqTopic");
    if (!topicSelect) return;
    const prevIdx = topicSelect.selectedIndex;
    topicSelect.innerHTML = adminTopics
      .map((tp) => {
        const label = state.lang === "ne" ? (tp.ne || tp.en) : tp.en;
        return `<option value="${escapeHtml(tp.en)}">${escapeHtml(label)}</option>`;
      })
      .join("");
    if (prevIdx >= 0 && prevIdx < adminTopics.length) topicSelect.selectedIndex = prevIdx;
  }

  const state = {
    lang: loadLang(),
    heroIndex: 0,
    heroTimer: null,
    spotlightIndex: 0,
    spotlightSize: "",
    activeFilter: "all",
    searchQuery: "",
    sortBy: "featured",
    modalProductId: null,
    modalImgIndex: 0,
    modalSize: "",
    bag: loadJSON(STORAGE_KEYS.bag, []),
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
    checkout: loadJSON(STORAGE_KEYS.checkout, { name: "", phone: "", address: "" })
  };

  /* ---------------- Utilities & i18n ---------------- */
  function loadLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === "ne" ? "ne" : "en";
    } catch {
      return "en";
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues
    }
  }

  function t(key) {
    return (UI_I18N[state.lang] && UI_I18N[state.lang][key]) || UI_I18N.en[key] || key;
  }

  function locProduct(p) {
    if (!p) return null;
    if (state.lang !== "ne") {
      return {
        ...p,
        locName: p.name,
        locCategory: p.category.charAt(0).toUpperCase() + p.category.slice(1),
        locCollection: p.collection,
        locBadge: p.badge,
        locShortDesc: p.shortDesc,
        locDescription: p.description,
        locSpecs: p.specs
      };
    }
    const ne = PRODUCTS_NE[p.id] || {};
    return {
      ...p,
      locName: ne.name || p.name,
      locCategory: CATEGORY_LABELS_NE[p.category] || p.category,
      locCollection: COLLECTION_LABELS_NE[p.collection] || p.collection,
      locBadge: ne.badge || p.badge,
      locShortDesc: ne.shortDesc || p.shortDesc,
      locDescription: ne.description || p.description,
      locSpecs: ne.specs || p.specs
    };
  }

  function locSlide(slide) {
    if (state.lang !== "ne") return slide;
    const ne = HERO_SLIDES_NE[slide.id] || {};
    return {
      ...slide,
      title: ne.title || slide.title,
      description: ne.description || slide.description,
      ctaLabel: ne.ctaLabel || slide.ctaLabel
    };
  }

  function formatPrice(amount) {
    const symbol = t("currency") || STORE_CONFIG.currencySymbol;
    return `${symbol} ${Number(amount).toLocaleString("en-IN")}`;
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(message)}`;
  }

  function itemEnquiryMessage(product, selectedSize) {
    const lp = locProduct(product);
    const size = selectedSize || product.defaultSize || product.sizes[0] || "Standard";
    if (state.lang === "ne") {
      return [
        `नमस्ते ${t("brand_name")}! म यस गहनाको बारेमा सोधपुछ गर्न चाहन्छु:`,
        `• गहना: ${lp.locName} (${product.sku})`,
        `• Size/विकल्प: ${size}`,
        `• मूल्य: ${formatPrice(product.price)}`,
        `कृपया उपलब्धता र Delivery जानकारी दिनुहोस्।`
      ].join("\n");
    }
    return [
      `Hello ${STORE_CONFIG.brandName}! I'd like to enquire about:`,
      `• Item: ${product.name} (${product.sku})`,
      `• Size/Option: ${size}`,
      `• Price: ${formatPrice(product.price)}`,
      `Please confirm availability & delivery details.`
    ].join("\n");
  }

  function generalEnquiryMessage() {
    if (state.lang === "ne") {
      return `नमस्ते ${t("brand_name")}! म तपाईंहरूको गहना Collection र उपलब्धता बारे जानकारी लिन चाहन्छु।`;
    }
    return `Hello ${STORE_CONFIG.brandName}! I'd like to explore your jewellery collection and check availability.`;
  }

  function bagEnquiryMessage() {
    if (!state.bag.length) return generalEnquiryMessage();
    let total = 0;
    const lines = state.bag
      .map((entry, idx) => {
        const p = getProduct(entry.id);
        if (!p) return "";
        const lp = locProduct(p);
        const sub = p.price * entry.qty;
        total += sub;
        return `${idx + 1}. ${lp.locName} (${p.sku}) – ${entry.size} × ${entry.qty} – ${formatPrice(sub)}`;
      })
      .filter(Boolean);

    const deliveryNote = total >= freeDeliveryThreshold ? t("delivery_free") : t("delivery_confirm");
    const cName = (state.checkout.name || "").trim();
    const cPhone = (state.checkout.phone || "").trim();
    const cAddr = (state.checkout.address || "").trim();

    if (state.lang === "ne") {
      const msg = [
        `नमस्ते ${t("brand_name")}! म यी गहनाहरू Order / किन्न चाहन्छु:`,
        ...lines,
        `Delivery: ${deliveryNote}`,
        `जम्मा: ${formatPrice(total)}`
      ];
      if (cName) msg.push(`नाम: ${cName}`);
      if (cPhone) msg.push(`फोन: ${cPhone}`);
      if (cAddr) msg.push(`ठेगाना: ${cAddr}`);
      msg.push(`कृपया Order र Payment / Delivery विवरण Confirm गर्नुहोस्।`);
      return msg.join("\n");
    }

    const msg = [
      `Hello ${STORE_CONFIG.brandName}! I would like to buy / order:`,
      ...lines,
      `Delivery: ${deliveryNote}`,
      `Total: ${formatPrice(total)}`
    ];
    if (cName) msg.push(`Name: ${cName}`);
    if (cPhone) msg.push(`Phone: ${cPhone}`);
    if (cAddr) msg.push(`Address: ${cAddr}`);
    msg.push(`Please confirm my order, payment & delivery details.`);
    return msg.join("\n");
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getSpotlightProduct() {
    return PRODUCTS.find((p) => p.isSpotlight) || PRODUCTS[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function waIconSvg(size = 15) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.25-4.8-4.18-4.95-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.41-.07.65.49.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>`;
  }

  function heartIconSvg(size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast(successMsg);
    }
  }

  /* ---------------- Static Text & Language Switch ---------------- */
  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key) el.placeholder = t(key);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLanguage(lang, showNotice = true) {
    const next = lang === "ne" ? "ne" : "en";
    if (next === state.lang && showNotice) return;
    state.lang = next;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, next);
    } catch {
      // ignore storage errors
    }

    applyStaticTranslations();
    initStaticLinks();
    renderHeroCarousel();
    renderHeroFeatured();
    renderLookbookFour();
    renderSpotlight();
    renderCatalog();
    renderBagDrawer();
    renderWishlistDrawer();
    refreshEnquiryTopics();
    refreshEnquiryItemOptions();
    if (window._updateEnquiryPreview) window._updateEnquiryPreview();
    if (state.modalProductId) renderProductModal();
    if (!document.getElementById("searchModal").hidden) {
      const q = document.getElementById("globalSearchInput")?.value || "";
      renderGlobalSearchResults(q);
    }
    if (showNotice) showToast(t("toast_lang_switched"));
  }

  /* ---------------- Static WhatsApp Links ---------------- */
  function initStaticLinks() {
    const defaultWa = buildWhatsAppUrl(generalEnquiryMessage());
    const ids = ["topWhatsappLink", "contactWaLink", "footerWaLink", "floatingWaBtn", "mobileWaLink"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWa;
    });

    if (STORE_CONFIG.instagramUrl) {
      ["contactIgLink", "footerIgLink", "mobileIgLink"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = STORE_CONFIG.instagramUrl;
      });
    }

    const sizeGuideWa = document.getElementById("sizeGuideWaLink");
    if (sizeGuideWa) {
      const msg =
        state.lang === "ne"
          ? `नमस्ते ${t("brand_name")}! कृपया मलाई सही औँठी/बालाको Size छान्न मद्दत गर्नुहोस्।`
          : `Hello ${STORE_CONFIG.brandName}! Could you help me find the right ring/bracelet size?`;
      sizeGuideWa.href = buildWhatsAppUrl(msg);
    }
  }

  /* ---------------- Hero Carousel ---------------- */
  function renderHeroCarousel() {
    const track = document.getElementById("heroSlideTrack");
    const dots = document.getElementById("heroDots");
    if (!track || !dots) return;

    track.innerHTML = HERO_SLIDES.map((rawSlide, i) => {
      const slide = locSlide(rawSlide);
      return `
      <article class="hero-slide ${i === state.heroIndex ? "active" : ""}" data-slide="${i}">
        <img src="${slide.image}" alt="${escapeHtml(slide.title)}" />
        <div class="hero-slide-content">
          <h2 class="hero-slide-title">${escapeHtml(slide.title)}</h2>
          <p class="hero-slide-desc">${escapeHtml(slide.description)}</p>
          <a href="#catalog" class="hero-slide-cta" data-filter-link="${slide.filter}">${escapeHtml(slide.ctaLabel)}</a>
        </div>
      </article>`;
    }).join("");

    dots.innerHTML = HERO_SLIDES.map(
      (_, i) =>
        `<button class="hero-dot ${i === state.heroIndex ? "active" : ""}" data-hero-dot="${i}" aria-label="Show slide ${i + 1}" role="tab" aria-selected="${i === state.heroIndex}"></button>`
    ).join("");
  }

  function setHeroSlide(index) {
    state.heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    document.querySelectorAll(".hero-slide").forEach((el, i) => {
      el.classList.toggle("active", i === state.heroIndex);
    });
    document.querySelectorAll(".hero-dot").forEach((el, i) => {
      el.classList.toggle("active", i === state.heroIndex);
      el.setAttribute("aria-selected", String(i === state.heroIndex));
    });
  }

  function startHeroAutoplay() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => setHeroSlide(state.heroIndex + 1), 6500);
  }

  /* ---------------- Panel 1 Featured Pair & 4-Col Row ---------------- */
  function renderHeroFeatured() {
    const pair = document.getElementById("heroFeaturedPair");
    if (!pair) return;
    const items = PRODUCTS.filter((p) => p.featuredHero).slice(0, 2);

    pair.innerHTML = items
      .map((p) => {
        const lp = locProduct(p);
        const saved = state.wishlist.includes(p.id);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <article class="featured-card" data-open-product="${p.id}">
          <div class="featured-card-media">
            <img src="${p.image}" alt="${escapeHtml(lp.locName)}" />
            <button type="button" class="card-wishlist-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="${escapeHtml(lp.locName)}" aria-pressed="${saved}">
              ${heartIconSvg(16)}
            </button>
          </div>
          <div class="featured-card-body">
            <h3 class="featured-card-title">${escapeHtml(lp.locName)}</h3>
            <p class="featured-card-desc">${escapeHtml(lp.locShortDesc)}</p>
            <div class="featured-card-foot">
              <span class="price-text">${formatPrice(p.price)}</span>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm" data-stop-card="true" title="${escapeHtml(t("wa_enquiry_btn"))}">
                ${waIconSvg(14)} ${escapeHtml(t("enquire_short"))}
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderLookbookFour() {
    const grid = document.getElementById("showcaseFourGrid");
    if (!grid) return;
    const items = PRODUCTS.filter((p) => p.lookbookFour).slice(0, 4);

    grid.innerHTML = items
      .map((p) => {
        const lp = locProduct(p);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <article class="mini-card" data-open-product="${p.id}">
          <div class="mini-card-media">
            <img src="${p.image}" alt="${escapeHtml(lp.locName)}" loading="lazy" />
          </div>
          <div class="mini-card-footer">
            <h3 class="mini-card-title">${escapeHtml(lp.locName)}</h3>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="mini-wa-btn" data-stop-card="true" aria-label="${escapeHtml(t("wa_enquiry_btn"))} - ${escapeHtml(lp.locName)}" title="${escapeHtml(t("wa_enquiry_btn"))}">
              ${waIconSvg(15)}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  /* ---------------- Panel 3 Spotlight Split Section ---------------- */
  function renderSpotlight() {
    const p = getSpotlightProduct();
    const lp = locProduct(p);
    if (!state.spotlightSize) {
      state.spotlightSize = p.defaultSize || p.sizes[0];
    }

    const mainImg = document.getElementById("spotlightMainImg");
    const thumbs = document.getElementById("spotlightThumbs");
    const info = document.getElementById("spotlightInfo");
    if (!mainImg || !thumbs || !info) return;

    mainImg.src = p.gallery[state.spotlightIndex] || p.image;
    mainImg.alt = `${lp.locName} ${state.spotlightIndex + 1}`;

    thumbs.innerHTML = p.gallery
      .map(
        (src, idx) => `
      <button type="button" class="thumb-btn ${idx === state.spotlightIndex ? "active" : ""}" data-spot-thumb="${idx}" aria-label="View image ${idx + 1}">
        <img src="${src}" alt="${escapeHtml(lp.locName)} ${idx + 1}" />
      </button>`
      )
      .join("");

    const saved = state.wishlist.includes(p.id);
    const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p, state.spotlightSize));
    const skuNote =
      state.lang === "ne"
        ? `SKU: ${p.sku} • स्वचालित WhatsApp सन्देशमा तपाईंले छानेको Size (${state.spotlightSize}) स्वतः समावेश हुन्छ।`
        : `SKU: ${p.sku} • Automated WhatsApp enquiry pre-fills your selected size (${state.spotlightSize}).`;

    info.innerHTML = `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#catalog">${escapeHtml(t("breadcrumb_collections"))}</a>
        <span>›</span>
        <span>${escapeHtml(lp.locCollection)}</span>
        <span>›</span>
        <span>${escapeHtml(lp.locCategory)}</span>
      </nav>

      <div class="detail-header-row">
        <h2 class="detail-title">${escapeHtml(lp.locName)}</h2>
        <button type="button" class="wishlist-circle-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="${escapeHtml(lp.locName)}">
          ${heartIconSvg(18)}
        </button>
      </div>

      <p class="detail-desc">${escapeHtml(lp.locDescription)}</p>

      <div class="size-section">
        <div class="size-label-row">
          <span>${escapeHtml(t("size_label"))}</span>
          <button type="button" class="text-link-btn" data-open-size-guide="true">${escapeHtml(t("whats_my_size"))}</button>
        </div>
        <div class="size-pills">
          ${p.sizes
            .map(
              (sz) => `
            <button type="button" class="size-pill ${sz === state.spotlightSize ? "active" : ""}" data-spot-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
            )
            .join("")}
        </div>
      </div>

      <table class="spec-table">
        <tbody>
          ${Object.entries(lp.locSpecs)
            .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
            .join("")}
        </tbody>
      </table>

      <div class="detail-sku-note">${escapeHtml(skuNote)}</div>

      <div class="detail-action-bar">
        <div class="detail-price-wrap">
          <span class="detail-price">${formatPrice(p.price)}</span>
          ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
        </div>
        <div class="detail-buttons">
          <button type="button" class="btn-pill btn-outline" data-add-bag="${p.id}" data-bag-size="${escapeHtml(state.spotlightSize)}">${escapeHtml(t("add_to_bag"))}</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid">
            ${waIconSvg(16)} ${escapeHtml(t("wa_enquiry_btn"))}
          </a>
        </div>
      </div>
    `;
  }

  /* ---------------- Panel 4 Complete Product Catalog ---------------- */
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const lp = locProduct(p);
      const ne = PRODUCTS_NE[p.id] || {};
      const matchesFilter =
        state.activeFilter === "all" ||
        (state.activeFilter === "bestseller" && p.isBestseller) ||
        (state.activeFilter === "offers" && p.isOffer) ||
        p.category === state.activeFilter;

      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (ne.name || "").toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        lp.locCategory.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        (ne.shortDesc || "").toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });

    if (state.sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sortBy === "name") {
      list = [...list].sort((a, b) => locProduct(a).locName.localeCompare(locProduct(b).locName));
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const meta = document.getElementById("resultsMeta");
    if (!grid || !meta) return;

    const list = getFilteredProducts();
    meta.textContent =
      state.lang === "ne"
        ? `जम्मा ${PRODUCTS.length} मध्ये ${list.length} गहनाहरू देखाइँदै`
        : `Showing ${list.length} of ${PRODUCTS.length} creations`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t("empty_title"))}</h3>
          <p>${escapeHtml(t("empty_desc"))}</p>
          <button type="button" class="btn-pill btn-dark btn-sm" id="resetCatalogBtn" style="margin-top:14px;">${escapeHtml(t("show_all_btn"))}</button>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const lp = locProduct(p);
        const saved = state.wishlist.includes(p.id);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        const specEntries = Object.values(lp.locSpecs);
        const specChip = specEntries[0] || lp.locCollection;

        return `
        <article class="product-card">
          <div class="product-media" data-open-product="${p.id}">
            <img src="${p.image}" alt="${escapeHtml(lp.locName)}" loading="lazy" />
            ${
              lp.locBadge
                ? `<span class="card-badge ${p.isOffer ? "offer" : ""}">${escapeHtml(lp.locBadge)}</span>`
                : ""
            }
            <button type="button" class="card-wishlist-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="${escapeHtml(lp.locName)}" aria-pressed="${saved}">
              ${heartIconSvg(16)}
            </button>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span>${escapeHtml(lp.locCategory)}</span>
              <span>${escapeHtml(lp.locCollection)}</span>
            </div>

            <h3 class="product-title" data-open-product="${p.id}">${escapeHtml(lp.locName)}</h3>
            <p class="product-desc">${escapeHtml(lp.locShortDesc)}</p>
            <span class="product-spec-chip">${escapeHtml(specChip)}</span>

            <div class="product-price-row">
              <div class="card-price-group">
                <span class="product-price">${formatPrice(p.price)}</span>
                ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
              </div>
              <span class="product-sku">${escapeHtml(p.sku)}</span>
            </div>

            <div class="product-actions">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid btn-sm">
                ${waIconSvg(14)} ${escapeHtml(t("wa_enquiry_btn"))}
              </a>
              <button type="button" class="btn-pill btn-outline btn-sm" data-add-bag="${p.id}" title="${escapeHtml(t("add_to_bag"))}">
                ${escapeHtml(t("add_bag_short"))}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function applyFilter(filterKey, scrollToSection = false) {
    state.activeFilter = filterKey;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const active = pill.dataset.filter === filterKey;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    renderCatalog();
    if (scrollToSection) {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* ---------------- Product Detail Modal ---------------- */
  function openProductModal(id) {
    const p = getProduct(id);
    if (!p) return;
    state.modalProductId = id;
    state.modalImgIndex = 0;
    state.modalSize = p.defaultSize || p.sizes[0];
    renderProductModal();
    document.getElementById("productModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    document.getElementById("productModal").hidden = true;
    state.modalProductId = null;
    document.body.style.overflow = "";
  }

  function renderProductModal() {
    const p = getProduct(state.modalProductId);
    const container = document.getElementById("productModalContent");
    if (!p || !container) return;

    const lp = locProduct(p);
    const saved = state.wishlist.includes(p.id);
    const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p, state.modalSize));
    const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
    const modalNote =
      state.lang === "ne"
        ? `स्वचालित WhatsApp सन्देशमा गहना, SKU, Size र मूल्य स्वतः समावेश हुन्छ।`
        : `Automated WhatsApp enquiry includes item, SKU, size &amp; price.`;

    container.innerHTML = `
      <div class="spotlight-gallery">
        <div class="spotlight-main-frame">
          <img src="${gallery[state.modalImgIndex] || p.image}" alt="${escapeHtml(lp.locName)}" />
          ${
            gallery.length > 1
              ? `
            <button type="button" class="carousel-arrow prev" data-modal-nav="-1" aria-label="Previous image">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="11 18 5 12 11 6"></polyline></svg>
            </button>
            <button type="button" class="carousel-arrow next" data-modal-nav="1" aria-label="Next image">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="13 6 19 12 13 18"></polyline></svg>
            </button>`
              : ""
          }
        </div>
        ${
          gallery.length > 1
            ? `<div class="spotlight-thumbs">
                ${gallery
                  .map(
                    (src, idx) => `
                  <button type="button" class="thumb-btn ${idx === state.modalImgIndex ? "active" : ""}" data-modal-thumb="${idx}">
                    <img src="${src}" alt="${escapeHtml(lp.locName)} ${idx + 1}" />
                  </button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>

      <div class="spotlight-info">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <span>${escapeHtml(lp.locCollection)}</span>
          <span>›</span>
          <span>${escapeHtml(lp.locCategory)}</span>
          <span>›</span>
          <span>${escapeHtml(p.sku)}</span>
        </nav>

        <div class="detail-header-row">
          <h2 class="detail-title">${escapeHtml(lp.locName)}</h2>
          <button type="button" class="wishlist-circle-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="${escapeHtml(lp.locName)}">
            ${heartIconSvg(18)}
          </button>
        </div>

        <p class="detail-desc">${escapeHtml(lp.locDescription)}</p>

        <div class="size-section">
          <div class="size-label-row">
            <span>${escapeHtml(t("size_option_label"))}</span>
            <button type="button" class="text-link-btn" data-open-size-guide="true">${escapeHtml(t("whats_my_size"))}</button>
          </div>
          <div class="size-pills">
            ${p.sizes
              .map(
                (sz) => `
              <button type="button" class="size-pill ${sz === state.modalSize ? "active" : ""}" data-modal-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
              )
              .join("")}
          </div>
        </div>

        <table class="spec-table">
          <tbody>
            ${Object.entries(lp.locSpecs)
              .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
              .join("")}
          </tbody>
        </table>

        <div class="detail-sku-note">${modalNote}</div>

        <div class="detail-action-bar">
          <div class="detail-price-wrap">
            <span class="detail-price">${formatPrice(p.price)}</span>
            ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
          </div>
          <div class="detail-buttons">
            <button type="button" class="btn-pill btn-outline" data-add-bag="${p.id}" data-bag-size="${escapeHtml(state.modalSize)}">${escapeHtml(t("add_to_bag"))}</button>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid">
              ${waIconSvg(16)} ${escapeHtml(t("wa_enquire_full"))}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- Enquiry Bag & Wishlist ---------------- */
  function updateBadges() {
    const bagCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
    const wishCount = state.wishlist.length;

    const bagBadge = document.getElementById("bagCount");
    const wishBadge = document.getElementById("wishlistCount");
    const wishBtn = document.getElementById("wishlistOpenBtn");
    const bagBtn = document.getElementById("bagOpenBtn");

    if (bagBadge) {
      bagBadge.textContent = bagCount;
      bagBadge.hidden = bagCount === 0;
    }
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.hidden = wishCount === 0;
    }
    if (wishBtn) {
      wishBtn.classList.toggle("has-items", wishCount > 0);
    }
    if (bagBtn) {
      bagBtn.classList.toggle("has-items", bagCount > 0);
    }
  }

  function addToBag(id, sizeOverride) {
    const p = getProduct(id);
    if (!p) return;
    const lp = locProduct(p);
    const size = sizeOverride || p.defaultSize || p.sizes[0] || "Standard";
    const existing = state.bag.find((item) => item.id === id && item.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ id, size, qty: 1 });
    }
    saveJSON(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
    showToast(
      state.lang === "ne"
        ? `${lp.locName} (${size}) Cart मा थपियो`
        : `${p.name} (${size}) added to Cart`
    );
  }

  function moveAllWishlistToCart() {
    if (!state.wishlist.length) return;
    let added = 0;
    state.wishlist.forEach((id) => {
      const p = getProduct(id);
      if (!p) return;
      const size = p.defaultSize || p.sizes[0] || "Standard";
      const existing = state.bag.find((item) => item.id === id && item.size === size);
      if (!existing) {
        state.bag.push({ id, size, qty: 1 });
        added += 1;
      }
    });
    saveJSON(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
    closeDrawer("wishlistDrawer", "wishlistBackdrop");
    openDrawer("bagDrawer", "bagBackdrop");
    showToast(
      state.lang === "ne"
        ? added
          ? `${added} गहना Wishlist बाट Cart मा थपियो`
          : `Wishlist का सबै गहना पहिले नै Cart मा छन्`
        : added
          ? `${added} item(s) moved to Cart`
          : `All wishlist items are already in your Cart`
    );
  }

  function clearCart() {
    if (!state.bag.length) return;
    state.bag = [];
    saveJSON(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
    showToast(state.lang === "ne" ? "Cart खाली गरियो" : "Cart cleared");
  }

  function toggleWishlist(id) {
    const p = getProduct(id);
    if (!p) return;
    const lp = locProduct(p);
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((x) => x !== id);
      showToast(
        state.lang === "ne"
          ? `${lp.locName} Wishlist बाट हटाइयो`
          : `Removed ${p.name} from Wishlist`
      );
    } else {
      state.wishlist.push(id);
      showToast(
        state.lang === "ne"
          ? `${lp.locName} Wishlist मा Save भयो`
          : `Saved ${p.name} to Wishlist`
      );
    }
    saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
    updateBadges();
    renderHeroFeatured();
    renderCatalog();
    renderSpotlight();
    if (state.modalProductId) renderProductModal();
    renderWishlistDrawer();
  }

  function renderBagDrawer() {
    const body = document.getElementById("bagItems");
    const foot = document.getElementById("bagFooter");
    const sub = document.getElementById("bagSubCount");
    if (!body || !foot || !sub) return;

    const count = state.bag.reduce((sum, x) => sum + x.qty, 0);
    sub.textContent =
      state.lang === "ne"
        ? `${count} गहना Cart मा`
        : `${count} ${count === 1 ? "item" : "items"} in cart`;

    if (!state.bag.length) {
      body.innerHTML = `<div class="drawer-empty">${t("bag_empty_html")}</div>`;
      foot.innerHTML = "";
      foot.hidden = true;
      return;
    }

    let total = 0;
    body.innerHTML = state.bag
      .map((entry, idx) => {
        const p = getProduct(entry.id);
        if (!p) return "";
        const lp = locProduct(p);
        total += p.price * entry.qty;
        return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${escapeHtml(lp.locName)}" />
          <div>
            <div class="drawer-item-title">${escapeHtml(lp.locName)}</div>
            <div class="drawer-item-meta">${escapeHtml(p.sku)} • ${escapeHtml(entry.size)} • ${formatPrice(p.price)}</div>
            <div class="drawer-item-controls">
              <div class="qty-stepper">
                <button type="button" data-bag-qty="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-bag-qty="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="text-link-btn" data-bag-remove="${idx}">${escapeHtml(t("remove_btn"))}</button>
            </div>
          </div>
        </div>`;
      })
      .join("");

    const isFreeShip = total >= freeDeliveryThreshold;
    const waUrl = buildWhatsAppUrl(bagEnquiryMessage());
    foot.hidden = false;
    foot.innerHTML = `
      <div class="checkout-fields">
        <input type="text" id="checkoutName" placeholder="${escapeHtml(t("checkout_name_ph"))}" value="${escapeHtml(state.checkout.name || "")}" maxlength="60" />
        <input type="tel" id="checkoutPhone" placeholder="${escapeHtml(t("checkout_phone_ph"))}" value="${escapeHtml(state.checkout.phone || "")}" maxlength="25" />
        <input type="text" id="checkoutAddress" class="full-span" placeholder="${escapeHtml(t("checkout_address_ph"))}" value="${escapeHtml(state.checkout.address || "")}" maxlength="120" />
      </div>
      <div class="drawer-summary-line ${isFreeShip ? "free-ship" : ""}">
        <span>${escapeHtml(t("delivery_label"))}</span>
        <span>${escapeHtml(isFreeShip ? t("delivery_free") : t("delivery_confirm"))}</span>
      </div>
      <div class="drawer-total-row">
        <span class="drawer-total-label">${escapeHtml(t("estimated_total"))}</span>
        <span class="drawer-total-value">${formatPrice(total)}</span>
      </div>
      <a id="cartBuyWaLink" href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid btn-full" style="margin-bottom:8px;">
        ${waIconSvg(16)} ${escapeHtml(t("send_bag_wa"))}
      </a>
      <div class="drawer-secondary-actions">
        <button type="button" class="btn-pill btn-outline btn-sm" id="copyBagMessageBtn">${escapeHtml(t("copy_bag_msg"))}</button>
        <button type="button" class="btn-danger-ghost" id="clearCartBtn">${escapeHtml(t("clear_cart_btn"))}</button>
      </div>
    `;

    // Live-sync checkout fields into localStorage and WhatsApp buy link
    ["checkoutName", "checkoutPhone", "checkoutAddress"].forEach((fieldId) => {
      document.getElementById(fieldId)?.addEventListener("input", () => {
        state.checkout = {
          name: document.getElementById("checkoutName")?.value || "",
          phone: document.getElementById("checkoutPhone")?.value || "",
          address: document.getElementById("checkoutAddress")?.value || ""
        };
        saveJSON(STORAGE_KEYS.checkout, state.checkout);
        const link = document.getElementById("cartBuyWaLink");
        if (link) link.href = buildWhatsAppUrl(bagEnquiryMessage());
      });
    });
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("wishlistItems");
    const foot = document.getElementById("wishlistFooter");
    const sub = document.getElementById("wishlistSubCount");
    if (!body || !sub) return;

    sub.textContent =
      state.lang === "ne"
        ? `${state.wishlist.length} Save गरिएको`
        : `${state.wishlist.length} saved`;

    if (!state.wishlist.length) {
      body.innerHTML = `<div class="drawer-empty">${t("wish_empty_html")}</div>`;
      if (foot) {
        foot.innerHTML = "";
        foot.hidden = true;
      }
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return "";
        const lp = locProduct(p);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${escapeHtml(lp.locName)}" />
          <div>
            <div class="drawer-item-title">${escapeHtml(lp.locName)}</div>
            <div class="drawer-item-meta">${formatPrice(p.price)} • ${escapeHtml(p.sku)}</div>
            <div class="drawer-item-controls" style="flex-wrap:wrap;">
              <button type="button" class="btn-pill btn-dark btn-sm" data-add-bag="${p.id}">${escapeHtml(t("add_bag_short"))}</button>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm">
                ${waIconSvg(12)} ${escapeHtml(t("enquire_short"))}
              </a>
              <button type="button" class="text-link-btn" data-toggle-wishlist="${p.id}">${escapeHtml(t("remove_btn"))}</button>
            </div>
          </div>
        </div>`;
      })
      .join("");

    if (foot) {
      foot.hidden = false;
      foot.innerHTML = `
        <button type="button" class="btn-pill btn-dark btn-full" id="moveAllWishlistBtn">
          ${escapeHtml(t("move_all_cart_btn"))}
        </button>
      `;
    }
  }

  /* ---------------- Drawer Helpers ---------------- */
  function openDrawer(drawerId, backdropId) {
    document.getElementById(drawerId).hidden = false;
    document.getElementById(backdropId).hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer(drawerId, backdropId) {
    document.getElementById(drawerId).hidden = true;
    document.getElementById(backdropId).hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------------- Global Search Overlay ---------------- */
  function renderGlobalSearchResults(query) {
    const box = document.getElementById("globalSearchResults");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter((p) => {
      const lp = locProduct(p);
      const ne = PRODUCTS_NE[p.id] || {};
      return (
        !q ||
        p.name.toLowerCase().includes(q) ||
        (ne.name || "").toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        lp.locCategory.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        (ne.shortDesc || "").toLowerCase().includes(q)
      );
    }).slice(0, 6);

    if (!matches.length) {
      const msg =
        state.lang === "ne"
          ? `“${escapeHtml(query)}” को लागि कुनै गहना भेटिएन।`
          : `No jewellery found for “${escapeHtml(query)}”.`;
      box.innerHTML = `<div class="drawer-empty">${msg}</div>`;
      return;
    }

    box.innerHTML = matches
      .map((p) => {
        const lp = locProduct(p);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <div class="search-result-item" data-search-pick="${p.id}">
          <img src="${p.image}" alt="${escapeHtml(lp.locName)}" />
          <div>
            <div style="font-family:var(--font-serif);font-style:italic;font-size:19px;font-weight:600;">${escapeHtml(lp.locName)}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(p.sku)} • ${formatPrice(p.price)}</div>
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm" data-stop-card="true">
            ${waIconSvg(13)} ${escapeHtml(t("enquire_short"))}
          </a>
        </div>`;
      })
      .join("");
  }

  /* ---------------- Custom Short WhatsApp Enquiry Composer ---------------- */
  function refreshEnquiryItemOptions() {
    const itemSelect = document.getElementById("enqItem");
    if (!itemSelect) return;
    const prevValue = itemSelect.value;
    itemSelect.innerHTML =
      `<option value="">${escapeHtml(t("enq_item_general"))}</option>` +
      PRODUCTS.map((p) => {
        const lp = locProduct(p);
        return `<option value="${p.id}">${escapeHtml(lp.locName)} (${p.sku}) – ${formatPrice(p.price)}</option>`;
      }).join("");
    itemSelect.value = prevValue;
  }

  function initEnquiryComposer() {
    const itemSelect = document.getElementById("enqItem");
    const nameInput = document.getElementById("enqName");
    const topicSelect = document.getElementById("enqTopic");
    const noteInput = document.getElementById("enqNote");
    const preview = document.getElementById("enquiryPreviewText");
    const form = document.getElementById("customEnquiryForm");
    if (!itemSelect || !preview || !form) return;

    refreshEnquiryItemOptions();

    function getLocalizedTopicLabel() {
      const selectedOpt = topicSelect.options[topicSelect.selectedIndex];
      return selectedOpt ? selectedOpt.textContent.trim() : topicSelect.value;
    }

    function buildCustomText() {
      const name = nameInput.value.trim();
      const topic = getLocalizedTopicLabel();
      const product = getProduct(itemSelect.value);
      const lp = product ? locProduct(product) : null;
      const note = noteInput.value.trim();

      if (state.lang === "ne") {
        const lines = [`नमस्ते ${t("brand_name")}!`];
        if (name) lines.push(`नाम: ${name}`);
        lines.push(`सोधपुछ: ${topic}`);
        if (product) {
          lines.push(`गहना: ${lp.locName} (${product.sku}) – ${formatPrice(product.price)}`);
        }
        if (note) lines.push(`नोट: ${note}`);
        lines.push(`कृपया समय मिलाएर विस्तृत जानकारी दिनुहोस्।`);
        return lines.join("\n");
      }

      const lines = [`Hello ${STORE_CONFIG.brandName}!`];
      if (name) lines.push(`Name: ${name}`);
      lines.push(`Enquiry: ${topic}`);
      if (product) {
        lines.push(`Item: ${product.name} (${product.sku}) – ${formatPrice(product.price)}`);
      }
      if (note) lines.push(`Note: ${note}`);
      lines.push(`Please share details at your convenience.`);
      return lines.join("\n");
    }

    function updatePreview() {
      const msg = buildCustomText();
      preview.textContent = msg;
      const sendLink = document.getElementById("sendCustomWaLink");
      if (sendLink) {
        sendLink.href = buildWhatsAppUrl(msg);
      }
    }

    window._updateEnquiryPreview = updatePreview;

    [nameInput, topicSelect, itemSelect, noteInput].forEach((el) => {
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const sendLink = document.getElementById("sendCustomWaLink");
      if (sendLink) {
        sendLink.href = buildWhatsAppUrl(buildCustomText());
        sendLink.click();
      }
      showToast(t("toast_opening_wa"));
    });

    document.getElementById("copyPreviewBtn")?.addEventListener("click", () => {
      copyText(buildCustomText(), t("toast_copied_enq"));
    });

    updatePreview();
  }

  /* ---------------- Event Binding ---------------- */
  function bindEvents() {
    // Hero Carousel
    document.getElementById("heroPrev")?.addEventListener("click", () => {
      setHeroSlide(state.heroIndex - 1);
      startHeroAutoplay();
    });
    document.getElementById("heroNext")?.addEventListener("click", () => {
      setHeroSlide(state.heroIndex + 1);
      startHeroAutoplay();
    });

    // Spotlight Arrows
    document.getElementById("spotlightPrev")?.addEventListener("click", () => {
      const p = getSpotlightProduct();
      state.spotlightIndex = (state.spotlightIndex - 1 + p.gallery.length) % p.gallery.length;
      renderSpotlight();
    });
    document.getElementById("spotlightNext")?.addEventListener("click", () => {
      const p = getSpotlightProduct();
      state.spotlightIndex = (state.spotlightIndex + 1) % p.gallery.length;
      renderSpotlight();
    });

    // Catalog Search & Sort
    document.getElementById("catalogSearch")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });
    document.getElementById("catalogSort")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    // Filter Pills
    document.getElementById("filterPills")?.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      applyFilter(pill.dataset.filter);
    });

    // Copy Phone Number
    document.getElementById("copyPhoneBtn")?.addEventListener("click", () => {
      copyText(STORE_CONFIG.whatsappDisplay, t("toast_copied_phone"));
    });

    // Search Modal
    document.getElementById("searchOpenBtn")?.addEventListener("click", () => {
      document.getElementById("searchModal").hidden = false;
      renderGlobalSearchResults("");
      const input = document.getElementById("globalSearchInput");
      input.value = "";
      setTimeout(() => input.focus(), 50);
    });
    document.getElementById("searchCloseBtn")?.addEventListener("click", () => {
      document.getElementById("searchModal").hidden = true;
    });
    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      renderGlobalSearchResults(e.target.value);
    });

    // Drawers
    document.getElementById("bagOpenBtn")?.addEventListener("click", () => {
      renderBagDrawer();
      openDrawer("bagDrawer", "bagBackdrop");
    });
    document.getElementById("bagCloseBtn")?.addEventListener("click", () => closeDrawer("bagDrawer", "bagBackdrop"));
    document.getElementById("bagBackdrop")?.addEventListener("click", () => closeDrawer("bagDrawer", "bagBackdrop"));

    document.getElementById("wishlistOpenBtn")?.addEventListener("click", () => {
      renderWishlistDrawer();
      openDrawer("wishlistDrawer", "wishlistBackdrop");
    });
    document.getElementById("wishlistCloseBtn")?.addEventListener("click", () => closeDrawer("wishlistDrawer", "wishlistBackdrop"));
    document.getElementById("wishlistBackdrop")?.addEventListener("click", () => closeDrawer("wishlistDrawer", "wishlistBackdrop"));

    document.getElementById("mobileMenuOpen")?.addEventListener("click", () => openDrawer("mobileMenuDrawer", "mobileMenuBackdrop"));
    document.getElementById("mobileMenuClose")?.addEventListener("click", () => closeDrawer("mobileMenuDrawer", "mobileMenuBackdrop"));
    document.getElementById("mobileMenuBackdrop")?.addEventListener("click", () => closeDrawer("mobileMenuDrawer", "mobileMenuBackdrop"));
    document.querySelectorAll(".mobile-nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        closeDrawer("mobileMenuDrawer", "mobileMenuBackdrop");
      });
    });

    // Modals Close
    document.getElementById("productModalClose")?.addEventListener("click", closeProductModal);
    document.getElementById("sizeGuideClose")?.addEventListener("click", () => {
      document.getElementById("sizeGuideModal").hidden = true;
    });
    document.getElementById("footerSizeGuideBtn")?.addEventListener("click", () => {
      document.getElementById("sizeGuideModal").hidden = false;
    });

    // Backdrop click closing for modals
    ["productModal", "searchModal", "sizeGuideModal"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", (e) => {
        if (e.target.id === id) {
          if (id === "productModal") closeProductModal();
          else e.target.hidden = true;
        }
      });
    });

    // Escape key closing
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeProductModal();
      document.getElementById("searchModal").hidden = true;
      document.getElementById("sizeGuideModal").hidden = true;
      closeDrawer("bagDrawer", "bagBackdrop");
      closeDrawer("wishlistDrawer", "wishlistBackdrop");
      closeDrawer("mobileMenuDrawer", "mobileMenuBackdrop");
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      // Language toggle buttons (ENG / ने)
      const langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) {
        setLanguage(langBtn.dataset.langBtn, true);
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWishlist);
        return;
      }

      const addBagBtn = e.target.closest("[data-add-bag]");
      if (addBagBtn) {
        e.preventDefault();
        e.stopPropagation();
        addToBag(addBagBtn.dataset.addBag, addBagBtn.dataset.bagSize);
        return;
      }

      // Allow direct WhatsApp links inside cards without opening quick view
      if (e.target.closest("[data-stop-card]")) {
        return;
      }

      const heroDot = e.target.closest("[data-hero-dot]");
      if (heroDot) {
        setHeroSlide(Number(heroDot.dataset.heroDot));
        startHeroAutoplay();
        return;
      }

      const filterLink = e.target.closest("[data-filter-link]");
      if (filterLink) {
        const key = filterLink.dataset.filterLink;
        closeDrawer("mobileMenuDrawer", "mobileMenuBackdrop");
        applyFilter(key, false);
        return;
      }

      const spotThumb = e.target.closest("[data-spot-thumb]");
      if (spotThumb) {
        state.spotlightIndex = Number(spotThumb.dataset.spotThumb);
        renderSpotlight();
        return;
      }

      const spotSize = e.target.closest("[data-spot-size]");
      if (spotSize) {
        state.spotlightSize = spotSize.dataset.spotSize;
        renderSpotlight();
        return;
      }

      const modalThumb = e.target.closest("[data-modal-thumb]");
      if (modalThumb) {
        state.modalImgIndex = Number(modalThumb.dataset.modalThumb);
        renderProductModal();
        return;
      }

      const modalNav = e.target.closest("[data-modal-nav]");
      if (modalNav) {
        const p = getProduct(state.modalProductId);
        if (p && p.gallery.length) {
          state.modalImgIndex =
            (state.modalImgIndex + Number(modalNav.dataset.modalNav) + p.gallery.length) % p.gallery.length;
          renderProductModal();
        }
        return;
      }

      const modalSize = e.target.closest("[data-modal-size]");
      if (modalSize) {
        state.modalSize = modalSize.dataset.modalSize;
        renderProductModal();
        return;
      }

      const openSizeGuide = e.target.closest("[data-open-size-guide]");
      if (openSizeGuide) {
        document.getElementById("sizeGuideModal").hidden = false;
        return;
      }

      const qtyBtn = e.target.closest("[data-bag-qty]");
      if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.bagQty);
        const delta = Number(qtyBtn.dataset.delta);
        if (state.bag[idx]) {
          state.bag[idx].qty += delta;
          if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
          saveJSON(STORAGE_KEYS.bag, state.bag);
          updateBadges();
          renderBagDrawer();
        }
        return;
      }

      const removeBtn = e.target.closest("[data-bag-remove]");
      if (removeBtn) {
        state.bag.splice(Number(removeBtn.dataset.bagRemove), 1);
        saveJSON(STORAGE_KEYS.bag, state.bag);
        updateBadges();
        renderBagDrawer();
        return;
      }

      if (e.target.id === "copyBagMessageBtn") {
        copyText(bagEnquiryMessage(), t("toast_copied_bag"));
        return;
      }

      if (e.target.id === "clearCartBtn") {
        clearCart();
        return;
      }

      if (e.target.id === "moveAllWishlistBtn") {
        moveAllWishlistToCart();
        return;
      }

      if (e.target.id === "resetCatalogBtn") {
        state.searchQuery = "";
        const searchInput = document.getElementById("catalogSearch");
        if (searchInput) searchInput.value = "";
        applyFilter("all");
        return;
      }

      const searchPick = e.target.closest("[data-search-pick]");
      if (searchPick) {
        document.getElementById("searchModal").hidden = true;
        openProductModal(searchPick.dataset.searchPick);
        return;
      }

      const openProd = e.target.closest("[data-open-product]");
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
      }
    });
  }

  /* ---------------- Boot ---------------- */
  function init() {
    applyAdminOverrides();
    applyStaticTranslations();
    initStaticLinks();
    renderHeroCarousel();
    renderHeroFeatured();
    renderLookbookFour();
    renderSpotlight();
    renderCatalog();
    renderBagDrawer();
    renderWishlistDrawer();
    updateBadges();
    refreshEnquiryTopics();
    initEnquiryComposer();
    bindEvents();
    startHeroAutoplay();

    // Sync wishlist, cart & admin content automatically across open browser tabs
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEYS.adminContent) {
        location.reload();
        return;
      }
      if (e.key === STORAGE_KEYS.wishlist) {
        state.wishlist = loadJSON(STORAGE_KEYS.wishlist, []);
        updateBadges();
        renderHeroFeatured();
        renderCatalog();
        renderSpotlight();
        renderWishlistDrawer();
        if (state.modalProductId) renderProductModal();
      }
      if (e.key === STORAGE_KEYS.bag) {
        state.bag = loadJSON(STORAGE_KEYS.bag, []);
        updateBadges();
        renderBagDrawer();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
