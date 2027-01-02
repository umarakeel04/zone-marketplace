export const directoryCategories = [
  { name: "Groceries", description: "Fresh produce, staples & household essentials", icon: "groceries", color: "#53d9b1", aliases: ["grocery", "grocers"] },
  { name: "Electronics", description: "Mobiles, computers & accessories", icon: "electronics", color: "#8cb5ff", aliases: ["electronic", "gadgets", "tech"] },
  { name: "Gifts", description: "Flowers, hampers & personalised gifts", icon: "gifts", color: "#f6a5d6", aliases: ["gift", "gifting"] },
  { name: "Salons", description: "Beauty, hair care & grooming", icon: "salons", color: "#c4a3ff", aliases: ["salon", "saloon", "beauty"] },
  { name: "Hotels", description: "Hotels, stays & accommodation", icon: "hotels", color: "#f6c27b", aliases: ["hotel", "accommodation", "lodging"] },
  { name: "Restaurants", description: "Dining, cafés & catering", icon: "restaurants", color: "#ff9483", aliases: ["restaurant", "dining", "food"] },
  { name: "Healthcare", description: "Clinics, diagnostics & wellness", icon: "healthcare", color: "#76d7e7", aliases: ["health", "medical"] },
  { name: "Home Services", description: "Repair, cleaning & maintenance", icon: "home", color: "#acd18c", aliases: ["home maintenance", "repairs"] },
  { name: "Automobiles", description: "Vehicle care, parts & accessories", icon: "auto", color: "#f9b284", aliases: ["automotive", "auto"] },
  { name: "Textiles & Apparel", description: "Fabrics, clothing & garment suppliers", icon: "textile", color: "#e6b5ff", aliases: ["textile", "apparel", "fabric"] },
  { name: "Industrial Supplies", description: "Tools, machinery & components", icon: "industrial", color: "#8fafff", aliases: ["industry", "industrial", "engineering"] },
  { name: "Construction", description: "Building materials & contractors", icon: "construction", color: "#e9d295", aliases: ["building", "construction"] },
  { name: "Education", description: "Training, tutors & learning resources", icon: "education", color: "#b5d3ff", aliases: ["learning", "education", "courses"] },
  { name: "Business Services", description: "Printing, design, IT & consulting", icon: "business", color: "#9be1c9", aliases: ["business solutions", "services"] },
] as const;
export type DirectoryCategory = typeof directoryCategories[number]["name"];

export const cities = [
  { name: "Coimbatore", state: "Tamil Nadu", areas: ["RS Puram", "Peelamedu", "Gandhipuram", "Saibaba Colony"] },
  { name: "Chennai", state: "Tamil Nadu", areas: ["Anna Nagar", "T. Nagar", "Velachery", "Guindy"] },
  { name: "Bengaluru", state: "Karnataka", areas: ["Indiranagar", "Whitefield", "Koramangala", "Jayanagar"] },
  { name: "Hyderabad", state: "Telangana", areas: ["Madhapur", "Gachibowli", "Kukatpally", "Secunderabad"] },
  { name: "Mumbai", state: "Maharashtra", areas: ["Andheri", "Dadar", "Powai", "Borivali"] },
  { name: "Delhi", state: "Delhi", areas: ["Dwarka", "Rohini", "Lajpat Nagar", "Karol Bagh"] },
] as const;

export type BusinessType = "Retailer" | "Service provider" | "Manufacturer" | "Wholesaler";
export const businessTypes: BusinessType[] = ["Retailer", "Service provider", "Manufacturer", "Wholesaler"];

export type AvailabilityStatus = "in_stock" | "made_to_order" | "booking_open" | "on_enquiry";
export const availabilityLabels: Record<AvailabilityStatus, string> = {
  in_stock: "In stock",
  made_to_order: "Made to order",
  booking_open: "Booking open",
  on_enquiry: "On enquiry",
};

export type ProductDetail = {
  name: string;
  description: string;
  price?: string;
};

export type SampleReview = {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
};

type Seed = {
  name: string;
  type: BusinessType;
  offer: string;
  products: string[];
  price: string;
  description: string;
  moq?: string;
  availability?: AvailabilityStatus;
  deliveryAvailable?: boolean;
};

