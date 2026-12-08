// All business data in one place. Edit here; the components read from it.
// Values marked DUMMY must be replaced before launch.

export const business = {
  name: "Bhupinder Art Point",
  owner: "Bhupender Panth",
  phoneDisplay: "+91 98057 33469",
  phoneTel: "+919805733469",
  phone2Display: "+91 82192 06594",
  phone2Tel: "+918219206594",
  whatsapp: "919805733469",
  address: "Shop No. 3, Oberoi Complex, opp. Shoolini Temple, Shilly Road, Solan, HP 173212",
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
  hero: "/images/work/college-of-horticulture-sign.jpg",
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
    img: "/images/work/angrish-pharma-shop-board.jpg",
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
    img: "/images/work/chemist-led-box.jpg",
    intro: "Lit signs keep your business visible after dark. We build 3D glow letters, LED boards and neon-style signs with safe wiring.",
    options: [
      { name: "3D acrylic glow letters", use: "Shop fronts and showrooms" },
      { name: "LED backlit box", use: "Bright, even light on one panel" },
      { name: "Neon-style LED flex", use: "Cafés, salons, indoor walls" },
      { name: "Scrolling LED display", use: "Changing messages and offers" },
      { name: "LED sign box", use: "Bilingual chemist and clinic signs" },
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
  {
    slug: "name-plates-honour-boards",
    name: "Name plates & honour boards",
    line: "Officer name plates, honour rolls and office boards.",
    img: "/images/work/iti-rajgarh-honour-roll.jpg",
    intro: "Name plates for officers and homes, and honour boards that list a department's heads for decades. Neat lettering in English and Hindi, made to be updated.",
    options: [
      { name: "Acrylic name plates", use: "Officer desks, cabins, doors" },
      { name: "Brass-finish name boards", use: "Residences and office gates" },
      { name: "Honour boards / roll of principals", use: "Schools, colleges, govt offices" },
      { name: "Name updates on old boards", use: "Adding a new name to an existing board" },
    ],
    forWho: ["Govt officers and departments", "Schools, colleges and ITIs", "Universities", "Homes and offices"],
    turnaround: "[X] days",
    faqs: [{ q: "Can you add a new name to our existing honour board?", a: "Yes. We match the lettering and add the new name on site or at our shop." }, ...commonFaqs],
  },
  {
    slug: "led-clip-boards",
    name: "LED clip boards",
    line: "Slim LED frames with clip-on edges. Change the poster in seconds.",
    img: u("1556711905-4bd1b6603275"),
    intro: "LED clip boards are slim, evenly lit frames whose edges snap open, so you can swap the printed poster without tools. Good for menus, offers and notices that change often.",
    options: [
      { name: "Single-sided LED clip frame", use: "Walls and counters" },
      { name: "Double-sided hanging frame", use: "Shop entrances, visible both ways" },
      { name: "A4 / A3 desk frames", use: "Reception desks and counters" },
      { name: "Custom sizes", use: "Any size for menus and notices" },
    ],
    forWho: ["Restaurants and cafés", "Chemists and clinics", "Showrooms", "Offices and receptions"],
    turnaround: "[X] days",
    faqs: [{ q: "Do you print the posters too?", a: "Yes. We print the first poster with the frame and can print new ones whenever you change your offer." }, ...commonFaqs],
  },
  {
    slug: "trophies-mementos",
    name: "Trophies & mementos",
    line: "Trophies, mementos and award plaques with your text.",
    img: u("1578269174936-2709b6aeb913"),
    intro: "Trophies and mementos for sports days, functions and felicitations, with engraved or printed text and logos.",
    options: [
      { name: "Trophies", use: "Tournaments and sports days" },
      { name: "Wooden / acrylic mementos", use: "Felicitations and guests" },
      { name: "Award plaques", use: "Staff and service awards" },
      { name: "Medals", use: "Participants and winners" },
    ],
    forWho: ["Schools and colleges", "Tournament organisers", "Govt functions", "Companies"],
    turnaround: "[X] days",
    faqs: [{ q: "Can you add our logo and names?", a: "Yes. Send the list of names and the logo, and we'll show you a proof first." }, ...commonFaqs],
  },
  {
    slug: "printing-stationery",
    name: "Printing & stationery",
    line: "Visiting cards, bill books, pamphlets, leaflets and clip boards.",
    img: u("1718670013921-2f144aba173a"),
    intro: "Everyday business printing, designed and printed in one place: from visiting cards and bill books to pamphlets for your next offer.",
    options: [
      { name: "Visiting cards", use: "Single or double side, many finishes" },
      { name: "Bill books", use: "Numbered, with carbon copies" },
      { name: "Pamphlets and leaflets", use: "Offers, events, awareness" },
      { name: "Printed clip boards", use: "Offices, schools, field staff" },
    ],
    forWho: ["Shops and small businesses", "Clinics and offices", "Schools", "Event organisers"],
    turnaround: "[X] days",
    faqs: [{ q: "Can you design it for us?", a: "Yes. Tell us what you need and we'll design it before printing." }, ...commonFaqs],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const workFilters = ["All", "Govt", "Name plates & honour boards", "Shop boards", "Glow / LED"] as const;
export type WorkTag = (typeof workFilters)[number];

// Real work by the client (photos in /public/images/work)
export const work: { name: string; meta: string; tag: Exclude<WorkTag, "All">; img: string }[] = [
  { name: "College of Horticulture entrance sign", meta: "Dr. Y.S. Parmar University, Nauni", tag: "Govt", img: "/images/work/college-of-horticulture-sign.jpg" },
  { name: "Angrish Pharma shop board", meta: "Flex board with contact strip", tag: "Shop boards", img: "/images/work/angrish-pharma-shop-board.jpg" },
  { name: "Chemist LED sign box", meta: "Bilingual LED light box", tag: "Glow / LED", img: "/images/work/chemist-led-box.jpg" },
  { name: "Roll of Principal honour board", meta: "Govt. ITI Rajgarh, Sirmour", tag: "Name plates & honour boards", img: "/images/work/iti-rajgarh-honour-roll.jpg" },
  { name: "Department honour board", meta: "Floriculture & Landscape Architecture, Dr. Y.S. Parmar University", tag: "Name plates & honour boards", img: "/images/work/yspu-floriculture-honour-board.jpg" },
  { name: "Resource centre information board", meta: "DIET Solan · Samagra Shiksha", tag: "Govt", img: "/images/work/diet-solan-info-board.jpg" },
  { name: "Jiladhish Niwas name board", meta: "Brass-finish name board in Hindi", tag: "Govt", img: "/images/work/jiladhish-niwas-name-board.jpg" },
  { name: "Officer name plate", meta: "Black acrylic with gold lettering", tag: "Name plates & honour boards", img: "/images/work/officer-name-plate.jpg" },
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

export const serviceOptions = ["Hoarding", "Shop sign board", "Glow / LED board", "LED clip board", "Name plate / honour board", "Flex & vinyl", "Vehicle branding", "Event setup", "Trophies & mementos", "Printing & stationery", "Govt / tender work"];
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
