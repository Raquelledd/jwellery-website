/* ============================================================
   MELODY JEWELLERS — Admin Portal Controller (Database-Ready)
   Currently persists edits in localStorage under:
     melody_admin_content_v1
   To connect Supabase / Firebase / REST API later, replace
   loadContent() and saveContent() below.
   ============================================================ */

(function () {
  "use strict";

  const CONTENT_KEY = "melody_admin_content_v1";
  const SESSION_KEY = "melody_admin_session_v1";
  // SHA-256 hex digest of the temporary admin password
  const PASSWORD_HASH = "40e1b2e51932480ab8e9eb09e746b4823f970ec1c85388f25182675274a7bcc1";

  let content = null;
  let editingProductId = null;
  let toastTimer = null;

  /* ---------------- Pure-JS SHA-256 Helper (works on file:// & https://) ---------------- */
  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(str);
      const digest = await window.crypto.subtle.digest("SHA-256", buf);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Minimal fallback SHA-256 for non-secure contexts
    function rr(n, x) { return (x >>> n) | (x << (32 - n)); }
    const K = [
      1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,
      3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,
      3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,
      2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,
      666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,
      2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,
      430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,
      1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298
    ];
    const H = [1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];
    const msg = unescape(encodeURIComponent(str));
    const l = msg.length;
    const w = [];
    for (let i = 0; i < l; i++) w[i >> 2] |= msg.charCodeAt(i) << (24 - (i % 4) * 8);
    w[l >> 2] |= 0x80 << (24 - (l % 4) * 8);
    w[(((l + 8) >> 6) << 4) + 15] = l * 8;
    const m = new Array(64);
    for (let i = 0; i < w.length; i += 16) {
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        m[t] = t < 16 ? (w[i + t] | 0) : ((rr(17, m[t - 2]) ^ rr(19, m[t - 2]) ^ (m[t - 2] >>> 10)) + m[t - 7] + (rr(7, m[t - 15]) ^ rr(18, m[t - 15]) ^ (m[t - 15] >>> 3)) + m[t - 16]) | 0;
        const T1 = (h + (rr(6, e) ^ rr(11, e) ^ rr(25, e)) + ((e & f) ^ (~e & g)) + K[t] + m[t]) | 0;
        const T2 = ((rr(2, a) ^ rr(13, a) ^ rr(22, a)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + T1) | 0; d = c; c = b; b = a; a = (T1 + T2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
  }

  /* ---------------- Default Content Builder (from data.js) ---------------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildDefaults() {
    const en = UI_I18N.en;
    const ne = UI_I18N.ne;
    return {
      updatedAt: new Date().toISOString(),
      heroSlides: deepClone(HERO_SLIDES),
      heroSlidesNe: deepClone(HERO_SLIDES_NE),
      campaignBanner: {
        image: "assets/hero-editorial-banner.jpg",
        en: {
          title1: en.campaign_title_1,
          title2: en.campaign_title_2,
          copy: en.campaign_copy,
          cta: en.campaign_cta
        },
        ne: {
          title1: ne.campaign_title_1,
          title2: ne.campaign_title_2,
          copy: ne.campaign_copy,
          cta: ne.campaign_cta
        }
      },
      products: deepClone(PRODUCTS),
      productsNe: deepClone(PRODUCTS_NE),
      boutique: {
        freeDeliveryThreshold: 20000,
        en: {
          eyebrow: en.concierge_eyebrow,
          title1: en.concierge_title_1,
          title2: en.concierge_title_2,
          subtitle: en.concierge_subtitle,
          s1Title: en.service_1_title,
          s1Desc: en.service_1_desc,
          s1Meta: en.service_1_meta,
          s2Title: en.service_2_title,
          s2Desc: en.service_2_desc,
          s2Meta: en.service_2_meta,
          s3Title: en.service_3_title,
          s3Desc: en.service_3_desc
        },
        ne: {
          eyebrow: ne.concierge_eyebrow,
          title1: ne.concierge_title_1,
          title2: ne.concierge_title_2,
          subtitle: ne.concierge_subtitle,
          s1Title: ne.service_1_title,
          s1Desc: ne.service_1_desc,
          s1Meta: ne.service_1_meta,
          s2Title: ne.service_2_title,
          s2Desc: ne.service_2_desc,
          s2Meta: ne.service_2_meta,
          s3Title: ne.service_3_title,
          s3Desc: ne.service_3_desc
        },
        topics: [
          { en: en.topic_avail, ne: ne.topic_avail },
          { en: en.topic_custom, ne: ne.topic_custom },
          { en: en.topic_bridal, ne: ne.topic_bridal },
          { en: en.topic_store, ne: ne.topic_store },
          { en: en.topic_delivery, ne: ne.topic_delivery }
        ]
      }
    };
  }

  /* ---------------- Storage / DB HOOK ---------------- */
  function loadContent() {
    // DB HOOK: Replace with async fetch from Supabase / Firebase / REST API later
    try {
      const raw = localStorage.getItem(CONTENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const defs = buildDefaults();
        return {
          ...defs,
          ...parsed,
          campaignBanner: { ...defs.campaignBanner, ...(parsed.campaignBanner || {}) },
          boutique: { ...defs.boutique, ...(parsed.boutique || {}) }
        };
      }
    } catch {
      // Fallback to defaults if corrupted
    }
    return buildDefaults();
  }

  function saveContent(showMsg = true) {
    // DB HOOK: Replace with POST/PUT to Supabase / Firebase / REST API later
    content.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
      updateSaveStatus("Saved locally");
      if (showMsg) toast("Changes saved locally — preview on website!");
    } catch {
      toast("Storage full! Try smaller images or connect a database.");
    }
  }

  function updateSaveStatus(text) {
    const el = document.getElementById("saveStatus");
    if (el) el.textContent = text;
  }

  function toast(msg) {
    const el = document.getElementById("adminToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return String(text || "item")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `item-${Date.now()}`;
  }

  function readFileAsDataUrl(file, maxWidth, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------------- Auth / Login Portal ---------------- */
  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  }

  function showDashboard() {
    document.getElementById("loginView").hidden = true;
    document.getElementById("dashboardView").hidden = false;
    content = loadContent();
    renderAll();
  }

  function showLogin() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById("dashboardView").hidden = true;
    document.getElementById("loginView").hidden = false;
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginError").hidden = true;
  }

  function bindAuth() {
    const form = document.getElementById("loginForm");
    const pw = document.getElementById("loginPassword");
    const err = document.getElementById("loginError");

    document.getElementById("togglePwBtn")?.addEventListener("click", () => {
      pw.type = pw.type === "password" ? "text" : "password";
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const hashed = await sha256Hex(pw.value);
      if (hashed === PASSWORD_HASH) {
        sessionStorage.setItem(SESSION_KEY, "1");
        err.hidden = true;
        showDashboard();
      } else {
        err.hidden = false;
        pw.select();
      }
    });

    document.getElementById("logoutBtn")?.addEventListener("click", showLogin);
  }

  /* ---------------- TAB 1: HERO SECTIONS ---------------- */
  function renderHeroTab() {
    const list = document.getElementById("slidesList");
    if (list) {
      list.innerHTML = content.heroSlides
        .map((s, idx) => {
          const ne = content.heroSlidesNe[s.id] || {};
          return `
          <div class="editor-card" data-slide-idx="${idx}">
            <div class="slide-head">
              <strong>Slide ${idx + 1} — ${esc(s.title)}</strong>
              <div class="slide-actions">
                <button type="button" class="btn btn-outline btn-sm" data-slide-move="-1" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="btn btn-outline btn-sm" data-slide-move="1" data-idx="${idx}" ${idx === content.heroSlides.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-slide-del="${idx}" ${content.heroSlides.length <= 1 ? "disabled" : ""}>Delete</button>
              </div>
            </div>

            <div class="media-row">
              <div class="media-preview banner-preview"><img src="${esc(s.image)}" alt="Slide ${idx + 1}" /></div>
              <div class="media-controls">
                <div class="two-col" style="width:100%;">
                  <div class="field"><label>Image Path / URL</label><input type="text" data-sf="image" data-idx="${idx}" value="${esc(s.image)}" /></div>
                  <div class="field">
                    <label>Button Filter Category</label>
                    <select data-sf="filter" data-idx="${idx}">
                      <option value="all" ${s.filter === "all" ? "selected" : ""}>All Pieces</option>
                      <option value="rings" ${s.filter === "rings" ? "selected" : ""}>Rings</option>
                      <option value="earrings" ${s.filter === "earrings" ? "selected" : ""}>Earrings</option>
                      <option value="necklaces" ${s.filter === "necklaces" ? "selected" : ""}>Necklaces</option>
                      <option value="bracelets" ${s.filter === "bracelets" ? "selected" : ""}>Bracelets</option>
                      <option value="bestseller" ${s.filter === "bestseller" ? "selected" : ""}>Bestsellers</option>
                      <option value="offers" ${s.filter === "offers" ? "selected" : ""}>Special Offers</option>
                    </select>
                  </div>
                </div>
                <label class="btn btn-outline btn-sm upload-btn">
                  Upload Slide Photo
                  <input type="file" data-slide-file="${idx}" accept="image/*" hidden />
                </label>
              </div>
            </div>

            <div class="two-col">
              <div class="lang-box">
                <span class="lang-tag">English</span>
                <div class="field"><label>Title</label><input type="text" data-sf="title" data-idx="${idx}" value="${esc(s.title)}" /></div>
                <div class="field"><label>Description</label><textarea rows="2" data-sf="description" data-idx="${idx}">${esc(s.description)}</textarea></div>
                <div class="field"><label>Button Label</label><input type="text" data-sf="ctaLabel" data-idx="${idx}" value="${esc(s.ctaLabel)}" /></div>
              </div>
              <div class="lang-box">
                <span class="lang-tag">नेपाली (NE)</span>
                <div class="field"><label>Title (NE)</label><input type="text" data-sf-ne="title" data-idx="${idx}" value="${esc(ne.title || s.title)}" /></div>
                <div class="field"><label>Description (NE)</label><textarea rows="2" data-sf-ne="description" data-idx="${idx}">${esc(ne.description || "")}</textarea></div>
                <div class="field"><label>Button Label (NE)</label><input type="text" data-sf-ne="ctaLabel" data-idx="${idx}" value="${esc(ne.ctaLabel || "")}" /></div>
              </div>
            </div>
          </div>`;
        })
        .join("");
    }

    const cb = content.campaignBanner;
    document.getElementById("campImgPreview").src = cb.image;
    document.getElementById("campImage").value = cb.image;
    document.getElementById("campTitle1En").value = cb.en.title1;
    document.getElementById("campTitle2En").value = cb.en.title2;
    document.getElementById("campCopyEn").value = cb.en.copy;
    document.getElementById("campCtaEn").value = cb.en.cta;
    document.getElementById("campTitle1Ne").value = cb.ne.title1;
    document.getElementById("campTitle2Ne").value = cb.ne.title2;
    document.getElementById("campCopyNe").value = cb.ne.copy;
    document.getElementById("campCtaNe").value = cb.ne.cta;
  }

  function syncCampaignFromForm() {
    content.campaignBanner = {
      image: document.getElementById("campImage").value.trim() || "assets/hero-editorial-banner.jpg",
      en: {
        title1: document.getElementById("campTitle1En").value.trim(),
        title2: document.getElementById("campTitle2En").value.trim(),
        copy: document.getElementById("campCopyEn").value.trim(),
        cta: document.getElementById("campCtaEn").value.trim()
      },
      ne: {
        title1: document.getElementById("campTitle1Ne").value.trim(),
        title2: document.getElementById("campTitle2Ne").value.trim(),
        copy: document.getElementById("campCopyNe").value.trim(),
        cta: document.getElementById("campCtaNe").value.trim()
      }
    };
  }

  /* ---------------- TAB 2: PRODUCTS ---------------- */
  function renderProductsTab() {
    const prods = content.products;
    document.getElementById("productsTabCount").textContent = prods.length;

    const stats = document.getElementById("productStats");
    stats.innerHTML = `
      <div class="stat-card"><span>Total Products</span><strong>${prods.length}</strong></div>
      <div class="stat-card"><span>Bestsellers</span><strong>${prods.filter((p) => p.isBestseller).length}</strong></div>
      <div class="stat-card"><span>Special Offers</span><strong>${prods.filter((p) => p.isOffer).length}</strong></div>
      <div class="stat-card"><span>Hero Featured</span><strong>${prods.filter((p) => p.featuredHero).length}</strong></div>
    `;

    const q = (document.getElementById("adminProdSearch").value || "").trim().toLowerCase();
    const cat = document.getElementById("adminProdCategory").value;

    const filtered = prods.filter((p) => {
      const okCat = cat === "all" || p.category === cat;
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q);
      return okCat && okQ;
    });

    const grid = document.getElementById("adminProductGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="editor-card" style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No matching products found.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const tags = [];
        if (p.isSpotlight) tags.push(`<span class="tag burgundy">Spotlight</span>`);
        if (p.featuredHero) tags.push(`<span class="tag burgundy">Hero</span>`);
        if (p.lookbookFour) tags.push(`<span class="tag">4-Col</span>`);
        if (p.isBestseller) tags.push(`<span class="tag green">Bestseller</span>`);
        if (p.isOffer) tags.push(`<span class="tag burgundy">Offer</span>`);

        return `
        <article class="ap-card">
          <div class="ap-media">
            <img src="${esc(p.image)}" alt="${esc(p.name)}" />
            <span class="ap-sku">${esc(p.sku)}</span>
          </div>
          <div>
            <div class="ap-title">${esc(p.name)}</div>
            <div style="font-size:11px;color:var(--ink-muted);margin:2px 0;">${esc(p.category)} • ${esc(p.collection)}</div>
            <div class="ap-price">Rs. ${Number(p.price).toLocaleString("en-IN")}${p.originalPrice ? `<s>Rs. ${Number(p.originalPrice).toLocaleString("en-IN")}</s>` : ""}</div>
          </div>
          <div class="ap-tags">${tags.join("")}</div>
          <div class="ap-actions">
            <button type="button" class="btn btn-outline" data-prod-edit="${esc(p.id)}">Edit</button>
            <button type="button" class="btn btn-outline" data-prod-dup="${esc(p.id)}">Duplicate</button>
            <button type="button" class="btn btn-danger-outline" data-prod-del="${esc(p.id)}">Delete</button>
          </div>
        </article>`;
      })
      .join("");
  }

  function addSpecRow(k = "", v = "") {
    const wrap = document.getElementById("peSpecsRows");
    const row = document.createElement("div");
    row.className = "spec-row";
    row.innerHTML = `
      <input type="text" placeholder="Label (e.g. Material)" value="${esc(k)}" data-spec-k />
      <input type="text" placeholder="Value (e.g. 925 Silver)" value="${esc(v)}" data-spec-v />
      <button type="button" class="btn btn-danger-outline btn-sm" data-remove-row>&times;</button>
    `;
    wrap.appendChild(row);
  }

  function openProductEditor(productId = null) {
    editingProductId = productId;
    const p = productId ? content.products.find((x) => x.id === productId) : null;
    const ne = (p && content.productsNe[p.id]) || {};

    document.getElementById("productModalTitle").textContent = p ? `Edit ${p.name}` : "Add New Product";
    document.getElementById("peImage").value = p ? p.image : "assets/prod-fluidity-pendant.jpg";
    document.getElementById("peImgPreview").src = p ? p.image : "assets/prod-fluidity-pendant.jpg";
    document.getElementById("peGallery").value = p && p.gallery ? p.gallery.join(", ") : "";
    document.getElementById("peSku").value = p ? p.sku : "";
    document.getElementById("peCategory").value = p ? p.category : "rings";
    document.getElementById("peCollection").value = p ? p.collection : "Fluidity Collection";
    document.getElementById("pePrice").value = p ? p.price : "";
    document.getElementById("peOrigPrice").value = p && p.originalPrice ? p.originalPrice : "";
    document.getElementById("peDefaultSize").value = p ? (p.defaultSize || "") : "";
    document.getElementById("peSizes").value = p && p.sizes ? p.sizes.join(", ") : "One Size";

    document.getElementById("peBestseller").checked = Boolean(p && p.isBestseller);
    document.getElementById("peOffer").checked = Boolean(p && p.isOffer);
    document.getElementById("peHero").checked = Boolean(p && p.featuredHero);
    document.getElementById("peLookbook").checked = Boolean(p && p.lookbookFour);
    document.getElementById("peSpotlight").checked = Boolean(p && p.isSpotlight);

    document.getElementById("peNameEn").value = p ? p.name : "";
    document.getElementById("peBadgeEn").value = p ? (p.badge || "") : "";
    document.getElementById("peShortEn").value = p ? p.shortDesc : "";
    document.getElementById("peDescEn").value = p ? p.description : "";

    document.getElementById("peNameNe").value = ne.name || (p ? p.name : "");
    document.getElementById("peBadgeNe").value = ne.badge || "";
    document.getElementById("peShortNe").value = ne.shortDesc || "";
    document.getElementById("peDescNe").value = ne.description || "";

    const specsWrap = document.getElementById("peSpecsRows");
    specsWrap.innerHTML = "";
    const specsObj = (p && p.specs) || { Material: "925 Sterling Silver", Finish: "High-Gloss Polish" };
    Object.entries(specsObj).forEach(([k, v]) => addSpecRow(k, v));

    document.getElementById("productEditorModal").hidden = false;
  }

  function closeProductEditor() {
    document.getElementById("productEditorModal").hidden = true;
    editingProductId = null;
  }

  function saveProductFromModal(e) {
    e.preventDefault();
    const nameEn = document.getElementById("peNameEn").value.trim();
    const id = editingProductId || `${slugify(nameEn)}-${Date.now().toString(36).slice(-4)}`;
    const image = document.getElementById("peImage").value.trim();
    const galleryRaw = document.getElementById("peGallery").value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const sizesRaw = document.getElementById("peSizes").value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const specs = {};
    document.querySelectorAll("#peSpecsRows .spec-row").forEach((row) => {
      const k = row.querySelector("[data-spec-k]").value.trim();
      const v = row.querySelector("[data-spec-v]").value.trim();
      if (k && v) specs[k] = v;
    });

    const isSpotlight = document.getElementById("peSpotlight").checked;
    if (isSpotlight) {
      content.products.forEach((p) => { p.isSpotlight = false; });
    }

    const origVal = Number(document.getElementById("peOrigPrice").value);
    const updated = {
      id,
      sku: document.getElementById("peSku").value.trim(),
      name: nameEn,
      category: document.getElementById("peCategory").value,
      collection: document.getElementById("peCollection").value.trim() || "Fluidity Collection",
      price: Number(document.getElementById("pePrice").value) || 0,
      originalPrice: origVal > 0 ? origVal : null,
      badge: document.getElementById("peBadgeEn").value.trim() || null,
      isBestseller: document.getElementById("peBestseller").checked,
      isOffer: document.getElementById("peOffer").checked,
      featuredHero: document.getElementById("peHero").checked,
      lookbookFour: document.getElementById("peLookbook").checked,
      isSpotlight,
      shortDesc: document.getElementById("peShortEn").value.trim(),
      description: document.getElementById("peDescEn").value.trim() || document.getElementById("peShortEn").value.trim(),
      image,
      gallery: galleryRaw.length ? galleryRaw : [image],
      sizes: sizesRaw.length ? sizesRaw : ["One Size"],
      defaultSize: document.getElementById("peDefaultSize").value.trim() || (sizesRaw[0] || "One Size"),
      specs
    };

    const existingIdx = content.products.findIndex((x) => x.id === id);
    if (existingIdx >= 0) content.products[existingIdx] = updated;
    else content.products.unshift(updated);

    const prevNe = content.productsNe[id] || {};
    content.productsNe[id] = {
      name: document.getElementById("peNameNe").value.trim() || nameEn,
      badge: document.getElementById("peBadgeNe").value.trim() || updated.badge,
      shortDesc: document.getElementById("peShortNe").value.trim() || updated.shortDesc,
      description: document.getElementById("peDescNe").value.trim() || updated.description,
      specs: prevNe.specs || specs
    };

    saveContent(true);
    closeProductEditor();
    renderProductsTab();
  }

  /* ---------------- TAB 3: BOUTIQUE & SERVICES ---------------- */
  function renderBoutiqueTab() {
    const b = content.boutique;
    document.getElementById("freeDeliveryThreshold").value = b.freeDeliveryThreshold ?? 20000;

    const mapFields = {
      btEyebrowEn: b.en.eyebrow, btTitle1En: b.en.title1, btTitle2En: b.en.title2, btSubtitleEn: b.en.subtitle,
      btEyebrowNe: b.ne.eyebrow, btTitle1Ne: b.ne.title1, btTitle2Ne: b.ne.title2, btSubtitleNe: b.ne.subtitle,
      s1TitleEn: b.en.s1Title, s1DescEn: b.en.s1Desc, s1MetaEn: b.en.s1Meta,
      s1TitleNe: b.ne.s1Title, s1DescNe: b.ne.s1Desc, s1MetaNe: b.ne.s1Meta,
      s2TitleEn: b.en.s2Title, s2DescEn: b.en.s2Desc, s2MetaEn: b.en.s2Meta,
      s2TitleNe: b.ne.s2Title, s2DescNe: b.ne.s2Desc, s2MetaNe: b.ne.s2Meta,
      s3TitleEn: b.en.s3Title, s3DescEn: b.en.s3Desc,
      s3TitleNe: b.ne.s3Title, s3DescNe: b.ne.s3Desc
    };
    Object.entries(mapFields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val || "";
    });

    const topicsList = document.getElementById("topicsList");
    topicsList.innerHTML = (b.topics || [])
      .map(
        (t, idx) => `
      <div class="topic-row">
        <input type="text" data-topic-en="${idx}" placeholder="English label" value="${esc(t.en)}" />
        <input type="text" data-topic-ne="${idx}" placeholder="नेपाली label" value="${esc(t.ne)}" />
        <button type="button" class="btn btn-danger-outline btn-sm" data-topic-del="${idx}">Remove</button>
      </div>`
      )
      .join("");
  }

  function syncBoutiqueFromForm() {
    content.boutique = {
      freeDeliveryThreshold: Math.max(0, Number(document.getElementById("freeDeliveryThreshold").value) || 0),
      en: {
        eyebrow: document.getElementById("btEyebrowEn").value.trim(),
        title1: document.getElementById("btTitle1En").value.trim(),
        title2: document.getElementById("btTitle2En").value.trim(),
        subtitle: document.getElementById("btSubtitleEn").value.trim(),
        s1Title: document.getElementById("s1TitleEn").value.trim(),
        s1Desc: document.getElementById("s1DescEn").value.trim(),
        s1Meta: document.getElementById("s1MetaEn").value.trim(),
        s2Title: document.getElementById("s2TitleEn").value.trim(),
        s2Desc: document.getElementById("s2DescEn").value.trim(),
        s2Meta: document.getElementById("s2MetaEn").value.trim(),
        s3Title: document.getElementById("s3TitleEn").value.trim(),
        s3Desc: document.getElementById("s3DescEn").value.trim()
      },
      ne: {
        eyebrow: document.getElementById("btEyebrowNe").value.trim(),
        title1: document.getElementById("btTitle1Ne").value.trim(),
        title2: document.getElementById("btTitle2Ne").value.trim(),
        subtitle: document.getElementById("btSubtitleNe").value.trim(),
        s1Title: document.getElementById("s1TitleNe").value.trim(),
        s1Desc: document.getElementById("s1DescNe").value.trim(),
        s1Meta: document.getElementById("s1MetaNe").value.trim(),
        s2Title: document.getElementById("s2TitleNe").value.trim(),
        s2Desc: document.getElementById("s2DescNe").value.trim(),
        s2Meta: document.getElementById("s2MetaNe").value.trim(),
        s3Title: document.getElementById("s3TitleNe").value.trim(),
        s3Desc: document.getElementById("s3DescNe").value.trim()
      },
      topics: content.boutique.topics
    };
  }

  function renderAll() {
    renderHeroTab();
    renderProductsTab();
    renderBoutiqueTab();
  }

  /* ---------------- Export JSON (for Database Migration) ---------------- */
  function exportContentJson() {
    syncCampaignFromForm();
    syncBoutiqueFromForm();
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "melody-jewellers-content.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("Exported melody-jewellers-content.json");
  }

  /* ---------------- Event Wiring ---------------- */
  function bindDashboardEvents() {
    // Tabs
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${btn.dataset.tab}`));
      });
    });

    // Global Save / Export / Reset
    document.getElementById("saveAllBtn")?.addEventListener("click", () => {
      syncCampaignFromForm();
      syncBoutiqueFromForm();
      saveContent(true);
    });
    document.getElementById("saveBoutiqueQuickBtn")?.addEventListener("click", () => {
      syncBoutiqueFromForm();
      saveContent(true);
    });
    document.getElementById("exportJsonBtn")?.addEventListener("click", exportContentJson);
    document.getElementById("resetDefaultsBtn")?.addEventListener("click", () => {
      if (!confirm("Reset all Hero, Product, and Boutique & Services changes back to website defaults?")) return;
      localStorage.removeItem(CONTENT_KEY);
      content = buildDefaults();
      renderAll();
      toast("Reset to default website content.");
    });

    // Hero slide inputs & actions
    document.getElementById("addSlideBtn")?.addEventListener("click", () => {
      const id = `slide-${Date.now().toString(36)}`;
      content.heroSlides.push({
        id,
        title: "New Collection",
        description: "Describe this featured jewellery collection.",
        image: "assets/prod-duo-main.jpg",
        ctaLabel: "Explore",
        filter: "all"
      });
      content.heroSlidesNe[id] = {
        title: "New Collection",
        description: "यस Collection को छोटो विवरण लेख्नुहोस्।",
        ctaLabel: "हेर्नुहोस्"
      };
      updateSaveStatus("Unsaved changes");
      renderHeroTab();
    });

    document.getElementById("slidesList")?.addEventListener("input", (e) => {
      const el = e.target;
      const idx = Number(el.dataset.idx);
      if (Number.isNaN(idx) || !content.heroSlides[idx]) return;
      const slide = content.heroSlides[idx];
      if (el.dataset.sf) {
        slide[el.dataset.sf] = el.value;
        if (el.dataset.sf === "image") {
          el.closest(".editor-card").querySelector(".media-preview img").src = el.value;
        }
      } else if (el.dataset.sfNe) {
        content.heroSlidesNe[slide.id] = content.heroSlidesNe[slide.id] || {};
        content.heroSlidesNe[slide.id][el.dataset.sfNe] = el.value;
      }
      updateSaveStatus("Unsaved changes");
    });

    document.getElementById("slidesList")?.addEventListener("change", (e) => {
      if (e.target.dataset.slideFile !== undefined) {
        const idx = Number(e.target.dataset.slideFile);
        readFileAsDataUrl(e.target.files[0], 1280, (dataUrl) => {
          content.heroSlides[idx].image = dataUrl;
          updateSaveStatus("Unsaved changes");
          renderHeroTab();
        });
      }
    });

    document.getElementById("slidesList")?.addEventListener("click", (e) => {
      const moveBtn = e.target.closest("[data-slide-move]");
      if (moveBtn) {
        const i = Number(moveBtn.dataset.idx);
        const dir = Number(moveBtn.dataset.slideMove);
        const j = i + dir;
        if (j >= 0 && j < content.heroSlides.length) {
          [content.heroSlides[i], content.heroSlides[j]] = [content.heroSlides[j], content.heroSlides[i]];
          updateSaveStatus("Unsaved changes");
          renderHeroTab();
        }
        return;
      }
      const delBtn = e.target.closest("[data-slide-del]");
      if (delBtn && content.heroSlides.length > 1) {
        const i = Number(delBtn.dataset.slideDel);
        content.heroSlides.splice(i, 1);
        updateSaveStatus("Unsaved changes");
        renderHeroTab();
      }
    });

    // Campaign Banner preview & upload
    document.getElementById("campImage")?.addEventListener("input", (e) => {
      document.getElementById("campImgPreview").src = e.target.value;
      updateSaveStatus("Unsaved changes");
    });
    document.getElementById("campImageFile")?.addEventListener("change", (e) => {
      readFileAsDataUrl(e.target.files[0], 1440, (dataUrl) => {
        document.getElementById("campImage").value = dataUrl;
        document.getElementById("campImgPreview").src = dataUrl;
        updateSaveStatus("Unsaved changes");
      });
    });

    // Products Tab
    document.getElementById("addProductBtn")?.addEventListener("click", () => openProductEditor(null));
    document.getElementById("adminProdSearch")?.addEventListener("input", renderProductsTab);
    document.getElementById("adminProdCategory")?.addEventListener("change", renderProductsTab);

    document.getElementById("adminProductGrid")?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-prod-edit]");
      if (editBtn) return openProductEditor(editBtn.dataset.prodEdit);

      const dupBtn = e.target.closest("[data-prod-dup]");
      if (dupBtn) {
        const orig = content.products.find((p) => p.id === dupBtn.dataset.prodDup);
        if (!orig) return;
        const copy = deepClone(orig);
        copy.id = `${orig.id}-copy-${Date.now().toString(36).slice(-3)}`;
        copy.name = `${orig.name} (Copy)`;
        copy.sku = `${orig.sku}-C`;
        copy.isSpotlight = false;
        content.products.unshift(copy);
        if (content.productsNe[orig.id]) {
          content.productsNe[copy.id] = deepClone(content.productsNe[orig.id]);
        }
        saveContent(true);
        renderProductsTab();
        return;
      }

      const delBtn = e.target.closest("[data-prod-del]");
      if (delBtn) {
        const p = content.products.find((x) => x.id === delBtn.dataset.prodDel);
        if (!p || !confirm(`Delete "${p.name}"?`)) return;
        content.products = content.products.filter((x) => x.id !== p.id);
        delete content.productsNe[p.id];
        saveContent(true);
        renderProductsTab();
      }
    });

    // Product Editor Modal
    document.getElementById("closeProductEditorBtn")?.addEventListener("click", closeProductEditor);
    document.getElementById("cancelProductEditorBtn")?.addEventListener("click", closeProductEditor);
    document.getElementById("productEditorForm")?.addEventListener("submit", saveProductFromModal);
    document.getElementById("peImage")?.addEventListener("input", (e) => {
      document.getElementById("peImgPreview").src = e.target.value;
    });
    document.getElementById("peImageFile")?.addEventListener("change", (e) => {
      readFileAsDataUrl(e.target.files[0], 1024, (dataUrl) => {
        document.getElementById("peImage").value = dataUrl;
        document.getElementById("peImgPreview").src = dataUrl;
      });
    });
    document.getElementById("addSpecRowBtn")?.addEventListener("click", () => addSpecRow());
    document.getElementById("peSpecsRows")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-remove-row]")) e.target.closest(".spec-row").remove();
    });

    // Boutique Topics
    document.getElementById("addTopicBtn")?.addEventListener("click", () => {
      content.boutique.topics.push({ en: "New Topic", ne: "नयाँ विषय" });
      updateSaveStatus("Unsaved changes");
      renderBoutiqueTab();
    });
    document.getElementById("topicsList")?.addEventListener("input", (e) => {
      if (e.target.dataset.topicEn !== undefined) {
        content.boutique.topics[Number(e.target.dataset.topicEn)].en = e.target.value;
        updateSaveStatus("Unsaved changes");
      } else if (e.target.dataset.topicNe !== undefined) {
        content.boutique.topics[Number(e.target.dataset.topicNe)].ne = e.target.value;
        updateSaveStatus("Unsaved changes");
      }
    });
    document.getElementById("topicsList")?.addEventListener("click", (e) => {
      const del = e.target.closest("[data-topic-del]");
      if (del) {
        content.boutique.topics.splice(Number(del.dataset.topicDel), 1);
        updateSaveStatus("Unsaved changes");
        renderBoutiqueTab();
      }
    });
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    bindAuth();
    bindDashboardEvents();
    if (isLoggedIn()) showDashboard();
  });
})();
