/* ============================================================
   MELODY JEWELLERS — Store Configuration & Product Catalog
   Update WHATSAPP_NUMBER or product details here anytime.
   ============================================================ */

const STORE_CONFIG = {
  brandName: "Melody Jewellers",
  whatsappDisplay: "9841212620",
  whatsappIntl: "9779841212620", // Official Nepal +977 format for wa.me links
  instagramUrl: "https://www.instagram.com/melodyjwellers/",
  instagramHandle: "@melodyjwellers",
  currencySymbol: "Rs.",
  hours: "Sun – Fri: 10:30 AM – 7:00 PM"
};

const HERO_SLIDES = [
  {
    id: "modern-baroque",
    title: "Modern Baroque",
    description:
      "Celebrating natural imperfection. Baroque pearls fused with fluid, sculptural metal handcrafted for luminous poise.",
    image: "assets/prod-morph-model.jpg",
    ctaLabel: "Explore Collection",
    filter: "earrings"
  },
  {
    id: "fluid-silver",
    title: "Liquid Silver",
    description:
      "Mirror-bright sterling contours sculpted to stack effortlessly and catch soft evening light from every angle.",
    image: "assets/prod-duo-main.jpg",
    ctaLabel: "View Special Offers",
    filter: "offers"
  }
];

const PRODUCTS = [
  {
    id: "fluidity-pendant",
    sku: "MJ-NK-01",
    name: "Fluidity Pendant",
    category: "necklaces",
    collection: "Fluidity Collection",
    price: 16900,
    originalPrice: null,
    badge: "Bestseller",
    isBestseller: true,
    isOffer: false,
    featuredHero: true,
    lookbookFour: false,
    shortDesc: "Featherlight molten teardrop loop suspended on a whisper-fine sterling chain.",
    description:
      "A single hollow sculpted drop balanced on a delicate box-link chain. Designed to layer gracefully with pearl pieces or shine solo against crisp tailoring.",
    image: "assets/prod-fluidity-pendant.jpg",
    gallery: [
      "assets/prod-fluidity-pendant.jpg",
      "assets/detail-pendant-loop.jpg",
      "assets/hero-editorial-banner.jpg"
    ],
    sizes: ["16 in", "18 in", "20 in"],
    defaultSize: "18 in",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Mirror Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      "Chain Style": "Fine Adjustable Box Chain",
      PendantDrop: "26 mm Sculpted Loop",
      Style: "Minimalist Everyday"
    }
  },
  {
    id: "molten-cuff",
    sku: "MJ-BR-02",
    name: "Molten Cuff",
    category: "bracelets",
    collection: "Sculptural Series",
    price: 26800,
    originalPrice: 29500,
    badge: "Offer",
    isBestseller: true,
    isOffer: true,
    featuredHero: true,
    lookbookFour: false,
    shortDesc: "An organic open cuff silhouette inspired by the gentle motion of molten silver.",
    description:
      "Solid hand-finished curves tapering to balanced rounded terminals. Slides on smoothly for solo sculptural impact or pairs effortlessly beside a classic timepiece.",
    image: "assets/prod-molten-cuff.jpg",
    gallery: [
      "assets/prod-molten-cuff.jpg",
      "assets/prod-duo-main.jpg",
      "assets/detail-upper-bands.jpg"
    ],
    sizes: ["Small (56 mm)", "Medium (60 mm)", "Large (64 mm)"],
    defaultSize: "Medium (60 mm)",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "Mirror Liquid Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      Design: "Open Sculpted Cuff",
      Weight: "24.5 g",
      Style: "Bold Architectural"
    }
  },
  {
    id: "liquid-duo-set",
    sku: "MJ-ST-03",
    name: "The Liquid Duo Set",
    category: "rings",
    collection: "Fluidity Collection",
    price: 22900,
    originalPrice: 25800,
    badge: "Offer • Set of 2",
    isBestseller: true,
    isOffer: true,
    isSpotlight: true,
    featuredHero: false,
    lookbookFour: false,
    shortDesc: "Two distinct expressions of fluid metal: one bold sculptural band and one delicate winding ring.",
    description:
      "This curated set features two distinct expressions of fluid metal: a bold, sculptural band and a delicate, winding thread ring. Wear them stacked for a dynamic look, or style them across both hands for minimalist elegance.",
    image: "assets/prod-duo-main.jpg",
    gallery: [
      "assets/prod-duo-main.jpg",
      "assets/prod-duo-thumb2.jpg",
      "assets/detail-duo-rings-hand.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm"],
    defaultSize: "16 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      Silhouette: "Organic & Asymmetrical",
      "Set Includes": "1 Solid Band, 1 Winding Ring",
      Style: "Contemporary Minimalist"
    }
  },
  {
    id: "baroque-pearl-studs",
    sku: "MJ-ER-04",
    name: "Baroque Pearl Drops",
    category: "earrings",
    collection: "Modern Baroque",
    price: 18500,
    originalPrice: null,
    badge: "Signature",
    isBestseller: true,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Luminous freshwater baroque pearl suspended from a sculpted sterling silver hoop.",
    description:
      "Each naturally unique baroque pearl drops gracefully from an organic mirror-polished silver hoop hugger for luminous everyday-to-evening poise.",
    image: "assets/detail-baroque-earring.jpg",
    gallery: [
      "assets/detail-baroque-earring.jpg",
      "assets/prod-morph-model.jpg"
    ],
    sizes: ["One Size (32 mm)"],
    defaultSize: "One Size (32 mm)",
    specs: {
      Material: "Freshwater Pearl & 925 Silver",
      Finish: "Natural Nacre Lustre",
      Plating: "Rhodium (Tarnish-Resistant)",
      Closure: "Hinged Sculpted Hoop",
      Weight: "5.2 g per earring",
      Style: "Modern Heirloom"
    }
  },
  {
    id: "infinity-knot-ring",
    sku: "MJ-RG-05",
    name: "Infinity Knot Ring",
    category: "rings",
    collection: "Fluidity Collection",
    price: 14200,
    originalPrice: null,
    badge: "Bestseller",
    isBestseller: true,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Intertwined molten sterling silver loop inspired by timeless connection.",
    description:
      "Hand-buffed continuous sterling tubes looped gracefully into a sculptural knot. High-gloss bevels reflect warm rose and ivory highlights from every movement.",
    image: "assets/prod-duo-thumb2.jpg",
    gallery: [
      "assets/prod-duo-thumb2.jpg",
      "assets/detail-duo-rings-hand.jpg",
      "assets/prod-duo-main.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm"],
    defaultSize: "16 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "Liquid Mirror Polish",
      Plating: "Rhodium Guard",
      Silhouette: "Double-Tube Interlocked Knot",
      Weight: "6.8 g",
      Style: "Romantic Sculptural"
    }
  },
  {
    id: "liquid-void-ring",
    sku: "MJ-RG-06",
    name: "Liquid Void Ring",
    category: "rings",
    collection: "Sculptural Series",
    price: 15800,
    originalPrice: null,
    badge: "New",
    isBestseller: false,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Avant-garde openwork ribbon wave ring featured in our campaign lookbook.",
    description:
      "As seen in our Sculptural Elegance campaign, this architectural openwork wave ring frames the finger lightly while making an unmistakable editorial statement.",
    image: "assets/detail-sculpted-wave-ring.jpg",
    gallery: [
      "assets/detail-sculpted-wave-ring.jpg",
      "assets/hero-editorial-banner.jpg",
      "assets/detail-duo-rings-hand.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm", "17.5 mm"],
    defaultSize: "16.5 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      Silhouette: "Openwork Ribbon Wave",
      Weight: "7.4 g",
      Style: "Editorial Modern"
    }
  },
  {
    id: "the-morph-ring",
    sku: "MJ-NK-07",
    name: "Sculpted Layered Pendants",
    category: "necklaces",
    collection: "Sculptural Series",
    price: 17400,
    originalPrice: null,
    badge: "Limited",
    isBestseller: true,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Dual layered sterling silver necklaces pairing a molten heart loop and teardrop pendant.",
    description:
      "Two fine adjustable sterling silver chains crafted to layer seamlessly — featuring an organic open heart pendant above a sculpted hollow teardrop charm.",
    image: "assets/detail-morph-ring.jpg",
    gallery: [
      "assets/detail-morph-ring.jpg",
      "assets/prod-morph-model.jpg",
      "assets/detail-baroque-earring.jpg"
    ],
    sizes: ["16 in + 18 in", "17 in + 19 in", "18 in + 20 in"],
    defaultSize: "16 in + 18 in",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Liquid Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      "Set Includes": "2 Layered Silver Necklaces",
      Weight: "7.8 g total",
      Style: "Editorial Layering"
    }
  },
  {
    id: "wave-stacking-trio",
    sku: "MJ-ST-08",
    name: "Wave Stacking Trio",
    category: "rings",
    collection: "Fluidity Collection",
    price: 24500,
    originalPrice: 27900,
    badge: "Offer • Set of 3",
    isBestseller: true,
    isOffer: true,
    featuredHero: false,
    lookbookFour: false,
    shortDesc: "Three undulating liquid silver bands crafted to nest or scatter across fingers.",
    description:
      "A versatile trio of undulating silver wave rings that catch ambient light softly whether styled across adjacent fingers or stacked as one sculptural crest.",
    image: "assets/detail-duo-rings-hand.jpg",
    gallery: [
      "assets/detail-duo-rings-hand.jpg",
      "assets/prod-duo-main.jpg",
      "assets/detail-upper-bands.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm"],
    defaultSize: "16 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      "Set Includes": "3 Contoured Wave Rings",
      Weight: "9.6 g total",
      Style: "Modern Layering"
    }
  },
  {
    id: "contour-dome-bands",
    sku: "MJ-RG-09",
    name: "Contour Dome Bands",
    category: "rings",
    collection: "Fluidity Collection",
    price: 13200,
    originalPrice: 14900,
    badge: "Offer",
    isBestseller: false,
    isOffer: true,
    featuredHero: false,
    lookbookFour: false,
    shortDesc: "Sleek softly rounded minimalist dome bands with velvet comfort-fit interior.",
    description:
      "Clean timeless proportions elevated by subtle fluid thickness. Ideal for pairing with engagement bands, stacking, or effortless minimal daily wear.",
    image: "assets/detail-upper-bands.jpg",
    gallery: [
      "assets/detail-upper-bands.jpg",
      "assets/prod-duo-main.jpg",
      "assets/prod-duo-thumb2.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm", "17.5 mm"],
    defaultSize: "16 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "Mirror Polish",
      Plating: "Rhodium Guard",
      BandWidth: "4.2 mm Soft Dome",
      Weight: "3.8 g",
      Style: "Everyday Essential"
    }
  },
  {
    id: "solstice-drop-charm",
    sku: "MJ-NK-10",
    name: "Solstice Drop Charm",
    category: "necklaces",
    collection: "Sculptural Series",
    price: 11800,
    originalPrice: null,
    badge: "New",
    isBestseller: false,
    isOffer: false,
    featuredHero: false,
    lookbookFour: false,
    shortDesc: "Compact mirror-polished organic teardrop charm compatible with fine chains.",
    description:
      "A refined sculptural focal charm with fluid hand-finished contours. Wear solo on a slender choker chain or gift with our matching Fluidity Pendant.",
    image: "assets/detail-pendant-loop.jpg",
    gallery: [
      "assets/detail-pendant-loop.jpg",
      "assets/prod-fluidity-pendant.jpg"
    ],
    sizes: ["Charm Only", "With 16 in Chain", "With 18 in Chain"],
    defaultSize: "With 16 in Chain",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "High-Gloss Liquid Polish",
      Plating: "Rhodium (Tarnish-Resistant)",
      "Bail Opening": "Fits up to 3 mm chains",
      Weight: "4.1 g",
      Style: "Delicate Sculptural"
    }
  },
  {
    id: "aura-campaign-earring",
    sku: "MJ-ER-11",
    name: "Aura Baroque Set",
    category: "earrings",
    collection: "Modern Baroque",
    price: 29400,
    originalPrice: 32500,
    badge: "Offer • Limited",
    isBestseller: true,
    isOffer: true,
    featuredHero: false,
    lookbookFour: false,
    shortDesc: "Curated pairing of our Baroque Pearl Drops and Sculpted Layered Pendants in gift box.",
    description:
      "Presented in our signature velvet gift box, this collector pairing unites luminous freshwater baroque pearl drop earrings with our layered sculptural sterling silver necklaces.",
    image: "assets/prod-morph-model.jpg",
    gallery: [
      "assets/prod-morph-model.jpg",
      "assets/detail-baroque-earring.jpg",
      "assets/detail-morph-ring.jpg"
    ],
    sizes: ["16 in + 18 in Set", "18 in + 20 in Set"],
    defaultSize: "16 in + 18 in Set",
    specs: {
      Material: "Freshwater Pearl & 925 Silver",
      "Set Includes": "Baroque Drops + Layered Pendants",
      Finish: "High-Gloss & Natural Nacre",
      Packaging: "Signature Velvet Keepsake Box",
      Care: "Polishing Cloth Included",
      Style: "Bridal & Evening Gift"
    }
  }
];

