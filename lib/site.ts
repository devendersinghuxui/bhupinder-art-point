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
};

export const services = [
  { name: "Hoardings & billboards", line: "Design, printing, mounting and site booking.", img: u("1699480114704-ac153307d2a0") },
  { name: "Shop sign boards", line: "ACP, letter boards and name plates for shops and clinics.", img: u("1472851294608-062f824d29cc") },
  { name: "Glow & LED boards", line: "3D glow letters, LED signs and neon that work at night.", img: u("1617575521317-d2974f3b56d2") },
  { name: "Flex & vinyl printing", line: "Banners, standees, backdrops and wall graphics.", img: u("1693031630369-bd429a57f115") },
  { name: "Vehicle branding", line: "Auto, van and bus wraps, one-way vision film.", img: u("1783330657532-b061952958c4") },
  { name: "Events & sports branding", line: "Stage backdrops, arches, boundary boards and flags.", img: u("1522778119026-d647f0596c20") },
];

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