const examples: Record<DirectoryCategory, [Seed, Seed]> = {
  Groceries: [
    { name: "Greenbasket Market", type: "Retailer", offer: "Fresh vegetables & daily essentials", products: ["Fresh vegetables", "Seasonal fruit", "Rice", "Pantry staples"], price: "₹40 / pack", description: "A neighbourhood grocery concept stocking farm-fresh produce, grains, and everyday household essentials.", availability: "in_stock", deliveryAvailable: true },
    { name: "Harvestlane Traders", type: "Wholesaler", offer: "Rice, pulses & bulk groceries", products: ["Rice", "Dal", "Pulses", "Cooking oil"], price: "₹55 / kg", moq: "25 kg", description: "A bulk grocery supplier concept serving kirana stores, cloud kitchens, and event caterers with consistent staple sourcing.", availability: "in_stock", deliveryAvailable: true },
  ],
  Electronics: [
    { name: "Pixelnest Electronics", type: "Retailer", offer: "Laptops, mobiles & accessories", products: ["Laptops", "Smartphones", "Headphones", "Chargers", "Gaming laptops", "Laptop accessories"], price: "₹699 / accessory", description: "A consumer electronics concept offering everyday notebooks, mobile devices, audio gear, and reliable charging accessories.", availability: "in_stock", deliveryAvailable: true },
    { name: "Circuitbay Systems", type: "Wholesaler", offer: "Computer parts & networking equipment", products: ["SSD", "RAM", "Routers", "Computer accessories"], price: "₹850 / unit", moq: "5 units", description: "A computer hardware supply concept supporting offices, system integrators, and retail electronics outlets.", availability: "in_stock", deliveryAvailable: true },
  ],
  Gifts: [
    { name: "Petal & Parcel", type: "Retailer", offer: "Flowers & customised gift hampers", products: ["Flower bouquets", "Gift baskets", "Personalised mugs", "Cards"], price: "₹399 / gift", description: "A gifting studio concept curating celebration hampers, fresh bouquets, and thoughtful keepsake bundles.", availability: "in_stock", deliveryAvailable: true },
    { name: "Ribboncraft Gifts", type: "Manufacturer", offer: "Bulk corporate gifts", products: ["Branded notebooks", "Gift boxes", "Trophies", "Custom merchandise"], price: "₹180 / piece", moq: "25 pieces", description: "A personalised gift manufacturing concept designed for corporate onboarding kits, conferences, and festive campaigns.", availability: "made_to_order", deliveryAvailable: true },
  ],
  Salons: [
    { name: "Velvetstrand Studio", type: "Service provider", offer: "Haircuts, styling & grooming", products: ["Haircut", "Hair styling", "Beard grooming", "Hair spa"], price: "₹350 / service", description: "A contemporary salon concept offering everyday haircuts, textured styling, and restorative hair spa treatments.", availability: "booking_open", deliveryAvailable: false },
    { name: "Glowleaf Beauty", type: "Service provider", offer: "Beauty & occasion makeup", products: ["Facial", "Makeup", "Manicure", "Bridal styling"], price: "₹600 / service", description: "A beauty studio concept specialising in skin care rituals, manicures, and occasion makeup appointments.", availability: "booking_open", deliveryAvailable: true },
  ],
  Hotels: [
    { name: "Cedarstay Rooms", type: "Service provider", offer: "Comfortable business & leisure stays", products: ["Standard room", "Deluxe room", "Wi-Fi", "Breakfast"], price: "₹1,600 / night", description: "A modern city hotel concept with well-lit rooms, work-friendly desks, and flexible check-in for business travel.", availability: "booking_open", deliveryAvailable: false },
    { name: "Havenbridge Inn", type: "Service provider", offer: "Short stays & serviced accommodation", products: ["Family room", "Extended stay", "Serviced apartment", "Parking"], price: "₹1,950 / night", description: "A guest accommodation concept suited for visiting families, relocation stays, and extended project assignments.", availability: "booking_open", deliveryAvailable: false },
  ],
  Restaurants: [
    { name: "Saffronlane Kitchen", type: "Service provider", offer: "South Indian meals & snacks", products: ["Meals", "Dosa", "Biryani", "Takeaway"], price: "₹180 / meal", description: "A casual dining concept focused on comforting regional meals, crisp dosas, biryani, and speedy takeaway boxes.", availability: "in_stock", deliveryAvailable: true },
    { name: "Gatherplate Catering", type: "Service provider", offer: "Event & corporate catering", products: ["Buffet", "Office lunch", "Wedding catering", "Snack boxes"], price: "₹250 / person", moq: "20 people", description: "An event catering concept handling weekday office lunches, conference snack boxes, and full festive buffets.", availability: "booking_open", deliveryAvailable: true },
  ],
  Healthcare: [
    { name: "Clearpath Wellness", type: "Service provider", offer: "General clinic & wellness appointments", products: ["General consultation", "Wellness visit", "Health check"], price: "₹500 / visit", description: "A fictional clinic listing for demonstrating healthcare category discovery; not a source of medical advice.", availability: "booking_open", deliveryAvailable: false },
    { name: "Orchard Diagnostics", type: "Service provider", offer: "Diagnostic lab & health check appointments", products: ["Blood test", "Health check", "Lab screening"], price: "₹750 / package", description: "A fictional diagnostic centre concept. No appointments or clinical services are available in this demo.", availability: "booking_open", deliveryAvailable: true },
  ],
  "Home Services": [
    { name: "Fixhaven Services", type: "Service provider", offer: "Plumbing, electrical & home repairs", products: ["Plumbing", "Electrician", "Home repair", "AC service"], price: "₹299 / visit", description: "A home maintenance service concept covering plumbing leaks, electrical diagnostics, appliance checks, and routine repairs.", availability: "booking_open", deliveryAvailable: true },
    { name: "Neatspace Care", type: "Service provider", offer: "Home & office deep cleaning", products: ["Home cleaning", "Office cleaning", "Sofa cleaning", "Deep cleaning"], price: "₹899 / service", description: "A cleaning service concept focused on thorough kitchen, bathroom, upholstery, and commercial workspace care.", availability: "booking_open", deliveryAvailable: true },
  ],
  Automobiles: [
    { name: "Torquecrest Auto", type: "Service provider", offer: "Car and bike servicing", products: ["Car service", "Bike service", "Oil change", "Vehicle repair"], price: "₹799 / service", description: "An automobile workshop concept offering periodic servicing, brake inspections, oil changes, and tune-ups.", availability: "booking_open", deliveryAvailable: false },
    { name: "Roadline Components", type: "Wholesaler", offer: "Automotive parts & accessories", products: ["Brake pads", "Filters", "Car accessories", "Spare parts"], price: "₹350 / unit", moq: "10 units", description: "An automotive parts supply concept stocking replacement brake components, filters, and workshop accessories.", availability: "in_stock", deliveryAvailable: true },
  ],
  "Textiles & Apparel": [
    { name: "Loomcrest Textiles", type: "Manufacturer", offer: "Cotton fabrics & woven materials", products: ["Cotton fabric", "Woven fabric", "Yarn", "Uniform fabric"], price: "₹120 / metre", moq: "50 metres", description: "A textile manufacturer concept serving garment studios, uniform buyers, and regional apparel brands.", availability: "made_to_order", deliveryAvailable: true },
    { name: "Threadbay Apparel", type: "Wholesaler", offer: "Ready-made garments & uniforms", products: ["T-shirts", "Shirts", "Uniforms", "Garments"], price: "₹220 / piece", moq: "20 pieces", description: "A garment supplier concept offering ready-to-dispatch basics, team uniforms, and custom-sized bulk runs.", availability: "in_stock", deliveryAvailable: true },
  ],
  "Industrial Supplies": [
    { name: "Forgeline Industries", type: "Manufacturer", offer: "Industrial pumps & motors", products: ["Water pump", "Industrial motor", "Centrifugal pump", "Machinery"], price: "₹3,800 / unit", moq: "2 units", description: "An industrial equipment concept supporting plant maintenance teams, OEM assemblers, and technical procurement.", availability: "made_to_order", deliveryAvailable: true },
    { name: "Gearbridge Tools", type: "Wholesaler", offer: "Hand tools & engineering components", products: ["Hand tools", "Bearings", "Fasteners", "Power tools"], price: "₹290 / unit", moq: "10 units", description: "An engineering supply concept supplying workshops, fabricators, and contractors with tools and hardware.", availability: "in_stock", deliveryAvailable: true },
  ],
  Construction: [
    { name: "Stonegrid Materials", type: "Wholesaler", offer: "Cement, tiles & building supplies", products: ["Cement", "Tiles", "Steel", "Building materials"], price: "₹360 / bag", moq: "20 bags", description: "A construction materials concept supplying residential builds, interior renovations, and site procurement teams.", availability: "in_stock", deliveryAvailable: true },
    { name: "Buildhaven Works", type: "Service provider", offer: "Renovation & civil contracting", products: ["Renovation", "Civil work", "Painting", "Interior work"], price: "Quote on enquiry", description: "A contractor concept handling turnkey interior remodelling, civil alterations, and exterior painting works.", availability: "on_enquiry", deliveryAvailable: false },
  ],
  Education: [
    { name: "Brightpath Learning", type: "Service provider", offer: "School tuition & academic coaching", products: ["Math tuition", "Science tuition", "Online classes", "Exam preparation"], price: "₹1,200 / month", description: "A tutoring concept supporting school learners with structured math, science, and exam-readiness batches.", availability: "booking_open", deliveryAvailable: false },
    { name: "Skillnest Academy", type: "Service provider", offer: "Technology & professional training", products: ["Python", "React", "Computer training", "Design courses"], price: "₹2,500 / course", description: "A career skills training concept offering practical software, web development, and product design cohorts.", availability: "booking_open", deliveryAvailable: false },
  ],
  "Business Services": [
    { name: "Paperbeam Prints", type: "Manufacturer", offer: "Commercial printing & packaging", products: ["Business cards", "Brochures", "Labels", "Packaging"], price: "₹250 / order", moq: "100 pieces", description: "A business printing concept producing rigid boxes, matte brochures, stickers, and retail packaging sleeves.", availability: "made_to_order", deliveryAvailable: true },
    { name: "Stackleaf Solutions", type: "Service provider", offer: "Web design & business software", products: ["Website development", "Software", "Brand design", "IT consulting"], price: "Quote on enquiry", description: "A digital services concept partnering with growing businesses on web platforms, brand identity, and internal tools.", availability: "on_enquiry", deliveryAvailable: true },
  ],
};