/* ============================================================
   BILINGUAL DICTIONARY — English (en) / नेपाली (ne)
   Edit any label or product translation below.
   ============================================================ */

const UI_I18N = {
  en: {
    page_title: "Melody Jewellers — Sculptural Fine Jewellery",
    brand_name: "Melody Jewellers",
    currency: "Rs.",
    announce_text: "Complimentary gift packaging & insured delivery",
    announce_wa_label: "Official WhatsApp Enquiry:",
    nav_catalog: "Catalog",
    nav_offers: "Special Offers",
    nav_bestsellers: "Bestsellers",
    nav_collections: "Collections",
    nav_stores: "Stores",
    nav_delivery: "Delivery",
    nav_contacts: "Contacts",
    campaign_title_1: "Sculptural",
    campaign_title_2: "elegance",
    campaign_copy:
      "Explore statement pieces where avant-garde design meets flawless craftsmanship. Order or enquire directly on WhatsApp.",
    campaign_cta: "Discover More",
    catalog_eyebrow: "Curated Display",
    catalog_title_1: "Signature",
    catalog_title_2: "Collection",
    catalog_subtitle:
      "Select any piece to inspect dimensions, choose your size, or tap WhatsApp to send an instant pre-filled enquiry.",
    filter_all: "All Pieces",
    filter_rings: "Rings",
    filter_earrings: "Earrings",
    filter_necklaces: "Necklaces",
    filter_bracelets: "Bracelets",
    filter_bestseller: "Bestsellers",
    filter_offers: "Special Offers",
    catalog_search_ph: "Search piece or SKU...",
    global_search_ph: "Search rings, earrings, pearl, gold, SKU...",
    sort_featured: "Featured",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    sort_name: "Name: A–Z",
    concierge_eyebrow: "Boutique & Service",
    concierge_title_1: "Visit or connect",
    concierge_title_2: "with Melody Jewellers",
    concierge_subtitle:
      "Personal styling, custom sizing, gift wrapping, and bridal consultations — available in-store and directly over WhatsApp.",
    service_1_title: "Flagship Showroom",
    service_1_desc:
      "Open Sunday – Friday, 10:30 AM – 7:00 PM. Private viewing available upon appointment.",
    service_1_meta: "Complimentary sizing & polishing",
    service_2_title: "Insured Delivery",
    service_2_desc:
      "Sealed luxury presentation box with doorstep delivery across major cities and safe courier dispatch.",
    service_2_meta: "Free shipping above Rs. 20,000",
    service_3_title: "Official WhatsApp Desk",
    service_3_desc:
      "Direct human assistance for stock checks, live videos, custom lengths, and fast order booking.",
    copy_btn: "Copy",
    composer_eyebrow: "Instant Automated Message",
    composer_title_1: "Short",
    composer_title_2: "WhatsApp Enquiry",
    composer_desc:
      "Fill in a few quick details below — we automatically draft a concise enquiry ready to send on WhatsApp.",
    enq_name_label: "Your Name",
    enq_name_ph: "e.g. Aarati Sharma",
    enq_topic_label: "Enquiry Type",
    topic_avail: "Availability & Price",
    topic_custom: "Custom Size / Engraving",
    topic_bridal: "Bridal / Gift Set",
    topic_store: "Store Appointment",
    topic_delivery: "Delivery Details",
    enq_item_label: "Piece of Interest (Optional)",
    enq_item_general: "General Enquiry",
    enq_note_label: "Short Note (Optional)",
    enq_note_ph: "e.g. Need size 16 mm by Friday for gifting",
    preview_label: "Automated Message Preview",
    copy_text_btn: "Copy Text",
    composer_submit: "Send Automated Enquiry on WhatsApp",
    footer_tagline:
      "Contemporary sculptural jewellery crafted for luminous everyday elegance and unforgettable gifting.",
    footer_shop: "Shop",
    footer_all: "All Creations",
    footer_care: "Care & Guide",
    footer_duo: "Featured Duo Set",
    footer_size_guide: "Ring Size Guide",
    footer_contact: "Official Contact",
    footer_wa: "WhatsApp: 9841212620",
    footer_call: "Call: +977 984-1212620",
    footer_ig: "Instagram: @melodyjwellers",
    ig_follow_btn: "Follow on Instagram",
    footer_hours: "Sun – Fri: 10:30 AM – 7:00 PM",
    footer_copy: "© 2026 Melody Jewellers. All rights reserved.",
    footer_note: "Handpicked designs • Instant WhatsApp enquiry",
    floating_wa: "WhatsApp • 9841212620",
    guide_eyebrow: "Fit Assistance",
    guide_title_1: "Ring & Piece",
    guide_title_2: "Size Guide",
    guide_desc:
      "Measure the inner diameter of a well-fitting ring in millimeters, or message us on WhatsApp for quick personal guidance.",
    guide_col_dia: "Diameter (mm)",
    guide_col_circ: "Circumference",
    guide_col_us: "Standard US",
    guide_col_note: "Fit Note",
    guide_fit_1: "Slender / Pinky–Ring",
    guide_fit_2: "Classic Standard",
    guide_fit_3: "Popular Everyday Fit",
    guide_fit_4: "Comfortable / Index",
    guide_fit_5: "Relaxed Statement Fit",
    guide_cta: "Ask Sizing Help on WhatsApp",
    bag_title_1: "Shopping",
    bag_title_2: "Cart",
    wish_title_1: "My",
    wish_title_2: "Wishlist",
    breadcrumb_collections: "Collections",
    size_label: "Size",
    size_option_label: "Size / Option",
    whats_my_size: "What's my size",
    add_to_bag: "Add to Cart",
    add_bag_short: "+ Cart",
    enquire_short: "Enquire",
    wa_enquiry_btn: "WhatsApp Enquiry",
    wa_chat_btn: "Chat on WhatsApp",
    wa_enquire_full: "Enquire on WhatsApp",
    send_bag_wa: "Buy Now on WhatsApp",
    copy_bag_msg: "Copy Order Text",
    clear_cart_btn: "Clear",
    move_all_cart_btn: "Add All to Cart",
    checkout_name_ph: "Your name (optional)",
    checkout_phone_ph: "Phone number (optional)",
    checkout_address_ph: "City / Delivery address (optional)",
    delivery_label: "Delivery",
    delivery_free: "Free (above Rs. 20,000)",
    delivery_confirm: "Confirm on WhatsApp",
    estimated_total: "Total",
    remove_btn: "Remove",
    empty_title: "No matching pieces found",
    empty_desc: "Try another keyword or clear your filter to browse our full display.",
    show_all_btn: "Show All Pieces",
    bag_empty_html:
      "Your cart is empty.<br/>Tap <strong>+ Cart</strong> on any item (or heart to save in Wishlist) to get ready to buy.",
    wish_empty_html:
      "Your wishlist is empty.<br/>Tap the heart icon on any creation — it turns red and saves on this device.",
    toast_copied_phone: "Copied 9841212620",
    toast_copied_enq: "Automated enquiry copied!",
    toast_copied_bag: "Combined bag enquiry copied!",
    toast_opening_wa: "Opening WhatsApp enquiry...",
    toast_lang_switched: "Switched to English"
  },
  ne: {
    page_title: "Melody Jewellers — आधुनिक कलात्मक गरगहना",
    brand_name: "Melody Jewellers",
    currency: "रू",
    announce_text: "निःशुल्क उपहार Packaging र सुरक्षित Delivery",
    announce_wa_label: "आधिकारिक WhatsApp सोधपुछ:",
    nav_catalog: "Catalog",
    nav_offers: "विशेष Offer",
    nav_bestsellers: "Bestsellers",
    nav_collections: "Collections",
    nav_stores: "Stores",
    nav_delivery: "Delivery",
    nav_contacts: "सम्पर्क",
    campaign_title_1: "शिल्पगत",
    campaign_title_2: "सौन्दर्य",
    campaign_copy:
      "आधुनिक Design र उत्कृष्ट कालिगढीको संगम रहेका विशेष गहनाहरू हेर्नुहोस्। सीधै WhatsApp मार्फत Order वा सोधपुछ गर्नुहोस्।",
    campaign_cta: "थप हेर्नुहोस्",
    catalog_eyebrow: "विशेष प्रदर्शनी",
    catalog_title_1: "Signature",
    catalog_title_2: "Collection",
    catalog_subtitle:
      "कुनै पनि गहनामा क्लिक गरी विवरण र Size हेर्नुहोस्, वा सीधै WhatsApp बाट तत्काल सोधपुछ पठाउनुहोस्।",
    filter_all: "सबै गहना",
    filter_rings: "औँठी",
    filter_earrings: "झुम्का / Earrings",
    filter_necklaces: "हार / Necklaces",
    filter_bracelets: "बाला / Bracelets",
    filter_bestseller: "Bestsellers",
    filter_offers: "विशेष Offer",
    catalog_search_ph: "गहना वा SKU खोज्नुहोस्...",
    global_search_ph: "औँठी, झुम्का, मोती, चाँदी वा SKU खोज्नुहोस्...",
    sort_featured: "मुख्य चयन",
    sort_price_asc: "मूल्य: कम बाट धेरै",
    sort_price_desc: "मूल्य: धेरै बाट कम",
    sort_name: "नाम: A–Z",
    concierge_eyebrow: "Store तथा सेवा",
    concierge_title_1: "भेट्नुहोस् वा जोडिनुहोस्",
    concierge_title_2: "Melody Jewellers सँग",
    concierge_subtitle:
      "व्यक्तिगत Styling सल्लाह, Custom Size, उपहार Packaging र वैवाहिक परामर्श — Store मा तथा सीधै WhatsApp मा उपलब्ध।",
    service_1_title: "मुख्य Showroom",
    service_1_desc:
      "आइतबार – शुक्रबार, बिहान १०:३० – बेलुका ७:०० सम्म खुला। Appointment लिएर निजी अवलोकन गर्न सकिन्छ।",
    service_1_meta: "निःशुल्क Sizing र Polishing",
    service_2_title: "सुरक्षित Delivery",
    service_2_desc:
      "सिल गरिएको आकर्षक उपहार Box सहित प्रमुख शहरहरूमा सुरक्षित Doorstep र Courier Delivery।",
    service_2_meta: "रू २०,००० माथिको Order मा निःशुल्क Delivery",
    service_3_title: "आधिकारिक WhatsApp Desk",
    service_3_desc:
      "Stock जानकारी, Live Video, Custom Size र छिटो Order Booking का लागि प्रत्यक्ष सहयोग।",
    copy_btn: "Copy",
    composer_eyebrow: "तत्काल स्वचालित सन्देश",
    composer_title_1: "छोटो",
    composer_title_2: "WhatsApp सोधपुछ",
    composer_desc:
      "तलको सामान्य विवरण भर्नुहोस् — WhatsApp मा पठाउन मिल्ने छोटो सोधपुछ सन्देश स्वतः तयार हुन्छ।",
    enq_name_label: "तपाईंको नाम",
    enq_name_ph: "जस्तै: आरती शर्मा",
    enq_topic_label: "सोधपुछको प्रकार",
    topic_avail: "उपलब्धता र मूल्य",
    topic_custom: "Custom Size / Engraving",
    topic_bridal: "Bridal / उपहार Set",
    topic_store: "Store Appointment",
    topic_delivery: "Delivery जानकारी",
    enq_item_label: "रुचाइएको गहना (ऐच्छिक)",
    enq_item_general: "सामान्य सोधपुछ",
    enq_note_label: "छोटो नोट (ऐच्छिक)",
    enq_note_ph: "जस्तै: शुक्रबारसम्म उपहारको लागि 16 mm Size चाहिन्छ",
    preview_label: "स्वचालित सन्देश पूर्वावलोकन",
    copy_text_btn: "Copy Text",
    composer_submit: "WhatsApp मा स्वचालित सोधपुछ पठाउनुहोस्",
    footer_tagline:
      "दैनिक सुन्दरता र अविस्मरणीय उपहारका लागि कलात्मक ढङ्गले तयार पारिएका आधुनिक गहनाहरू।",
    footer_shop: "किनमेल",
    footer_all: "सबै गहनाहरू",
    footer_care: "हेरचाह र Guide",
    footer_duo: "विशेष Liquid Duo Set",
    footer_size_guide: "औँठी Size Guide",
    footer_contact: "आधिकारिक सम्पर्क",
    footer_wa: "WhatsApp: 9841212620",
    footer_call: "Call: +977 984-1212620",
    footer_ig: "Instagram: @melodyjwellers",
    ig_follow_btn: "Instagram मा Follow गर्नुहोस्",
    footer_hours: "आइतबार – शुक्रबार: 10:30 AM – 7:00 PM",
    footer_copy: "© 2026 Melody Jewellers। सर्वाधिकार सुरक्षित।",
    footer_note: "छानिएका Design • तत्काल WhatsApp सोधपुछ",
    floating_wa: "WhatsApp • 9841212620",
    guide_eyebrow: "Size सहायता",
    guide_title_1: "औँठी तथा गहना",
    guide_title_2: "Size Guide",
    guide_desc:
      "मिल्ने औँठीको भित्री व्यास मिलिमिटरमा नाप्नुहोस्, वा व्यक्तिगत सहयोगको लागि WhatsApp मा सन्देश पठाउनुहोस्।",
    guide_col_dia: "व्यास (mm)",
    guide_col_circ: "परिधि",
    guide_col_us: "Standard US",
    guide_col_note: "Fit नोट",
    guide_fit_1: "पातलो औँला / कान्छी",
    guide_fit_2: "Classic Standard",
    guide_fit_3: "दैनिक प्रयोगको लागि उपयुक्त",
    guide_fit_4: "आरामदायी / चोर औँला",
    guide_fit_5: "खुला Statement Fit",
    guide_cta: "WhatsApp मा Size सल्लाह माग्नुहोस्",
    bag_title_1: "Shopping",
    bag_title_2: "Cart",
    wish_title_1: "मेरो",
    wish_title_2: "Wishlist",
    breadcrumb_collections: "Collections",
    size_label: "Size",
    size_option_label: "Size / विकल्प",
    whats_my_size: "मेरो Size कसरी थाहा पाउने?",
    add_to_bag: "Cart मा थप्नुहोस्",
    add_bag_short: "+ Cart",
    enquire_short: "सोधपुछ",
    wa_enquiry_btn: "WhatsApp सोधपुछ",
    wa_chat_btn: "WhatsApp मा कुरा गर्नुहोस्",
    wa_enquire_full: "WhatsApp मा सोधपुछ गर्नुहोस्",
    send_bag_wa: "WhatsApp बाट किन्नुहोस्",
    copy_bag_msg: "Order Copy गर्नुहोस्",
    clear_cart_btn: "Clear",
    move_all_cart_btn: "सबै Cart मा थप्नुहोस्",
    checkout_name_ph: "तपाईंको नाम (ऐच्छिक)",
    checkout_phone_ph: "फोन नम्बर (ऐच्छिक)",
    checkout_address_ph: "शहर / Delivery ठेगाना (ऐच्छिक)",
    delivery_label: "Delivery",
    delivery_free: "निःशुल्क (रू 20,000 माथि)",
    delivery_confirm: "WhatsApp मा Confirm",
    estimated_total: "जम्मा",
    remove_btn: "हटाउनुहोस्",
    empty_title: "कुनै मिल्दो गहना भेटिएन",
    empty_desc: "अर्को शब्द खोज्नुहोस् वा सबै गहना हेर्न Filter हटाउनुहोस्।",
    show_all_btn: "सबै गहना देखाउनुहोस्",
    bag_empty_html:
      "तपाईंको Cart खाली छ।<br/>किन्न तयार हुन कुनै पनि गहनामा <strong>+ Cart</strong> थिच्नुहोस् (वा Heart थिचेर Wishlist मा Save गर्नुहोस्)।",
    wish_empty_html:
      "तपाईंको Wishlist खाली छ।<br/>कुनै पनि गहनाको Heart Icon मा थिच्नुहोस् — यो रातो हुन्छ र यही Device मा Save रहन्छ।",
    toast_copied_phone: "9841212620 Copy भयो",
    toast_copied_enq: "स्वचालित सोधपुछ सन्देश Copy भयो!",
    toast_copied_bag: "संयुक्त झोला सोधपुछ Copy भयो!",
    toast_opening_wa: "WhatsApp सोधपुछ खुल्दैछ...",
    toast_lang_switched: "नेपाली भाषामा परिवर्तन भयो"
  }
};

