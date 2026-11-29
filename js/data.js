/* ============================================================
   PAIGAH JEWELLERS – ALL EDITABLE CONTENT
   Change text, numbers, images and keys here only.
   ============================================================ */

const SITE = {
  brand: {
    name: "Paigah Jewellers",
    tagline: "By Afshan Zafar Since 2006",
    owner: "Afshan Zafar",
    sinceYear: 2006,
    logo: "images/logo.png",
    heroImage: "images/hero.jpg",
    posterImage: "images/video-poster.jpg"
  },

  contact: {
    phone: "9948630171",
    whatsappNumber: "919948630171",
    instagramHandle: "paigahjewellersbyafshanzafar",
    address: "SQ Residence, Masab Tank, Hyderabad",
    // EDIT: put your real opening hours
    hours: [
      { days: "Mon – Sat", time: "11:00 AM – 8:00 PM" },
      { days: "Sunday", time: "By appointment / exhibitions" }
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=SQ+Residence,+Masab+Tank,+Hyderabad&output=embed"
  },

  // {piece} is replaced with the piece name automatically
  whatsappMessages: {
    general: "Hello Paigah Jewellers, I would like to know more about your jewellery.",
    piece: "Hello Paigah Jewellers, I am interested in: {piece}. Please share details.",
    announcement: "Hello Paigah Jewellers, I saw your update: {piece}. Please share details."
  },

  about: {
    heading: "Our Story",
    paragraphs: [
      "Paigah Jewellers was opened in 2006 by Afshan Zafar.",
      "It started with small jewellery artwork and has since sold many handmade pieces of timeless elegance.",
      "Most of our sales happen at exhibitions, where customers can see and feel every piece in person."
    ]
  },

  marquee: ["Nawabi", "Silver 925", "Italian Silver", "Handmade"],

  // Animated counters. "auto" years = current year minus sinceYear.
  // EDIT the numbers below to your real figures.
  stats: [
    { label: "Years of Trust", value: "auto", suffix: "+" },
    { label: "Collections", value: 6, suffix: "" },
    { label: "Happy Customers", value: 500, suffix: "+" }
  ],

  collections: [
    { id: "nawabi",     name: "Premium Nawabi Jewellery",        image: "images/collections/nawabi.jpg",     blurb: "Royal designs inspired by the Nizami heritage." },
    { id: "silver925",  name: "Silver 925",                      image: "images/collections/silver925.jpg",  blurb: "Pure sterling silver, crafted to shine." },
    { id: "italian",    name: "Italian Silver",                  image: "images/collections/italian.jpg",    blurb: "Sleek, modern Italian-style silver pieces." },
    { id: "stones",     name: "Precious Stones",                 image: "images/collections/stones.jpg",     blurb: "Beautiful stones set with care." },
    { id: "imitation",  name: "Imitation Jewellery",             image: "images/collections/imitation.jpg",  blurb: "Elegant looks for every occasion." },
    { id: "gold22",     name: "6crt Jewellery with 22kt Gold Polish", image: "images/collections/gold22.jpg", blurb: "Rich gold look with lasting polish." }
  ],

  // category must match a collection id above
  // EDIT: replace with your real pieces and photos
  products: [
    { id: 1,  name: "Nawabi Choker Set",       category: "nawabi",    image: "images/products/p1.jpg" },
    { id: 2,  name: "Nawabi Jhumka Pair",      category: "nawabi",    image: "images/products/p2.jpg" },
    { id: 3,  name: "Silver 925 Pendant",      category: "silver925", image: "images/products/p3.jpg" },
    { id: 4,  name: "Silver 925 Bracelet",     category: "silver925", image: "images/products/p4.jpg" },
    { id: 5,  name: "Italian Silver Chain",    category: "italian",   image: "images/products/p5.jpg" },
    { id: 6,  name: "Italian Silver Ring",     category: "italian",   image: "images/products/p6.jpg" },
    { id: 7,  name: "Emerald Stone Necklace",  category: "stones",    image: "images/products/p7.jpg" },
    { id: 8,  name: "Ruby Stone Earrings",     category: "stones",    image: "images/products/p8.jpg" },
    { id: 9,  name: "Party Wear Haram",        category: "imitation", image: "images/products/p9.jpg" },
    { id: 10, name: "Bridal Imitation Set",    category: "imitation", image: "images/products/p10.jpg" },
    { id: 11, name: "22kt Polish Bangles",     category: "gold22",    image: "images/products/p11.jpg" },
    { id: 12, name: "22kt Polish Long Haram",  category: "gold22",    image: "images/products/p12.jpg" }
  ],

  video: {
    heading: "Our Craft",
    src: "videos/promo.mp4"
  },

  whyChooseUs: [
    { icon: "💎", title: "Purity",           text: "Honest quality in every piece, from silver 925 to gold polish." },
    { icon: "🖐️", title: "Handmade Designs", text: "Each piece is shaped with care and attention to detail." },
    { icon: "🏆", title: "Trusted Since 2006", text: "Years of happy customers and exhibition favourites." }
  ],

  // SAMPLE TEXT – replace with real customer reviews before going live
  reviews: [
    { name: "Syeda Fatima", text: "Beautiful collection, excellent quality and amazing customer service. Highly recommended!", stars: 5 },
    { name: "Adiba Alvi", text: "Absolutely loved the jewellery collection. Elegant and designs with a royal touch.", stars: 5 },
    { name: "Hina Nazneen", text: "A wonderful shopping experience! Beautiful designs, great craftsmanship.", stars: 5 }
  ],

  howToOrder: [
    { step: 1, title: "Pick a Piece",        text: "Browse our collections and choose what you love." },
    { step: 2, title: "Message Us",          text: "Tap Order on WhatsApp and send us the piece name." },
    { step: 3, title: "Confirm & Receive",   text: "We confirm the details and deliver to you." }
  ]
};

/* ============================================================
   SUPABASE (popups only) – we fill these in at the Supabase step
   Use the PUBLIC anon key only. NEVER put the service_role key here.
   ============================================================ */
const SUPABASE_CONFIG = {
  url: "",       // e.g. https://xxxxxxxx.supabase.co
  anonKey: "",   // the anon / public key
  table: "announcements"
};