export type BusinessHours = { days: readonly number[]; start: number; end: number };

export type Listing = Seed & {
  id: string;
  category: DirectoryCategory;
  city: string;
  state: string;
  locality: string;
  rating: number;
  reviews: number;
  response: string;
  hours: BusinessHours;
  priceValue: number | null;
  priceUnit: string | null;
  moqValue: number | null;
  moqUnit: string | null;
  availability: AvailabilityStatus;
  deliveryAvailable: boolean;
  distanceKm: number;
  featured: boolean;
  serviceArea: string;
  productDetails: ProductDetail[];
  sampleReviews: SampleReview[];
  /** Optional real product or business photograph URL supplied by a backend. */
  thumbnailUrl?: string;
  /** Optional real vendor logo URL supplied by a backend. */
  logoUrl?: string;
  /** Genuine verification flag. Never set on fictional demo listings. */
  verified?: boolean;
};

export function getBusinessDisplayName(listing: Listing): string {
  return listing.name.split(" · ")[0];
}

// The demo uses a shared trading name and a city suffix for each branch.
// Group after filtering and sorting so the first branch is the best match.
export function groupBranches(results: readonly Listing[]) {
  const groups = new Map<string, Listing[]>();
  for (const listing of results) {
    const name = getBusinessDisplayName(listing);
    const branches = groups.get(name);
    if (branches) branches.push(listing);
    else groups.set(name, [listing]);
  }
  return Array.from(groups, ([name, branches]) => ({ name, branches }));
}