const CATEGORY_LABELS_NE = {
  rings: "औँठी",
  earrings: "झुम्का / Earrings",
  necklaces: "हार / Necklaces",
  bracelets: "बाला / Bracelets"
};

const COLLECTION_LABELS_NE = {
  "Fluidity Collection": "Fluidity Collection",
  "Sculptural Series": "Sculptural Series",
  "Modern Baroque": "Modern Baroque"
};

const HERO_SLIDES_NE = {
  "modern-baroque": {
    title: "Modern Baroque",
    description:
      "प्राकृतिक सौन्दर्यको सम्मान। चम्किला Baroque मोती र कलात्मक चाँदीको मिलनबाट हातैले तयार पारिएका आकर्षक गहनाहरू।",
    ctaLabel: "Collection हेर्नुहोस्"
  },
  "fluid-silver": {
    title: "Liquid Silver",
    description:
      "ऐनाजस्तै चम्किला र हल्का चाँदीका Design हरू, जुन दैनिक पहिरन र साँझको कार्यक्रम दुवैमा उस्तै शोभा दिन्छन्।",
    ctaLabel: "विशेष Offer हेर्नुहोस्"
  }
};

const PRODUCTS_NE = {
  "fluidity-pendant": {
    name: "Fluidity Pendant",
    badge: "Bestseller",
    shortDesc: "मसिनो चाँदीको सिक्रीमा झुन्डिएको हल्का र कलात्मक Drop Pendant।",
    description:
      "नाजुक Box-Link Chain मा सन्तुलित रूपमा राखिएको कलात्मक Drop Pendant। मोतीका गहनासँग Layer गर्न वा एक्लै लगाउन दुवैको लागि उत्कृष्ट।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Mirror Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      "Chain को शैली": "Adjustable Box Chain",
      "Pendant Size": "26 mm Drop",
      शैली: "दैनिक Minimalist"
    }
  },
  "molten-cuff": {
    name: "Molten Cuff",
    badge: "Offer",
    shortDesc: "पग्लिएको चाँदीको लहरजस्तै प्रेरित कलात्मक खुला Cuff बाला।",
    description:
      "हातैले तयार पारिएको सुमधुर घुमाउरो Cuff Design। एक्लै लगाउँदा पनि आकर्षक देखिने र घडीसँग जोडेर लगाउँदा पनि सुहाउने।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "Mirror Liquid Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      Design: "खुला Sculpted Cuff",
      तौल: "24.5 g",
      शैली: "आधुनिक Statement"
    }
  },
  "liquid-duo-set": {
    name: "The Liquid Duo Set",
    badge: "Offer • २ को Set",
    shortDesc: "दुई फरक कलात्मक औँठी: एउटा बोल्ड Band र एउटा नाजुक घुमाउरो औँठी।",
    description:
      "यो विशेष Set मा दुई अलग Design का चाँदीका औँठीहरू छन्: एउटा बोल्ड Sculptural Band र अर्को पातलो घुमाउरो औँठी। सँगै Stack गरेर वा दुई हातमा लगाएर Style गर्न सकिन्छ।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      आकार: "Organic & Asymmetrical",
      "Set मा समावेश": "1 Solid Band, 1 Winding औँठी",
      शैली: "आधुनिक Minimalist"
    }
  },
  "baroque-pearl-studs": {
    name: "Baroque Pearl Drops",
    badge: "Signature",
    shortDesc: "चाँदीको कलात्मक Hoop बाट झुन्डिएको चम्किलो प्राकृतिक Baroque मोती।",
    description:
      "हरेक प्राकृतिक Baroque मोती अद्वितीय हुन्छ र उच्च चमकदार चाँदीको Hoop मा आकर्षक रूपमा जडान गरिएको छ।",
    specs: {
      सामग्री: "Freshwater Pearl र 925 Silver",
      Finish: "प्राकृतिक Nacre चमक",
      Plating: "Rhodium (कालो नपर्ने)",
      Closure: "Hinged Sculpted Hoop",
      तौल: "प्रति कान 5.2 g",
      शैली: "आधुनिक Heirloom"
    }
  },
  "infinity-knot-ring": {
    name: "Infinity Knot Ring",
    badge: "Bestseller",
    shortDesc: "अटुट सम्बन्धको प्रतीकजस्तै गाँसिएको चम्किलो चाँदीको औँठी।",
    description:
      "हातैले Polish गरिएको दोहोरो चाँदीको Tube लाई कलात्मक गाँठोको आकार दिइएको छ, जसले हरेक चालमा न्यानो चमक दिन्छ।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "Liquid Mirror Polish",
      Plating: "Rhodium Guard",
      आकार: "दोहोरो Knot Design",
      तौल: "6.8 g",
      शैली: "Romantic कलात्मक"
    }
  },
  "liquid-void-ring": {
    name: "Liquid Void Ring",
    badge: "नयाँ",
    shortDesc: "हाम्रो Campaign मा देखाइएको आधुनिक Openwork Ribbon औँठी।",
    description:
      "औँलामा हल्का तर आकर्षक उपस्थिति दिने आधुनिक Openwork Wave औँठी — दैनिक तथा विशेष अवसर दुवैका लागि।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      आकार: "Openwork Ribbon Wave",
      तौल: "7.4 g",
      शैली: "Editorial आधुनिक"
    }
  },
  "the-morph-ring": {
    name: "Sculpted Layered Pendants",
    badge: "सीमित",
    shortDesc: "Open Heart Loop र Teardrop Pendant सँगै Layer गरिएको चाँदीको हार Set।",
    description:
      "दैनिक वा विशेष अवसरका लागि तयार पारिएको दुई Layered Sterling Silver Chain, जसमा Organic Heart Pendant र Hollow Teardrop Charm समावेश छन्।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Liquid Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      "Set मा समावेश": "2 Layered Silver Necklaces",
      तौल: "जम्मा 7.8 g",
      शैली: "Editorial Layering"
    }
  },
  "wave-stacking-trio": {
    name: "Wave Stacking Trio",
    badge: "Offer • ३ को Set",
    shortDesc: "एकैसाथ वा फरक-फरक औँलामा लगाउन मिल्ने तीन लहरदार चाँदीका औँठी।",
    description:
      "सजिलै मिलाएर लगाउन सकिने तीन लहरदार चाँदीका औँठीको Set, जसले सादा पोशाकलाई पनि विशेष बनाउँछ।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      "Set मा समावेश": "3 Wave औँठीहरू",
      तौल: "जम्मा 9.6 g",
      शैली: "आधुनिक Layering"
    }
  },
  "contour-dome-bands": {
    name: "Contour Dome Bands",
    badge: "Offer",
    shortDesc: "नरम गोलाकार किनारा भएको आरामदायी दैनिक चाँदीको औँठी।",
    description:
      "सफा र कालातीत आकारको औँठी, जुन Engagement Ring सँग जोड्न वा दैनिक पहिरनका लागि उत्तम छ।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "Mirror Polish",
      Plating: "Rhodium Guard",
      चौडाइ: "4.2 mm Soft Dome",
      तौल: "3.8 g",
      शैली: "दैनिक Essential"
    }
  },
  "solstice-drop-charm": {
    name: "Solstice Drop Charm",
    badge: "नयाँ",
    shortDesc: "मसिनो Chain मा लगाउन मिल्ने सानो र चम्किलो Organic Drop Charm।",
    description:
      "हातैले Finish गरिएको आकर्षक Charm — Choker Chain मा एक्लै लगाउनुहोस् वा उपहारको लागि छान्नुहोस्।",
    specs: {
      धातु: "925 Sterling Silver",
      Finish: "High-Gloss Liquid Polish",
      Plating: "Rhodium (कालो नपर्ने)",
      "Chain Fit": "3 mm सम्मको Chain मा मिल्ने",
      तौल: "4.1 g",
      शैली: "नाजुक कलात्मक"
    }
  },
  "aura-campaign-earring": {
    name: "Aura Baroque Set",
    badge: "Offer • सीमित",
    shortDesc: "उपहार Box मा Baroque Pearl Drops र Sculpted Layered Pendants को आकर्षक जोडी।",
    description:
      "हाम्रो Signature Velvet उपहार Box मा प्रस्तुत गरिएको यो Set मा चम्किलो Baroque Pearl Drops र Layered Sterling Silver हार समावेश छ।",
    specs: {
      सामग्री: "Freshwater Pearl र 925 Silver",
      "Set मा समावेश": "Baroque Drops + Layered Pendants",
      Finish: "High-Gloss & Natural Nacre",
      Packaging: "Signature Velvet Keepsake Box",
      Care: "Polishing Cloth सहित",
      शैली: "Bridal र विशेष उपहार"
    }
  }
};
