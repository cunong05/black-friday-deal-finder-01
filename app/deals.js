// Deal data for Black Friday + Cyber Monday 2026.
// Every price below was read from a deals roundup or retailer announcement
// on 27 Nov 2026 (WIB) and cross-checked against at least one other roundup
// published the same day. Sale price, usual price and store are shown on
// each card; "checked" is when this finder verified the price. Store links
// go to that store's own search for the exact product name.
export const CHECKED_AT = "27 Nov 2026, 14:00 WIB";
export const CHECKED_NOTE =
  "Prices checked 27 Nov 2026 (WIB) against retailer announcements and deals roundups published 26–27 Nov 2026. Prices move fast on Black Friday — confirm at checkout.";

export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    store: "Amazon",
    sale: 149, usual: 249,
    link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    source: "Amazon Black Friday Week, via deals diary 27 Nov 2026",
    verdict: "Great deal",
    evidence: "Lowest price ever reported for AirPods Pro 3 — $100 below list, down from $169 overnight.",
    note: "No code needed. Sold by Amazon.",
    icon: "earbuds"
  },
  {
    id: "macbook-air-13",
    name: "Apple MacBook Air 13-inch Laptop",
    category: "Laptops",
    store: "Best Buy",
    sale: 1049, usual: 1299,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13-inch+laptop",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Great deal",
    evidence: "$250 off the list price — the sharpest MacBook Air cut in Best Buy's Black Friday release.",
    note: "Black Friday sale, in store and online.",
    icon: "laptop"
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169, usual: 398,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+headphones",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Great deal",
    evidence: "$229 off — 58% below list, near the lowest price this flagship headphone ever hits.",
    note: "Over-ear, wireless noise cancelling.",
    icon: "headphones"
  },
  {
    id: "bose-qc",
    name: "Bose QuietComfort Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 169, usual: 359,
    link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones",
    source: "Yahoo shopping roundup via deals coverage, 22–27 Nov 2026",
    verdict: "Great deal",
    evidence: "53% off — described by deal editors as just about as low as this model gets.",
    note: "Black Friday Week price.",
    icon: "headphones"
  },
  {
    id: "apple-watch-s12",
    name: "Apple Watch Series 12 (GPS)",
    category: "Wearables",
    store: "Amazon",
    sale: 299, usual: 399,
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    source: "Amazon Black Friday Week, via deals diary 27 Nov 2026",
    verdict: "Good deal",
    evidence: "$100 off this year's watch — a solid early-cycle cut, not a record low.",
    note: "Starts at $299; higher bands cost more.",
    icon: "watch"
  },
  {
    id: "kindle-paperwhite",
    name: "Amazon Kindle Paperwhite",
    category: "Tech",
    store: "Amazon",
    sale: 129.99, usual: 199.99,
    link: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    source: "Amazon Black Friday Week price check, 19–27 Nov 2026",
    verdict: "Great deal",
    evidence: "35% off and $20 under its Prime Day price — a 365-day low on this listing.",
    note: "E-reader with glare-free display.",
    icon: "ereader"
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro Wireless Headphones",
    category: "Audio",
    store: "Walmart",
    sale: 99, usual: 199,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro+wireless+headphones",
    source: "Walmart Black Friday deals, via deals roundup 26 Nov 2026",
    verdict: "Great deal",
    evidence: "Half price — over-ear noise cancelling under $100 is rare for this model.",
    note: "Walmart Black Friday event, 23–29 Nov.",
    icon: "headphones"
  },
  {
    id: "switch2-mario-target",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Target",
    sale: 499.99, usual: 549.99,
    link: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Target Black Friday sale, via retailer coverage 26 Nov 2026",
    verdict: "Weak deal",
    evidence: "Only 9% off — the bundle's value is the included game, not a deep price cut.",
    note: "Includes digital Mario Kart World + 3 months online. Through 5 Dec.",
    icon: "console"
  },
  {
    id: "switch2-costco",
    name: "Nintendo Switch 2 Bundle (Costco)",
    category: "Gaming",
    store: "Costco",
    sale: 519.99, usual: 569.99,
    link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Nintendo+Switch+2+bundle",
    source: "Costco Black Friday listing, via retailer coverage 26 Nov 2026",
    verdict: "Weak deal",
    evidence: "$50 off the bundle — modest, but it adds a year of Nintendo Switch Online + Expansion Pack.",
    note: "Online, 22 Nov–5 Dec, while supplies last.",
    icon: "console"
  },
  {
    id: "hisense-75-walmart",
    name: "Hisense 75-inch H5R1 4K UHD HDR Smart Roku TV",
    category: "TVs",
    store: "Walmart",
    sale: 328, usual: 668,
    link: "https://www.walmart.com/search?q=Hisense+75-inch+H5R1+4K+Roku+TV",
    source: "Walmart Black Friday deals, via deals roundup 26 Nov 2026",
    verdict: "Great deal",
    evidence: "51% off a 75-inch 4K TV — $340 below list for a big-screen upgrade.",
    note: "Roku smart TV, HDR.",
    icon: "tv"
  },
  {
    id: "tcl-65-bestbuy",
    name: "TCL 65-inch S4CF 4K Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99, usual: 469.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF+4K+Fire+TV",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Great deal",
    evidence: "$240 off — the big-screen deal editors say to check first for a family room.",
    note: "Fire TV built in, 4K HDR.",
    icon: "tv"
  },
  {
    id: "hisense-98-bestbuy",
    name: "Hisense 98-inch QD5 Hi-QLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 800, usual: 2500,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+TV",
    source: "Best Buy Black Friday second wave, via deals diary 27 Nov 2026",
    verdict: "Great deal",
    evidence: "68% off — $1,700 below list on a 98-inch screen, the deepest TV cut of the sale.",
    note: "Second-wave doorbuster; stock is limited.",
    icon: "tv"
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99, usual: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED+laptop",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Great deal",
    evidence: "$350 off — 44% below list for an OLED touchscreen laptop under $450.",
    note: "8 GB RAM, 256 GB storage — check it fits your work.",
    icon: "laptop"
  },
  {
    id: "galaxy-s26-fe",
    name: "Samsung Galaxy S26 FE",
    category: "Tech",
    store: "Best Buy",
    sale: 499.99, usual: 699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Good deal",
    evidence: "$200 off a current-generation phone — a real cut, though carrier deals may beat it.",
    note: "Black Friday sale price, unlocked pricing varies.",
    icon: "phone"
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar Cordless Vacuum",
    category: "Home",
    store: "Walmart",
    sale: 270, usual: 600,
    link: "https://www.walmart.com/search?q=Dyson+V9+Motorbar+cordless+vacuum",
    source: "Walmart Black Friday deals, via Yahoo shopping roundup 22 Nov 2026",
    verdict: "Great deal",
    evidence: "55% off — more than half off a cordless Dyson is a genuine deal, not a routine cut.",
    note: "Cordless stick vacuum, Motorbar cleaner head.",
    icon: "vacuum"
  },
  {
    id: "dyson-v12",
    name: "Dyson V12 Detect Slim Cordless Vacuum",
    category: "Home",
    store: "Walmart",
    sale: 429.99, usual: 729.99,
    link: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim+cordless+vacuum",
    source: "Walmart Black Friday deals, via deals roundup 26 Nov 2026",
    verdict: "Good deal",
    evidence: "$300 off list — a strong cut on the slim laser-detect model.",
    note: "Slim cordless, laser dust detection.",
    icon: "vacuum"
  },
  {
    id: "shark-powerdetect",
    name: "Shark PowerDetect Speed Cordless Stick Vacuum",
    category: "Home",
    store: "Best Buy",
    sale: 199.99, usual: 499.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+cordless+vacuum",
    source: "Best Buy Black Friday release, 26 Nov 2026",
    verdict: "Great deal",
    evidence: "$300 off — 60% below list, the biggest vacuum saving in Best Buy's release.",
    note: "Cordless stick, advertised Black Friday price.",
    icon: "vacuum"
  },
  {
    id: "kitchenaid-mixer",
    name: "KitchenAid Classic 4.5-Qt Tilt-Head Stand Mixer",
    category: "Kitchen",
    store: "Target",
    sale: 279.99, usual: 399.99,
    link: "https://www.target.com/s?searchTerm=KitchenAid+Classic+4.5+stand+mixer",
    source: "Target Black Friday deals, via deals roundup 26 Nov 2026",
    verdict: "Good deal",
    evidence: "30% off a mixer that rarely drops below $300 — a real holiday low.",
    note: "Rated 4.8 stars from 13,500+ Target reviews.",
    icon: "mixer"
  },
  {
    id: "dyson-airwrap",
    name: "Dyson Airwrap Multi-Styler",
    category: "Beauty",
    store: "Amazon",
    sale: 499, usual: 650,
    link: "https://www.amazon.com/s?k=Dyson+Airwrap+Multi-Styler",
    source: "Amazon Black Friday Week, via deals coverage 26 Nov 2026",
    verdict: "Good deal",
    evidence: "$151 off — the lowest price of the year on a tool that almost never discounts.",
    note: "Beauty tool; check which attachments are included.",
    icon: "beauty"
  },
  {
    id: "picasso-tiles",
    name: "PicassoTiles 101-Piece Magnetic Tiles Set",
    category: "Toys",
    store: "Walmart",
    sale: 24.99, usual: 39.99,
    link: "https://www.walmart.com/search?q=PicassoTiles+101-piece+magnetic+tiles",
    source: "Walmart Black Friday deals, via deals roundup 26 Nov 2026",
    verdict: "Good deal",
    evidence: "38% off a STEM building toy for ages 3+ — a solid gift price.",
    note: "101 pieces, magnetic building tiles.",
    icon: "toy"
  },
  {
    id: "airtag-2",
    name: "Apple AirTag 2 (single)",
    category: "Tech",
    store: "Amazon",
    sale: 18, usual: 29,
    link: "https://www.amazon.com/s?k=Apple+AirTag+2",
    source: "Amazon Black Friday Week, via deals diary 27 Nov 2026",
    verdict: "Great deal",
    evidence: "38% off and the lowest price yet for the single AirTag 2 — $18 is a stocking-stuffer price.",
    note: "Four-pack is $80 (was $99).",
    icon: "tag"
  }
];

export const CATEGORIES = ["All", "Audio", "Laptops", "TVs", "Tech", "Wearables", "Gaming", "Home", "Kitchen", "Beauty", "Toys"];
export const STORES = ["All", "Amazon", "Walmart", "Best Buy", "Target", "Costco"];
export const DISCOUNT_FILTERS = [
  { id: "all", label: "Any discount", min: 0 },
  { id: "d30", label: "30% off or more", min: 30 },
  { id: "d50", label: "50% off or more", min: 50 }
];

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function verdictClass(verdict) {
  if (verdict === "Great deal") return "great";
  if (verdict === "Good deal") return "good";
  return "weak";
}
