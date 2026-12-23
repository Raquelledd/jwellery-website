/* ============================================================
   MELODY JEWELLERS — Store Configuration & Product Catalog
   Update WHATSAPP_NUMBER or product details here anytime.
   ============================================================ */

const STORE_CONFIG = {
  brandName: "Melody Jewellers",
  whatsappDisplay: "9841212620",
  whatsappIntl: "9779841212620", // Official Nepal +977 format for wa.me links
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
    name: "Baroque Pearl Studs",
    category: "earrings",
    collection: "Modern Baroque",
    price: 18500,
    originalPrice: null,
    badge: "Signature",
    isBestseller: true,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Luminous freshwater baroque pearl cradled inside liquid sterling silver.",
    description:
      "Each naturally unique baroque pearl is nestled in a sculptural mirror-polished silver cradle that hugs the lobe with editorial presence.",
    image: "assets/detail-baroque-earring.jpg",
    gallery: [
      "assets/detail-baroque-earring.jpg",
      "assets/prod-morph-model.jpg"
    ],
    sizes: ["One Size (22 mm)"],
    defaultSize: "One Size (22 mm)",
    specs: {
      Material: "Freshwater Pearl & 925 Silver",
      Finish: "Natural Nacre Lustre",
      Plating: "Rhodium (Tarnish-Resistant)",
      Closure: "Comfort Disc Post",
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
    sku: "MJ-RG-07",
    name: "The Morph Ring",
    category: "rings",
    collection: "Sculptural Series",
    price: 17400,
    originalPrice: null,
    badge: "Limited",
    isBestseller: true,
    isOffer: false,
    featuredHero: false,
    lookbookFour: true,
    shortDesc: "Split-crest liquid silver twin contour ring designed to sit across two planes.",
    description:
      "Sculpted organic twin lobes catch crisp studio highlights across the hand. Smooth contoured inner edges provide balanced all-day wearability.",
    image: "assets/detail-morph-ring.jpg",
    gallery: [
      "assets/detail-morph-ring.jpg",
      "assets/prod-morph-model.jpg",
      "assets/detail-baroque-earring.jpg"
    ],
    sizes: ["15.5 mm", "16 mm", "16.5 mm", "17 mm"],
    defaultSize: "16 mm",
    specs: {
      Material: "925 Sterling Silver",
      Finish: "Liquid Satin-Gloss",
      Plating: "Rhodium (Tarnish-Resistant)",
      Silhouette: "Twin Organic Crest",
      Weight: "8.2 g",
      Style: "Avant-Garde Statement"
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
    shortDesc: "Curated pairing of our Baroque Pearl Studs and The Morph Ring in gift box.",
    description:
      "Presented in our signature velvet gift box, this collector pairing unites luminous freshwater baroque pearls with fluid sculptural sterling silver.",
    image: "assets/prod-morph-model.jpg",
    gallery: [
      "assets/prod-morph-model.jpg",
      "assets/detail-baroque-earring.jpg",
      "assets/detail-morph-ring.jpg"
    ],
    sizes: ["Ring 15.5 mm", "Ring 16 mm", "Ring 16.5 mm", "Ring 17 mm"],
    defaultSize: "Ring 16 mm",
    specs: {
      Material: "Freshwater Pearl & 925 Silver",
      "Set Includes": "Baroque Studs + Morph Ring",
      Finish: "High-Gloss & Natural Nacre",
      Packaging: "Signature Velvet Keepsake Box",
      Care: "Polishing Cloth Included",
      Style: "Bridal & Evening Gift"
    }
  }
];
