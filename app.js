/* ============================================================
   MELODY JEWELLERS — Interactive Frontend & WhatsApp Enquiry
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    bag: "melody_jewellers_bag_v1",
    wishlist: "melody_jewellers_wishlist_v1"
  };

  const state = {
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
    wishlist: loadJSON(STORAGE_KEYS.wishlist, [])
  };

  /* ---------------- Utilities ---------------- */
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

  function formatPrice(amount) {
    return `${STORE_CONFIG.currencySymbol} ${Number(amount).toLocaleString("en-IN")}`;
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(message)}`;
  }

  function itemEnquiryMessage(product, selectedSize) {
    const size = selectedSize || product.defaultSize || product.sizes[0] || "Standard";
    return [
      `Hello ${STORE_CONFIG.brandName}! I'd like to enquire about:`,
      `• Item: ${product.name} (${product.sku})`,
      `• Size/Option: ${size}`,
      `• Price: ${formatPrice(product.price)}`,
      `Please confirm availability & delivery details.`
    ].join("\n");
  }

  function generalEnquiryMessage() {
    return `Hello ${STORE_CONFIG.brandName}! I'd like to explore your jewellery collection and check availability.`;
  }

  function bagEnquiryMessage() {
    if (!state.bag.length) return generalEnquiryMessage();
    let total = 0;
    const lines = state.bag.map((entry, idx) => {
      const p = getProduct(entry.id);
      if (!p) return "";
      const sub = p.price * entry.qty;
      total += sub;
      return `${idx + 1}. ${p.name} (${p.sku}) – ${entry.size} × ${entry.qty} – ${formatPrice(sub)}`;
    }).filter(Boolean);

    return [
      `Hello ${STORE_CONFIG.brandName}! I'd like to enquire about these pieces:`,
      ...lines,
      `Estimated Total: ${formatPrice(total)}`,
      `Please confirm availability & delivery details.`
    ].join("\n");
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

  /* ---------------- Static WhatsApp Links ---------------- */
  function initStaticLinks() {
    const defaultWa = buildWhatsAppUrl(generalEnquiryMessage());
    const ids = ["topWhatsappLink", "contactWaLink", "footerWaLink", "floatingWaBtn", "mobileWaLink"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWa;
    });

    const sizeGuideWa = document.getElementById("sizeGuideWaLink");
    if (sizeGuideWa) {
      sizeGuideWa.href = buildWhatsAppUrl(
        `Hello ${STORE_CONFIG.brandName}! Could you help me find the right ring/bracelet size?`
      );
    }
  }

  /* ---------------- Hero Carousel ---------------- */
  function renderHeroCarousel() {
    const track = document.getElementById("heroSlideTrack");
    const dots = document.getElementById("heroDots");
    if (!track || !dots) return;

    track.innerHTML = HERO_SLIDES.map(
      (slide, i) => `
      <article class="hero-slide ${i === state.heroIndex ? "active" : ""}" data-slide="${i}">
        <img src="${slide.image}" alt="${escapeHtml(slide.title)}" />
        <div class="hero-slide-content">
          <h2 class="hero-slide-title">${escapeHtml(slide.title)}</h2>
          <p class="hero-slide-desc">${escapeHtml(slide.description)}</p>
          <a href="#catalog" class="hero-slide-cta" data-filter-link="${slide.filter}">${escapeHtml(slide.ctaLabel)}</a>
        </div>
      </article>`
    ).join("");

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
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <article class="featured-card" data-open-product="${p.id}">
          <div class="featured-card-media">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          </div>
          <div class="featured-card-body">
            <h3 class="featured-card-title">${escapeHtml(p.name)}</h3>
            <p class="featured-card-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="featured-card-foot">
              <span class="price-text">${formatPrice(p.price)}</span>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm" data-stop-card="true" title="Enquire about ${escapeHtml(p.name)} on WhatsApp">
                ${waIconSvg(14)} Enquire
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
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <article class="mini-card" data-open-product="${p.id}">
          <div class="mini-card-media">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
          </div>
          <div class="mini-card-footer">
            <h3 class="mini-card-title">${escapeHtml(p.name)}</h3>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="mini-wa-btn" data-stop-card="true" aria-label="WhatsApp enquiry for ${escapeHtml(p.name)}" title="Quick WhatsApp Enquiry">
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
    if (!state.spotlightSize) {
      state.spotlightSize = p.defaultSize || p.sizes[0];
    }

    const mainImg = document.getElementById("spotlightMainImg");
    const thumbs = document.getElementById("spotlightThumbs");
    const info = document.getElementById("spotlightInfo");
    if (!mainImg || !thumbs || !info) return;

    mainImg.src = p.gallery[state.spotlightIndex] || p.image;
    mainImg.alt = `${p.name} view ${state.spotlightIndex + 1}`;

    thumbs.innerHTML = p.gallery
      .map(
        (src, idx) => `
      <button type="button" class="thumb-btn ${idx === state.spotlightIndex ? "active" : ""}" data-spot-thumb="${idx}" aria-label="View image ${idx + 1}">
        <img src="${src}" alt="${escapeHtml(p.name)} thumbnail ${idx + 1}" />
      </button>`
      )
      .join("");

    const saved = state.wishlist.includes(p.id);
    const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p, state.spotlightSize));

    info.innerHTML = `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="#catalog">Collections</a>
        <span>›</span>
        <span>${escapeHtml(p.collection)}</span>
        <span>›</span>
        <span>${escapeHtml(p.category.charAt(0).toUpperCase() + p.category.slice(1))}</span>
      </nav>

      <div class="detail-header-row">
        <h2 class="detail-title">${escapeHtml(p.name)}</h2>
        <button type="button" class="wishlist-circle-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="Save ${escapeHtml(p.name)}">
          ${heartIconSvg(18)}
        </button>
      </div>

      <p class="detail-desc">${escapeHtml(p.description)}</p>

      <div class="size-section">
        <div class="size-label-row">
          <span>Size</span>
          <button type="button" class="text-link-btn" data-open-size-guide="true">What's my size</button>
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
          ${Object.entries(p.specs)
            .map(
              ([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`
            )
            .join("")}
        </tbody>
      </table>

      <div class="detail-sku-note">SKU: ${escapeHtml(p.sku)} • Automated WhatsApp enquiry pre-fills your selected size (${escapeHtml(state.spotlightSize)}).</div>

      <div class="detail-action-bar">
        <div>
          <span class="detail-price">${formatPrice(p.price)}</span>
          ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
        </div>
        <div class="detail-buttons">
          <button type="button" class="btn-pill btn-outline" data-add-bag="${p.id}" data-bag-size="${escapeHtml(state.spotlightSize)}">Add to Bag</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid">
            ${waIconSvg(16)} WhatsApp Enquiry
          </a>
        </div>
      </div>
    `;
  }

  /* ---------------- Panel 4 Complete Product Catalog ---------------- */
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesFilter =
        state.activeFilter === "all" ||
        (state.activeFilter === "bestseller" && p.isBestseller) ||
        (state.activeFilter === "offers" && p.isOffer) ||
        p.category === state.activeFilter;

      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });

    if (state.sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("productGrid");
    const meta = document.getElementById("resultsMeta");
    if (!grid || !meta) return;

    const list = getFilteredProducts();
    meta.textContent = `Showing ${list.length} of ${PRODUCTS.length} creations`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching pieces found</h3>
          <p>Try another keyword or clear your filter to browse our full display.</p>
          <button type="button" class="btn-pill btn-dark btn-sm" id="resetCatalogBtn" style="margin-top:14px;">Show All Pieces</button>
        </div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const saved = state.wishlist.includes(p.id);
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        const specChip = p.specs.Material || p.collection;

        return `
        <article class="product-card">
          <div class="product-media" data-open-product="${p.id}">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
            ${
              p.badge
                ? `<span class="card-badge ${p.isOffer ? "offer" : ""}">${escapeHtml(p.badge)}</span>`
                : ""
            }
            <button type="button" class="card-wishlist-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" data-stop-card="true" aria-label="Save ${escapeHtml(p.name)}">
              ${heartIconSvg(16)}
            </button>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span>${escapeHtml(p.category)}</span>
              <span>${escapeHtml(p.collection)}</span>
            </div>

            <h3 class="product-title" data-open-product="${p.id}">${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
            <span class="product-spec-chip">${escapeHtml(specChip)}</span>

            <div class="product-price-row">
              <div>
                <span class="product-price">${formatPrice(p.price)}</span>
                ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
              </div>
              <span class="product-sku">${escapeHtml(p.sku)}</span>
            </div>

            <div class="product-actions">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid btn-sm">
                ${waIconSvg(14)} WhatsApp Enquiry
              </a>
              <button type="button" class="btn-pill btn-outline btn-sm" data-add-bag="${p.id}" title="Add to enquiry bag">
                + Bag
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

    const saved = state.wishlist.includes(p.id);
    const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p, state.modalSize));
    const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];

    container.innerHTML = `
      <div class="spotlight-gallery">
        <div class="spotlight-main-frame">
          <img src="${gallery[state.modalImgIndex] || p.image}" alt="${escapeHtml(p.name)}" />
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
                    <img src="${src}" alt="${escapeHtml(p.name)} angle ${idx + 1}" />
                  </button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>

      <div class="spotlight-info">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <span>${escapeHtml(p.collection)}</span>
          <span>›</span>
          <span>${escapeHtml(p.category.charAt(0).toUpperCase() + p.category.slice(1))}</span>
          <span>›</span>
          <span>${escapeHtml(p.sku)}</span>
        </nav>

        <div class="detail-header-row">
          <h2 class="detail-title">${escapeHtml(p.name)}</h2>
          <button type="button" class="wishlist-circle-btn ${saved ? "active" : ""}" data-toggle-wishlist="${p.id}" aria-label="Save item">
            ${heartIconSvg(18)}
          </button>
        </div>

        <p class="detail-desc">${escapeHtml(p.description)}</p>

        <div class="size-section">
          <div class="size-label-row">
            <span>Size / Option</span>
            <button type="button" class="text-link-btn" data-open-size-guide="true">What's my size</button>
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
            ${Object.entries(p.specs)
              .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
              .join("")}
          </tbody>
        </table>

        <div class="detail-sku-note">Official WhatsApp: <strong>${STORE_CONFIG.whatsappDisplay}</strong> • Automated short enquiry includes item, SKU, size &amp; price.</div>

        <div class="detail-action-bar">
          <div>
            <span class="detail-price">${formatPrice(p.price)}</span>
            ${p.originalPrice ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
          </div>
          <div class="detail-buttons">
            <button type="button" class="btn-pill btn-outline" data-add-bag="${p.id}" data-bag-size="${escapeHtml(state.modalSize)}">Add to Bag</button>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid">
              ${waIconSvg(16)} Enquire on WhatsApp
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

    if (bagBadge) {
      bagBadge.textContent = bagCount;
      bagBadge.hidden = bagCount === 0;
    }
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.hidden = wishCount === 0;
    }
  }

  function addToBag(id, sizeOverride) {
    const p = getProduct(id);
    if (!p) return;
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
    showToast(`${p.name} (${size}) added to enquiry bag`);
  }

  function toggleWishlist(id) {
    const p = getProduct(id);
    if (!p) return;
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((x) => x !== id);
      showToast(`Removed ${p.name} from saved pieces`);
    } else {
      state.wishlist.push(id);
      showToast(`Saved ${p.name}`);
    }
    saveJSON(STORAGE_KEYS.wishlist, state.wishlist);
    updateBadges();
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
    sub.textContent = `${count} ${count === 1 ? "piece" : "pieces"} selected`;

    if (!state.bag.length) {
      body.innerHTML = `<div class="drawer-empty">Your enquiry bag is empty.<br/>Tap <strong>+ Bag</strong> on any piece to shortlist multiple items and send one combined WhatsApp enquiry.</div>`;
      foot.innerHTML = "";
      return;
    }

    let total = 0;
    body.innerHTML = state.bag
      .map((entry, idx) => {
        const p = getProduct(entry.id);
        if (!p) return "";
        total += p.price * entry.qty;
        return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <div>
            <div class="drawer-item-title">${escapeHtml(p.name)}</div>
            <div class="drawer-item-meta">${escapeHtml(p.sku)} • ${escapeHtml(entry.size)} • ${formatPrice(p.price)}</div>
            <div class="drawer-item-controls">
              <div class="qty-stepper">
                <button type="button" data-bag-qty="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${entry.qty}</span>
                <button type="button" data-bag-qty="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="text-link-btn" data-bag-remove="${idx}">Remove</button>
            </div>
          </div>
        </div>`;
      })
      .join("");

    const waUrl = buildWhatsAppUrl(bagEnquiryMessage());
    foot.innerHTML = `
      <div class="drawer-total-row">
        <span class="drawer-total-label">Estimated Total</span>
        <span class="drawer-total-value">${formatPrice(total)}</span>
      </div>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-solid btn-full" style="margin-bottom:8px;">
        ${waIconSvg(16)} Send Bag Enquiry on WhatsApp
      </a>
      <button type="button" class="btn-pill btn-outline btn-full btn-sm" id="copyBagMessageBtn">Copy Automated Enquiry Text</button>
    `;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("wishlistItems");
    const sub = document.getElementById("wishlistSubCount");
    if (!body || !sub) return;

    sub.textContent = `${state.wishlist.length} saved`;
    if (!state.wishlist.length) {
      body.innerHTML = `<div class="drawer-empty">No saved pieces yet.<br/>Tap the heart icon on any creation to keep it here.</div>`;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return "";
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <div>
            <div class="drawer-item-title">${escapeHtml(p.name)}</div>
            <div class="drawer-item-meta">${formatPrice(p.price)} • ${escapeHtml(p.sku)}</div>
            <div class="drawer-item-controls" style="flex-wrap:wrap;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm">
                ${waIconSvg(12)} Enquire
              </a>
              <button type="button" class="btn-pill btn-outline btn-sm" data-add-bag="${p.id}">+ Bag</button>
              <button type="button" class="text-link-btn" data-toggle-wishlist="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
      })
      .join("");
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
    const matches = PRODUCTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) {
      box.innerHTML = `<div class="drawer-empty">No jewellery found for “${escapeHtml(query)}”.</div>`;
      return;
    }

    box.innerHTML = matches
      .map((p) => {
        const waUrl = buildWhatsAppUrl(itemEnquiryMessage(p));
        return `
        <div class="search-result-item" data-search-pick="${p.id}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <div>
            <div style="font-family:var(--font-serif);font-style:italic;font-size:19px;font-weight:600;">${escapeHtml(p.name)}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(p.sku)} • ${formatPrice(p.price)}</div>
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-whatsapp-soft btn-sm" data-stop-card="true">
            ${waIconSvg(13)} Enquire
          </a>
        </div>`;
      })
      .join("");
  }

  /* ---------------- Custom Short WhatsApp Enquiry Composer ---------------- */
  function initEnquiryComposer() {
    const itemSelect = document.getElementById("enqItem");
    const nameInput = document.getElementById("enqName");
    const topicSelect = document.getElementById("enqTopic");
    const noteInput = document.getElementById("enqNote");
    const preview = document.getElementById("enquiryPreviewText");
    const form = document.getElementById("customEnquiryForm");
    if (!itemSelect || !preview || !form) return;

    itemSelect.innerHTML += PRODUCTS.map(
      (p) => `<option value="${p.id}">${escapeHtml(p.name)} (${p.sku}) – ${formatPrice(p.price)}</option>`
    ).join("");

    function buildCustomText() {
      const name = nameInput.value.trim();
      const topic = topicSelect.value;
      const product = getProduct(itemSelect.value);
      const note = noteInput.value.trim();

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
      preview.textContent = buildCustomText();
    }

    [nameInput, topicSelect, itemSelect, noteInput].forEach((el) => {
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.open(buildWhatsAppUrl(buildCustomText()), "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp enquiry...");
    });

    document.getElementById("copyPreviewBtn")?.addEventListener("click", () => {
      copyText(buildCustomText(), "Automated enquiry copied!");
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
      copyText(STORE_CONFIG.whatsappDisplay, "Copied 9841212620");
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

      const wishBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWishlist);
        return;
      }

      const addBagBtn = e.target.closest("[data-add-bag]");
      if (addBagBtn) {
        addToBag(addBagBtn.dataset.addBag, addBagBtn.dataset.bagSize);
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
        copyText(bagEnquiryMessage(), "Combined bag enquiry copied!");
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
    initStaticLinks();
    renderHeroCarousel();
    renderHeroFeatured();
    renderLookbookFour();
    renderSpotlight();
    renderCatalog();
    renderBagDrawer();
    renderWishlistDrawer();
    updateBadges();
    initEnquiryComposer();
    bindEvents();
    startHeroAutoplay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
