// All business data in one place. Edit here; the components read from it.
// Values marked DUMMY must be replaced before launch.

export const business = {
  name: "Bhupinder Art Point",
  phoneDisplay: "+91 98057 33469",
  phoneTel: "+919805733469",
  whatsapp: "919805733469",
  address: "Oberoi Complex, opp. Shoolini Temple, Shilly Road, Solan, HP 173212",
  addressShort: "Shilly Road, Solan, HP",
  mapsUrl: "https://maps.google.com/?q=Bhupinder+Art+Point+Solan",
  hours: "9 AM – 9 PM",
  gstin: "02JXTPS5277Q1Z4",
  udyam: "UDYAM-HP-XX-XXXXXXX", // DUMMY
  email: "info@bhupinderartpoint.in", // DUMMY
  agencyYears: "10+",
  ownerYears: "18+",
  projects: "500+", // DUMMY
  googleRating: "5.0",
  googleReviews: 5,
};

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// TEMPORARY stock photos from Unsplash (free licence).
// Replace each with the client's own photo in /public/images/... before launch.
const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=70`;

export const images = {
  hero: u("1635873432087-50eba4c4392d"),
  events: u("1489944440615-453fc2b6a9a9"),
  workshop: u("1503694978374-8a2fa686963a"),
  install: u("1693031630146-568e2f72db0e"),
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/govt-tenders", label: "Govt & Tenders" },
  { href: "/events-sports", label: "Events & Sports" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  name: string;
  line: string;
  img: string;
  intro: string;
  options: { name: string; use: string }[];
  forWho: string[];
  turnaround: string; // DUMMY until confirmed
  faqs: { q: string; a: string }[];
};

const commonFaqs = [
  { q: "Do you visit the site before quoting?", a: "Yes. We measure the spot and check access and mounting before we give a final price." },
  { q: "Do you give GST bills?", a: "Yes, every job comes with a proper GST invoice." },
];

export const services: Service[] = [
  {
    slug: "hoardings",
    name: "Hoardings & billboards",
    line: "Design, printing, mounting and site booking.",
    img: u("1699480114704-ac153307d2a0"),
    intro: "Roadside and rooftop hoardings that people read from a moving vehicle. We design for distance, print in-house and mount with our own team.",
    options: [
      { name: "Star flex / frontlit flex", use: "Standard hoardings, short and long campaigns" },
      { name: "Backlit flex", use: "Lit boxes and night visibility" },
      { name: "Vinyl on sunboard", use: "Smaller boards at eye level" },
      { name: "Iron frame structure", use: "New sites that need a frame built" },
    ],
    forWho: ["Govt awareness campaigns", "Builders and real estate", "Schools and colleges", "Brands and local businesses"],
    turnaround: "[X] days after design approval",
    faqs: [{ q: "Can you find a hoarding site for us?", a: "Yes. Tell us the area and we'll suggest sites and handle the booking." }, ...commonFaqs],
  },
  {
    slug: "shop-sign-boards",
    name: "Shop sign boards",
    line: "ACP, letter boards and name plates for shops and clinics.",
    img: u("1472851294608-062f824d29cc"),
    intro: "The board above your door is your first salesperson. We make shop boards that look sharp by day and stay readable for years.",
    options: [
      { name: "ACP board with vinyl", use: "Clean, long-lasting shop fronts" },
      { name: "Acrylic cut letters", use: "Premium raised lettering" },
      { name: "Steel / brass letters", use: "Offices, showrooms, institutions" },
      { name: "Name plates", use: "Clinics, homes, office cabins" },
    ],
    forWho: ["Shops and showrooms", "Clinics and hospitals", "Offices and banks", "Restaurants and cafés"],
    turnaround: "[X] days after design approval",
    faqs: [{ q: "Can you remove our old board?", a: "Yes. We take down the old board and fit the new one in the same visit." }, ...commonFaqs],
  },
  {
    slug: "glow-led-boards",
    name: "Glow & LED boards",
    line: "3D glow letters, LED signs and neon that work at night.",
    img: u("1617575521317-d2974f3b56d2"),
    intro: "Lit signs keep your business visible after dark. We build 3D glow letters, LED boards and neon-style signs with safe wiring.",
    options: [
      { name: "3D acrylic glow letters", use: "Shop fronts and showrooms" },
      { name: "LED backlit box", use: "Bright, even light on one panel" },
      { name: "Neon-style LED flex", use: "Cafés, salons, indoor walls" },
      { name: "Scrolling LED display", use: "Changing messages and offers" },
    ],
    forWho: ["Shops open in the evening", "Restaurants and cafés", "Hotels and resorts", "Showrooms"],
    turnaround: "[X] days after design approval",
    faqs: [{ q: "How much electricity does it use?", a: "LED boards use very little power. We'll tell you the wattage before you order." }, ...commonFaqs],
  },
  {
    slug: "flex-vinyl-printing",
    name: "Flex & vinyl printing",
    line: "Banners, standees, backdrops and wall graphics.",
    img: u("1693031630369-bd429a57f115"),
    intro: "Large-format printing for anything from one banner to a full campaign. Printed in-house, so urgent jobs move fast.",
    options: [
      { name: "Flex banners", use: "Events, offers, announcements" },
      { name: "Roll-up standees", use: "Counters, exhibitions, lobbies" },
      { name: "Vinyl stickers", use: "Glass, walls, vehicles, products" },
      { name: "One-way vision film", use: "Shop glass and vehicle windows" },
    ],
    forWho: ["Shops running offers", "Event organisers", "Schools and institutes", "Political and social campaigns"],
    turnaround: "[X] days, same-day on request",
    faqs: [{ q: "Can you print from our own design?", a: "Yes. Send the file on WhatsApp and we'll check it before printing." }, ...commonFaqs],
  },
  {
    slug: "vehicle-branding",
    name: "Vehicle branding",
    line: "Auto, van and bus wraps, one-way vision film.",
    img: u("1783330657532-b061952958c4"),
    intro: "A branded vehicle carries your message across town every day. We wrap autos, vans, buses and cars with vinyl that lasts.",
    options: [
      { name: "Full wrap", use: "Maximum visibility, whole vehicle" },
      { name: "Partial wrap / side panels", use: "Lower cost, key areas only" },
      { name: "Window one-way vision", use: "Rear and side glass" },
      { name: "Fleet stickers", use: "Logos and numbers across many vehicles" },
    ],
    forWho: ["Delivery and service vans", "School buses", "Campaign vehicles", "Taxi and auto fleets"],
    turnaround: "[X] days per vehicle",
    faqs: [{ q: "Will the vinyl damage the paint?", a: "No. Quality vinyl comes off cleanly when removed properly." }, ...commonFaqs],
  },
  {
    slug: "events-sports-branding",
    name: "Events & sports branding",
    line: "Stage backdrops, arches, boundary boards and flags.",
    img: u("1522778119026-d647f0596c20"),
    intro: "Everything an event needs to look organised, delivered and set up on site before the guests arrive.",
    options: [
      { name: "Stage backdrops", use: "Functions, award nights, melas" },
      { name: "Entry arches and gates", use: "Venue entrances" },
      { name: "Boundary and perimeter boards", use: "Tournaments and sports days" },
      { name: "Flags, standees, sponsor walls", use: "Sponsors and directions" },
    ],
    forWho: ["Tournament organisers", "Schools and colleges", "Govt functions", "Weddings and corporate events"],
    turnaround: "As fast as [X] days for urgent events",
    faqs: [{ q: "Do you set up at the venue?", a: "Yes. Our team installs on site and can take everything down after the event." }, ...commonFaqs],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const workFilters = ["All", "Hoardings", "Shop boards", "Glow / LED", "Vehicles", "Govt", "Events & Sports"] as const;
export type WorkTag = (typeof workFilters)[number];

// DUMMY project names and details
export const work: { name: string; meta: string; tag: Exclude<WorkTag, "All">; img: string }[] = [
  { name: "Highway hoarding", meta: "Solan · 20 × 10 ft · Star flex", tag: "Hoardings", img: u("1533069027836-fa937181a8ce") },
  { name: "Café glow sign", meta: "Solan · 3D glow letters", tag: "Glow / LED", img: u("1543332164-6e82f355badc") },
  { name: "Campus signage", meta: "Nauni · Directional boards", tag: "Govt", img: u("1663946179345-41483ed01b41") },
  { name: "Shop front board", meta: "Solan · Wooden letter board", tag: "Shop boards", img: u("1576501161309-37635f837061") },
  { name: "Tournament boundary boards", meta: "Himachal · 40 boards", tag: "Events & Sports", img: u("1629217855633-79a6925d6c47") },
  { name: "Delivery van wrap", meta: "Solan · Full wrap", tag: "Vehicles", img: u("1780576169144-92b9f786494f") },
];

export const steps = [
  { t: "Inquiry", d: "Call, WhatsApp or the form." },
  { t: "Site visit", d: "We measure and check the spot." },
  { t: "Design & approval", d: "You approve before we print." },
  { t: "Printing", d: "Done in-house, quality checked." },
  { t: "Installation", d: "Our team fits it on site." },
];

export const reasons = [
  { t: "In-house printing", d: "No middleman, faster delivery" },
  { t: "Site visit included", d: "We measure before we quote" },
  { t: "Our own install team", d: "Safe, neat, on time" },
  { t: "Tender-ready papers", d: "GST bills, all documents" },
];

export const govtClients = [
  { name: "Dr. Y.S. Parmar University of Horticulture & Forestry", meta: "Nauni, Solan · Campus signage [work, year]" },
  { name: "Mini Secretariat, Solan", meta: "Office signage and notice boards [work, year]" },
];

// DUMMY: replace with real Google reviews
export const reviews = [
  { who: "Shop owner, Solan", text: "Real Google review text goes here." },
  { who: "Event organiser", text: "Real Google review text goes here." },
  { who: "School / institute", text: "Real Google review text goes here." },
];

export const serviceOptions = ["Hoarding", "Shop sign board", "Glow / LED board", "Flex & vinyl", "Vehicle branding", "Event setup", "Govt / tender work"];
export const sourceOptions = ["Friend / referral", "Google", "Saw your work", "Event", "Other"];

// DUMMY: more past govt work rows; confirm details with the owner
export const govtWork = [
  { dept: "Dr. Y.S. Parmar University of Horticulture & Forestry", work: "Campus signage [confirm]", year: "[Year]", place: "Nauni, Solan" },
  { dept: "Mini Secretariat", work: "Office signage and notice boards [confirm]", year: "[Year]", place: "Solan" },
  { dept: "[Department]", work: "[Awareness campaign hoardings]", year: "[Year]", place: "[District]" },
];

export const govtHandles = [
  "Scheme and awareness campaign hoardings",
  "Office signage, name boards and notice boards",
  "Banners and backdrops for govt functions",
  "Directional and campus signage",
  "Flex printing in bulk for district-wide drives",
  "Vehicle branding for campaign vans",
];

export const eventItems = [
  "Stage backdrops", "Entry arches", "Boundary and perimeter boards", "Sponsor walls",
  "Flags and buntings", "Roll-up standees", "Team and player banners", "Direction and ID signage",
];

export const eventTypes = ["Tournaments", "School sports days", "Melas and fairs", "Govt functions", "Political and social events", "Weddings", "Corporate events"];

// Sample kits; item lists only. No prices until the owner confirms them.
export const eventKits = [
  { name: "Starter", for: "Small functions", items: ["1 stage backdrop", "2 standees", "Entry banner"] },
  { name: "Standard", for: "School and college events", items: ["Stage backdrop", "Entry arch", "6 standees", "Direction signage"] },
  { name: "Full event", for: "Tournaments and large events", items: ["Stage backdrop", "Entry arch", "Boundary boards", "Sponsor wall", "Flags", "On-site setup team"] },
];