export function isVerifiedListing(listing: Listing): boolean {
  return listing.verified === true;
}

export function getVendorInitials(name: string): string {
  const clean = name.split(" · ")[0].replace(/[^\p{L}\p{N}\s]+/gu, " ").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return "ZB";
}

export function parsePriceParts(price: string): { value: string; unit: string | null } {
  const slashIndex = price.indexOf(" / ");
  if (slashIndex === -1) return { value: price, unit: null };
  return { value: price.slice(0, slashIndex).trim(), unit: price.slice(slashIndex + 3).trim() };
}

function parseNumericPrice(price: string): number | null {
  const match = price.match(/₹\s*([\d,]+(?:\.\d+)?)/);
  if (!match) return null;
  const parsed = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseQuantityInput(raw?: string): { value: number; unit: string | null } | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Accept ungrouped, Indian and international digit grouping. Reject partial parses.
  const match = trimmed.match(/^((?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d+)?)\s*([\p{L}]+)?$/u);
  if (!match) return null;
  const value = Number(match[1].replaceAll(",", ""));
  if (!Number.isFinite(value) || value <= 0) return null;
  const unit = match[2]?.toLowerCase() || null;
  return { value, unit };
}

const everyDay = [0, 1, 2, 3, 4, 5, 6];
const monSat = [1, 2, 3, 4, 5, 6];
function sampleHours(category: DirectoryCategory, type: BusinessType): BusinessHours {
  if (category === "Hotels") return { days: everyDay, start: 0, end: 1440 };
  if (category === "Restaurants") return { days: everyDay, start: 660, end: 60 };
  if (type === "Manufacturer" || type === "Wholesaler") return { days: monSat, start: 540, end: 1080 };
  if (category === "Groceries") return { days: everyDay, start: 480, end: 1260 };
  return { days: everyDay, start: 600, end: 1140 };
}

const indiaClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
export function getIndiaTime(now = new Date()) {
  const parts = indiaClock.formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value;
  return {
    day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday") ?? ""),
    minute: Number(part("hour")) * 60 + Number(part("minute")),
  };
}
export function isOpenAt(hours: BusinessHours, time: ReturnType<typeof getIndiaTime>): boolean {
  const { day, minute } = time;
  if (hours.start < hours.end)
    return hours.days.includes(day) && minute >= hours.start && minute < hours.end;
  if (hours.start > hours.end)
    return (hours.days.includes(day) && minute >= hours.start) ||
      (hours.days.includes((day + 6) % 7) && minute < hours.end);
  return false;
}
export function isOpenNow(listing: Listing, now = new Date()): boolean {
  return isOpenAt(listing.hours, getIndiaTime(now));
}
function clockLabel(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
export function formatBusinessHours(hours: BusinessHours) {
  const days = hours.days.length === 7 ? "Daily" : "Mon–Sat";
  return hours.start === 0 && hours.end === 1440
    ? "24 hours · daily"
    : `${days} · ${clockLabel(hours.start)}–${clockLabel(hours.end)} IST`;
}

const sampleReviewAuthors = [
  { author: "Ananya R.", role: "Retail buyer" },
  { author: "Karthik M.", role: "Procurement lead" },
  { author: "Priya S.", role: "Small business owner" },
  { author: "Rohan D.", role: "Operations manager" },
  { author: "Meera N.", role: "Local customer" },
  { author: "Arjun K.", role: "Office administrator" },
] as const;

const sampleReviewDates = ["2 weeks ago", "1 month ago", "2 months ago", "3 months ago", "5 days ago"] as const;

function buildProductDetails(seed: Seed, basePrice: number | null, unit: string | null): ProductDetail[] {
  return seed.products.map((product, idx) => {
    const scaledPrice = basePrice === null
      ? undefined
      : `From ₹${Math.max(10, Math.round(basePrice * (1 + idx * 0.18))).toLocaleString("en-IN")}${unit ? ` / ${unit}` : ""}`;
    const descriptor = seed.type === "Manufacturer"
      ? `Manufactured to specification with consistent batch quality. Indicative option under ${seed.offer.toLowerCase()}.`
      : seed.type === "Wholesaler"
        ? `Available for bulk trade sourcing with repeatable restocking cycles. Part of ${seed.offer.toLowerCase()}.`
        : seed.type === "Service provider"
          ? `Structured ${seed.type.toLowerCase()} option tailored around ${product.toLowerCase()} requirements.`
          : `Ready-to-browse retail option selected from ${seed.offer.toLowerCase()}.`;
    return { name: product, description: descriptor, price: scaledPrice };
  });
}

function buildSampleReviews(id: string, seed: Seed, baseRating: number, n: number): SampleReview[] {
  const comments = [
    `Clear pricing structure and straightforward communication for ${seed.products[0].toLowerCase()}.`,
    `Demo feedback: smooth discovery experience and well-organised details around ${seed.offer.toLowerCase()}.`,
    `Sample note highlighting prompt response expectations and transparent ${seed.moq ? `MOQ (${seed.moq})` : "order flexibility"}.`,
  ];
  return [0, 1, 2].map((i) => {
    const person = sampleReviewAuthors[(n + i * 2) % sampleReviewAuthors.length];
    const delta = i === 0 ? 0.2 : i === 1 ? 0 : -0.3;
    const score = Math.min(5, Math.max(3.5, Math.round((baseRating + delta) * 2) / 2));
    return {
      id: `${id}-rev-${i}`,
      author: person.author,
      role: person.role,
      rating: score,
      date: sampleReviewDates[(n + i) % sampleReviewDates.length],
      comment: comments[i],
    };
  });
}

// Every listing is fictional. No real business address, contact number or verification is provided.
export const listings: Listing[] = [0, 1].flatMap(variant =>
  cities.flatMap((city, cityIndex) => directoryCategories.map((cat, catIndex) => {
    const seed = examples[cat.name][variant];
    const n = cityIndex * 13 + catIndex * 7 + variant * 11;
    const id = `demo-${cityIndex}-${catIndex}-${variant}`;
    const rating = (37 + n % 13) / 10;
    const reviews = 12 + (n * 19) % 187;
    const priceParts = parsePriceParts(seed.price);
    const priceValue = parseNumericPrice(seed.price);
    const parsedMoq = parseQuantityInput(seed.moq);
    const locality = city.areas[(catIndex + variant * 2) % city.areas.length];
    const altArea = city.areas[(catIndex + variant * 2 + 1) % city.areas.length];
    const availability: AvailabilityStatus = seed.availability ?? (priceValue === null ? "on_enquiry" : "in_stock");
    const deliveryAvailable = seed.deliveryAvailable ?? (seed.type === "Wholesaler" || seed.type === "Manufacturer");
    const distanceKm = Math.round((1.4 + ((n * 17) % 124) / 10) * 10) / 10;
    const featured = (cityIndex + catIndex + variant) % 9 === 0 || (catIndex % 4 === 0 && cityIndex === 0 && variant === 1);

    return {
      ...seed,
      id,
      name: `${seed.name} · ${city.name}`,
      category: cat.name,
      city: city.name,
      state: city.state,
      locality,
      rating,
      reviews,
      response: ["Within an hour", "Same day", "Within 24 hours"][n % 3],
      hours: sampleHours(cat.name, seed.type),
      priceValue,
      priceUnit: priceParts.unit,
      moqValue: parsedMoq?.value ?? null,
      moqUnit: parsedMoq?.unit ?? null,
      availability,
      deliveryAvailable,
      distanceKm,
      featured,
      serviceArea: `${locality}, ${altArea} & greater ${city.name}`,
      productDetails: buildProductDetails(seed, priceValue, priceParts.unit),
      sampleReviews: buildSampleReviews(id, seed, rating, n),
    };
  }))
);

export type SortOption = "recommended" | "rating" | "reviews" | "name" | "price_asc" | "price_desc";
export type Filters = {
  query: string;
  city: string;
  locality: string;
  category: string;
  type: string;
  minRating: boolean;
  openNow: boolean;
  sort: SortOption;
  savedOnly: boolean;
  priceUnit: string;
  minPrice: string;
  maxPrice: string;
  maxMoq: string;
  availability: "" | AvailabilityStatus;
  deliveryOnly: boolean;
  maxDistance: string;
};
export const initialFilters: Filters = {
  query: "",
  city: "",
  locality: "",
  category: "",
  type: "",
  minRating: false,
  openNow: false,
  sort: "recommended",
  savedOnly: false,
  priceUnit: "",
  minPrice: "",
  maxPrice: "",
  maxMoq: "",
  availability: "",
  deliveryOnly: false,
  maxDistance: "",
};

export const priceUnits = [...new Set(listings.flatMap(l => l.priceUnit ? [l.priceUnit] : []))].sort();

export function commonPriceUnit(results: readonly Listing[]) {
  const unit = results[0]?.priceUnit;
  return unit && results.every(l => l.priceUnit === unit && l.priceValue !== null) ? unit : null;
}

export const MAX_QUERY_LENGTH = 120;
export const MAX_COMPARE = 3;
export const tidyQuery = (value: string) => value.trim().replace(/\s+/gu, " ").slice(0, MAX_QUERY_LENGTH).trim();
const normalize = (value: string) => value.normalize("NFKD").toLowerCase()
  .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const singular = (word: string) => word.endsWith("ies") && word.length > 4
  ? word.slice(0, -3) + "y"
  : word.endsWith("s") && !word.endsWith("ss") && word.length > 3 ? word.slice(0, -1) : word;
const words = (value: string) => normalize(value).split(" ").filter(Boolean).map(singular);
const stopWords = new Set(["and", "in", "for", "the", "a", "an", "of"]);

type IndexedFields = {
  name: string[];
  offer: string[];
  products: string[];
  category: string[];
  location: string[];
  all: string[];
  normalizedName: string;
};

const fieldIndex = new Map<string, IndexedFields>(listings.map(listing => {
  const cat = directoryCategories.find(c => c.name === listing.category)!;
  const name = words(listing.name);
  const offer = words(listing.offer);
  const products = words(listing.products.join(" "));
  const category = words([listing.category, ...cat.aliases].join(" "));
  const location = words([listing.city, listing.locality, listing.state].join(" "));
  const all = words([
    listing.name, listing.category, ...cat.aliases, listing.offer,
    ...listing.products, listing.description, listing.type,
    listing.city, listing.locality, listing.state,
  ].join(" "));
  return [listing.id, { name, offer, products, category, location, all, normalizedName: normalize(listing.name) }];
}));

// Correct only unknown product terms, never valid terms, short queries or city names.
const aliases = new Map(Object.entries({
  phone: "smartphone", mobile: "smartphone",
  plumber: "plumbing", doctor: "consultation", physician: "consultation",
  cellphone: "smartphone",
}));
const terms = [...new Set([...fieldIndex.values()].flatMap(item => item.products))];
const vocabulary = [...new Set([...fieldIndex.values()].flatMap(item => item.all))];

function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length > b.length
    ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function searchWords(query: string) {
  const tokens = words(query).filter(token => !stopWords.has(token)).map(token => {
    const alias = aliases.get(token);
    if (alias) return alias;
    if (token.length < 5 || vocabulary.some(term => term.startsWith(token))) return token;
    const candidates = terms.filter(term => oneEdit(token, term));
    return candidates.length === 1 ? candidates[0] : token;
  });
  return [...new Set(tokens)];
}

function matchesTokens(listingId: string, tokens: string[]): boolean {
  const terms = fieldIndex.get(listingId)!.all;
  return tokens.every(token => terms.some(term =>
    term === token || (token.length >= 3 && term.startsWith(token))));
}

/**
 * Computes a transparent recommendation score used by the "Recommended" sort:
 * combines keyword relevance, city/locality match, category match, rating + review
 * confidence, and live open/stock availability.
 */
export function computeRecommendationScore(
  listing: Listing,
  filters: Pick<Filters, "query" | "city" | "locality" | "category">,
  now = new Date(),
): number {
  const query = tidyQuery(filters.query);
  return scoreMatch(listing, filters, getIndiaTime(now), normalize(query), searchWords(query));
}

function scoreMatch(
  listing: Listing,
  filters: Pick<Filters, "city" | "locality" | "category">,
  clock: ReturnType<typeof getIndiaTime>,
  normalizedQuery: string,
  tokens: string[],
) {
  const idx = fieldIndex.get(listing.id)!;
  let score = 0;

  if (tokens.length > 0) {
    if (idx.normalizedName.includes(normalizedQuery)) score += 40;
    for (const token of tokens) {
      if (idx.products.some(t => t === token)) score += 18;
      else if (idx.offer.some(t => t === token)) score += 16;
      else if (idx.name.some(t => t === token)) score += 14;
      else if (idx.category.some(t => t === token)) score += 12;
      else if (idx.location.some(t => t === token)) score += 10;
      else if (idx.all.some(t => token.length >= 3 && t.startsWith(token))) score += 8;
      else if (idx.all.some(t => t === token)) score += 5;
    }
  }

  if (filters.city && listing.city === filters.city) score += 18;
  if (filters.locality && listing.locality === filters.locality) score += 10;
  if (filters.category && listing.category === filters.category) score += 16;

  score += (listing.rating - 3) * 8;
  score += Math.min(listing.reviews / 25, 8);
  if (isOpenAt(listing.hours, clock)) score += 8;
  if (listing.availability === "in_stock" || listing.availability === "booking_open") score += 6;
  else if (listing.availability === "made_to_order") score += 3;
  if (listing.featured) score += 4;

  return Math.round(score * 100) / 100;
}

function parseOptionalFilterNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function filterListings(filters: Filters, savedIds: string[] = [], now = new Date()) {
  const query = tidyQuery(filters.query);
  const tokens = searchWords(query);
  if (query && !tokens.length) return [];

  const saved = new Set(savedIds);
  const clock = getIndiaTime(now);
  const minPrice = parseOptionalFilterNumber(filters.minPrice);
  const maxPrice = parseOptionalFilterNumber(filters.maxPrice);
  const maxMoq = parseOptionalFilterNumber(filters.maxMoq);
  const maxDistance = parseOptionalFilterNumber(filters.maxDistance);

  const matches = listings.filter(listing => {
    if (filters.city && listing.city !== filters.city) return false;
    if (filters.locality && listing.locality !== filters.locality) return false;
    if (filters.category && listing.category !== filters.category) return false;
    if (filters.type && listing.type !== filters.type) return false;
    if (filters.minRating && listing.rating < 4) return false;
    if (filters.openNow && !isOpenAt(listing.hours, clock)) return false;
    if (filters.savedOnly && !saved.has(listing.id)) return false;
    if (filters.availability && listing.availability !== filters.availability) return false;
    if (filters.priceUnit && filters.priceUnit !== listing.priceUnit) return false;
    if (filters.deliveryOnly && !listing.deliveryAvailable) return false;

    if (minPrice !== null) {
      if (listing.priceValue === null || listing.priceValue < minPrice) return false;
    }
    if (maxPrice !== null) {
      if (listing.priceValue === null || listing.priceValue > maxPrice) return false;
    }
    if (maxMoq !== null) {
      if (listing.moqValue !== null && listing.moqValue > maxMoq) return false;
      if (listing.availability === "on_enquiry") return false;
    }
    if (maxDistance !== null && listing.distanceKm > maxDistance) return false;

    return matchesTokens(listing.id, tokens);
  });

  if (filters.sort === "recommended" || (filters.sort.startsWith("price_") && !commonPriceUnit(matches))) {
    const normalizedQuery = normalize(query);
    const scores = new Map(matches.map(l => [l.id, scoreMatch(l, filters, clock, normalizedQuery, tokens)]));
    matches.sort((a, b) =>
      (scores.get(b.id)! - scores.get(a.id)!) ||
      (b.rating - a.rating) ||
      (b.reviews - a.reviews) ||
      a.id.localeCompare(b.id));
  } else if (filters.sort === "rating") {
    matches.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  } else if (filters.sort === "reviews") {
    matches.sort((a, b) => b.reviews - a.reviews || b.rating - a.rating);
  } else if (filters.sort === "name") {
    matches.sort((a, b) => a.name.localeCompare(b.name));
  } else if (filters.sort === "price_asc") {
    matches.sort((a, b) => (a.priceValue ?? Number.POSITIVE_INFINITY) - (b.priceValue ?? Number.POSITIVE_INFINITY) || b.rating - a.rating);
  } else if (filters.sort === "price_desc") {
    matches.sort((a, b) => (b.priceValue ?? -1) - (a.priceValue ?? -1) || b.rating - a.rating);
  }

  return matches;
}

// Keep comparisons independent of the current filters, but never add a fourth or an unknown listing.
export function toggleComparison(ids: string[], id: string): string[] {
  if (ids.includes(id)) return ids.filter(value => value !== id);
  if (ids.length >= MAX_COMPARE || !listings.some(listing => listing.id === id)) return ids;
  return [...ids, id];
}

const unitNames = new Map([
  ["metre", "m", "metres", "meter", "meters", "mtr", "mtrs"],
  ["kg", "kgs", "kilogram", "kilograms", "kilo", "kilos"],
  ["piece", "pieces", "pcs", "pc"], ["unit", "units"], ["bag", "bags"],
  ["person", "people", "persons"],
].flatMap(group => group.map(unit => [unit, group[0]] as const)));

export type QuantityFit = {
  status: "unit_mismatch" | "meets_moq" | "below_moq" | "no_moq" | "quote" | "unspecified";
  label: string;
  requested?: number;
  moq?: number;
  moqUnit?: string | null;
};

/** Evaluates a free-text quantity input against a listing's structured MOQ and availability. */
export function evaluateQuantityFit(listing: Listing, quantity: string): QuantityFit {
  const parsed = parseQuantityInput(quantity);
  if (!parsed) return { status: "unspecified", label: listing.moq ? `MOQ ${listing.moq}` : "Flexible qty" };
  if (listing.availability === "on_enquiry") {
    return { status: "quote", label: "Confirm qty on enquiry", requested: parsed.value };
  }
  if (listing.moqValue === null) {
    return { status: "no_moq", label: "No minimum order", requested: parsed.value };
  }
  if (parsed.unit && listing.moqUnit &&
      (unitNames.get(parsed.unit) ?? parsed.unit) !== (unitNames.get(listing.moqUnit) ?? listing.moqUnit)) {
    return { status: "unit_mismatch", label: `Check units · MOQ ${listing.moq}`, moqUnit: listing.moqUnit };
  }
  if (parsed.value >= listing.moqValue) {
    return { status: "meets_moq", label: `Meets MOQ (${listing.moq})`, requested: parsed.value, moq: listing.moqValue, moqUnit: listing.moqUnit };
  }
  return { status: "below_moq", label: `Below MOQ (${listing.moq})`, requested: parsed.value, moq: listing.moqValue, moqUnit: listing.moqUnit };
}

/** Guided sourcing uses the same exact matching rules as the directory, with optional MOQ filtering. */
export type Requirement = { product: string; city: string; category: string; quantity: string; preferredDate?: string };
export function matchRequirement(requirement: Requirement, options?: { filterByMoq?: boolean }) {
  const product = tidyQuery(requirement.product);
  if (!product || requirement.product.length > MAX_QUERY_LENGTH || requirement.quantity.length > 80) return [];
  if (requirement.city && !cities.some(city => city.name === requirement.city)) return [];
  if (requirement.category && !directoryCategories.some(cat => cat.name === requirement.category)) return [];
  let results = filterListings({ ...initialFilters, query: product, city: requirement.city, category: requirement.category, sort: "rating" });
  if (options?.filterByMoq && parseQuantityInput(requirement.quantity)) {
    results = results.filter(listing => {
      const fit = evaluateQuantityFit(listing, requirement.quantity);
      return fit.status === "meets_moq" || fit.status === "no_moq";
    });
  }
  return groupBranches(results);
}

export const popularSearches = [
  "Laptops",
  "Rice & pulses",
  "Cotton fabric",
  "Gift hampers",
  "Car service",
  "Industrial pumps",
  "Home cleaning",
  "Packaging",
] as const;

export type SearchSuggestion = {
  id: string;
  label: string;
  subtitle: string;
  kind: "product" | "category" | "supplier_type" | "business";
  query: string;
  category?: DirectoryCategory;
  type?: BusinessType;
  listingId?: string;
  matchCount?: number;
};

/** Generates grounded autocomplete suggestions backed by actual marketplace records. */
export function getSearchSuggestions(rawQuery: string, city = ""): SearchSuggestion[] {
  const query = tidyQuery(rawQuery);
  const norm = searchWords(query).join(" ");
  if (!norm) return [];

  const suggestions: SearchSuggestion[] = [];
  const seenLabels = new Set<string>();
  const scoped = city ? listings.filter(l => l.city === city) : listings;

  const push = (item: SearchSuggestion) => {
    const key = `${item.kind}:${item.label.toLowerCase()}`;
    if (seenLabels.has(key)) return;
    seenLabels.add(key);
    suggestions.push(item);
  };

  // 1. Direct product matches from catalog
  const productCounts = new Map<string, { category: DirectoryCategory; count: number }>();
  for (const listing of scoped) {
    for (const product of listing.products) {
      const pNorm = normalize(product);
      if (pNorm.includes(norm) || words(product).some(w => norm.length >= 2 && w.startsWith(singular(norm.split(" ")[0])))) {
        const entry = productCounts.get(product);
        if (entry) entry.count += 1;
        else productCounts.set(product, { category: listing.category, count: 1 });
      }
    }
  }
  for (const [product, info] of [...productCounts.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 4)) {
    push({
      id: `prod-${product}`,
      label: product,
      subtitle: `${info.category} · ${info.count} ${info.count === 1 ? "listing" : "listings"}`,
      kind: "product",
      query: product,
      category: info.category,
      matchCount: info.count,
    });
  }

  // 2. Category + supplier-type shortcuts (e.g. "Electronics wholesalers")
  const matchedCategories = directoryCategories.filter(cat =>
    normalize(cat.name).includes(norm) ||
    cat.aliases.some(a => normalize(a).includes(norm)) ||
    scoped.some(l => l.category === cat.name && l.products.some(p => normalize(p).includes(norm)))
  );
  for (const cat of matchedCategories.slice(0, 2)) {
    const catCount = scoped.filter(l => l.category === cat.name).length;
    push({
      id: `cat-${cat.name}`,
      label: cat.name,
      subtitle: `Category · ${catCount} ${catCount === 1 ? "business" : "businesses"}`,
      kind: "category",
      query: "",
      category: cat.name,
      matchCount: catCount,
    });
    const wholesalerCount = scoped.filter(l => l.category === cat.name && l.type === "Wholesaler").length;
    if (wholesalerCount > 0) {
      push({
        id: `type-${cat.name}-wholesaler`,
        label: `${cat.name} wholesalers`,
        subtitle: `Bulk suppliers · ${wholesalerCount} ${wholesalerCount === 1 ? "listing" : "listings"}`,
        kind: "supplier_type",
        query: "",
        category: cat.name,
        type: "Wholesaler",
        matchCount: wholesalerCount,
      });
    }
  }

  // 3. Direct business matches
  const seenNames = new Set<string>();
  for (const listing of scoped) {
    const display = getBusinessDisplayName(listing);
    if (seenNames.has(display)) continue;
    if (normalize(display).includes(norm) || normalize(listing.offer).includes(norm)) {
      seenNames.add(display);
      push({
        id: `biz-${listing.id}`,
        label: display,
        subtitle: `${listing.category} · ${listing.locality}, ${listing.city}`,
        kind: "business",
        query: display,
        listingId: listing.id,
      });
      if (suggestions.length >= 7) break;
    }
  }

  return suggestions.slice(0, 7);
}

export function getListingById(id: string | null | undefined): Listing | undefined {
  if (!id) return undefined;
  return listings.find(l => l.id === id);
}

export function getRelatedListings(listing: Listing, limit = 4): Listing[] {
  const current = getBusinessDisplayName(listing);
  const ranked = listings
    .filter(item => getBusinessDisplayName(item) !== current &&
      (item.category === listing.category || item.city === listing.city))
    .sort((a, b) =>
      Number(b.city === listing.city) - Number(a.city === listing.city) ||
      Number(b.category === listing.category) - Number(a.category === listing.category) ||
      b.rating - a.rating);
  return groupBranches(ranked).slice(0, limit).map(group => group.branches[0]);
}
