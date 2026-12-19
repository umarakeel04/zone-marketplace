export const directoryCategories = [
  { name: "Groceries", description: "Fresh produce, staples & household essentials", icon: "groceries", color: "#53d9b1", aliases: ["grocery", "grocers"] },
  { name: "Electronics", description: "Mobiles, computers & accessories", icon: "electronics", color: "#8cb5ff", aliases: ["electronic", "gadgets"] },
  { name: "Gifts", description: "Flowers, hampers & personalised gifts", icon: "gifts", color: "#f6a5d6", aliases: ["gift", "gifting"] },
  { name: "Salons", description: "Beauty, hair care & grooming", icon: "salons", color: "#c4a3ff", aliases: ["salon", "saloon", "beauty"] },
  { name: "Hotels", description: "Hotels, stays & accommodation", icon: "hotels", color: "#f6c27b", aliases: ["hotel", "accommodation", "lodging"] },
  { name: "Restaurants", description: "Dining, cafés & catering", icon: "restaurants", color: "#ff9483", aliases: ["restaurant", "dining"] },
  { name: "Healthcare", description: "Clinics, diagnostics & wellness", icon: "healthcare", color: "#76d7e7", aliases: ["health", "medical"] },
  { name: "Home Services", description: "Repair, cleaning & maintenance", icon: "home", color: "#acd18c", aliases: ["home maintenance"] },
  { name: "Automobiles", description: "Vehicle care, parts & accessories", icon: "auto", color: "#f9b284", aliases: ["automotive", "auto"] },
  { name: "Textiles & Apparel", description: "Fabrics, clothing & garment suppliers", icon: "textile", color: "#e6b5ff", aliases: ["textile", "apparel"] },
  { name: "Industrial Supplies", description: "Tools, machinery & components", icon: "industrial", color: "#8fafff", aliases: ["industry", "industrial", "engineering"] },
  { name: "Construction", description: "Building materials & contractors", icon: "construction", color: "#e9d295", aliases: ["building", "construction"] },
  { name: "Education", description: "Training, tutors & learning resources", icon: "education", color: "#b5d3ff", aliases: ["learning", "education"] },
  { name: "Business Services", description: "Printing, design, IT & consulting", icon: "business", color: "#9be1c9", aliases: ["business solutions"] },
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

type Seed = { name: string; type: BusinessType; offer: string; products: string[]; price: string; description: string; moq?: string };
const examples: Record<DirectoryCategory, [Seed, Seed]> = {
  Groceries: [
    {name:"Greenbasket Market",type:"Retailer",offer:"Fresh vegetables & daily essentials",products:["Fresh vegetables","Seasonal fruit","Rice","Pantry staples"],price:"₹40 / pack",description:"A neighbourhood grocery concept stocking produce and everyday essentials."},
    {name:"Harvestlane Traders",type:"Wholesaler",offer:"Rice, pulses & bulk groceries",products:["Rice","Dal","Pulses","Cooking oil"],price:"₹55 / kg",moq:"25 kg",description:"A bulk grocery supplier concept for shops, kitchens and catering businesses."},
  ],
  Electronics: [
    {name:"Pixelnest Electronics",type:"Retailer",offer:"Laptops, mobiles & accessories",products:["Laptops","Smartphones","Headphones","Chargers"],price:"₹699 / accessory",description:"A consumer electronics concept offering devices and accessories."},
    {name:"Circuitbay Systems",type:"Wholesaler",offer:"Computer parts & networking equipment",products:["SSD","RAM","Routers","Computer accessories"],price:"₹850 / unit",moq:"5 units",description:"A computer hardware supply concept for offices and retailers."},
  ],
  Gifts: [
    {name:"Petal & Parcel",type:"Retailer",offer:"Flowers & customised gift hampers",products:["Flower bouquets","Gift baskets","Personalised mugs","Cards"],price:"₹399 / gift",description:"A gifting studio concept for birthdays, celebrations and corporate gifting."},
    {name:"Ribboncraft Gifts",type:"Manufacturer",offer:"Bulk corporate gifts",products:["Branded notebooks","Gift boxes","Trophies","Custom merchandise"],price:"₹180 / piece",moq:"25 pieces",description:"A personalised gift manufacturing concept for businesses and events."},
  ],
  Salons: [
    {name:"Velvetstrand Studio",type:"Service provider",offer:"Haircuts, styling & grooming",products:["Haircut","Hair styling","Beard grooming","Hair spa"],price:"₹350 / service",description:"A contemporary salon concept offering everyday grooming and styling."},
    {name:"Glowleaf Beauty",type:"Service provider",offer:"Beauty & occasion makeup",products:["Facial","Makeup","Manicure","Bridal styling"],price:"₹600 / service",description:"A beauty studio concept for personal care and occasion styling."},
  ],
  Hotels: [
    {name:"Cedarstay Rooms",type:"Service provider",offer:"Comfortable business & leisure stays",products:["Standard room","Deluxe room","Wi-Fi","Breakfast"],price:"₹1,600 / night",description:"A city hotel concept with flexible room options and essential amenities."},
    {name:"Havenbridge Inn",type:"Service provider",offer:"Short stays & serviced accommodation",products:["Family room","Extended stay","Serviced apartment","Parking"],price:"₹1,950 / night",description:"A guest accommodation concept for families and travelling professionals."},
  ],
  Restaurants: [
    {name:"Saffronlane Kitchen",type:"Service provider",offer:"South Indian meals & snacks",products:["Meals","Dosa","Biryani","Takeaway"],price:"₹180 / meal",description:"A casual restaurant concept focused on everyday dining and takeaway."},
    {name:"Gatherplate Catering",type:"Service provider",offer:"Event & corporate catering",products:["Buffet","Office lunch","Wedding catering","Snack boxes"],price:"₹250 / person",moq:"20 people",description:"An event catering concept for gatherings and workplace meals."},
  ],
  Healthcare: [
    {name:"Clearpath Wellness",type:"Service provider",offer:"General clinic & wellness appointments",products:["General consultation","Wellness visit","Health check"],price:"₹500 / visit",description:"A fictional clinic listing for demonstrating healthcare category discovery; not a source of medical advice."},
    {name:"Orchard Diagnostics",type:"Service provider",offer:"Diagnostic lab & health check appointments",products:["Blood test","Health check","Lab screening"],price:"₹750 / package",description:"A fictional diagnostic centre concept. No appointments or clinical services are available in this demo."},
  ],
  "Home Services": [
    {name:"Fixhaven Services",type:"Service provider",offer:"Plumbing, electrical & home repairs",products:["Plumbing","Electrician","Home repair","AC service"],price:"₹299 / visit",description:"A home maintenance service concept covering common household repairs."},
    {name:"Neatspace Care",type:"Service provider",offer:"Home & office deep cleaning",products:["Home cleaning","Office cleaning","Sofa cleaning","Deep cleaning"],price:"₹899 / service",description:"A cleaning service concept for residential and commercial spaces."},
  ],
  Automobiles: [
    {name:"Torquecrest Auto",type:"Service provider",offer:"Car and bike servicing",products:["Car service","Bike service","Oil change","Vehicle repair"],price:"₹799 / service",description:"An automobile workshop concept offering routine vehicle maintenance."},
    {name:"Roadline Components",type:"Wholesaler",offer:"Automotive parts & accessories",products:["Brake pads","Filters","Car accessories","Spare parts"],price:"₹350 / unit",moq:"10 units",description:"An automotive parts supply concept for garages and retailers."},
  ],
  "Textiles & Apparel": [
    {name:"Loomcrest Textiles",type:"Manufacturer",offer:"Cotton fabrics & woven materials",products:["Cotton fabric","Woven fabric","Yarn","Uniform fabric"],price:"₹120 / metre",moq:"50 metres",description:"A textile manufacturer concept serving garment and uniform producers."},
    {name:"Threadbay Apparel",type:"Wholesaler",offer:"Ready-made garments & uniforms",products:["T-shirts","Shirts","Uniforms","Garments"],price:"₹220 / piece",moq:"20 pieces",description:"A garment supplier concept with bulk apparel options."},
  ],
  "Industrial Supplies": [
    {name:"Forgeline Industries",type:"Manufacturer",offer:"Industrial pumps & motors",products:["Water pump","Industrial motor","Centrifugal pump","Machinery"],price:"₹3,800 / unit",moq:"2 units",description:"An industrial equipment concept for technical and manufacturing buyers."},
    {name:"Gearbridge Tools",type:"Wholesaler",offer:"Hand tools & engineering components",products:["Hand tools","Bearings","Fasteners","Power tools"],price:"₹290 / unit",moq:"10 units",description:"An engineering supply concept for workshops and industrial users."},
  ],
  Construction: [
    {name:"Stonegrid Materials",type:"Wholesaler",offer:"Cement, tiles & building supplies",products:["Cement","Tiles","Steel","Building materials"],price:"₹360 / bag",moq:"20 bags",description:"A construction materials concept supplying building and renovation projects."},
    {name:"Buildhaven Works",type:"Service provider",offer:"Renovation & civil contracting",products:["Renovation","Civil work","Painting","Interior work"],price:"Quote on enquiry",description:"A contractor concept for residential and small commercial projects."},
  ],
  Education: [
    {name:"Brightpath Learning",type:"Service provider",offer:"School tuition & academic coaching",products:["Math tuition","Science tuition","Online classes","Exam preparation"],price:"₹1,200 / month",description:"A tutoring concept for school and exam preparation."},
    {name:"Skillnest Academy",type:"Service provider",offer:"Technology & professional training",products:["Python","React","Computer training","Design courses"],price:"₹2,500 / course",description:"A career skills training concept for students and working professionals."},
  ],
  "Business Services": [
    {name:"Paperbeam Prints",type:"Manufacturer",offer:"Commercial printing & packaging",products:["Business cards","Brochures","Labels","Packaging"],price:"₹250 / order",moq:"100 pieces",description:"A business printing concept offering branding and packaging materials."},
    {name:"Stackleaf Solutions",type:"Service provider",offer:"Web design & business software",products:["Website development","Software","Brand design","IT consulting"],price:"Quote on enquiry",description:"A digital services concept for small businesses and startups."},
  ],
};
export type Listing = Seed & {
  id: string; category: DirectoryCategory; city: string; state: string; locality: string;
  rating: number; reviews: number; response: string; hours: BusinessHours;
};
// Fictional schedules, interpreted in India Standard Time (not actual opening hours).
export type BusinessHours = { days: readonly number[]; start: number; end: number };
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
  return { day: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(part("weekday") ?? ""),
    minute: Number(part("hour")) * 60 + Number(part("minute")) };
}
export function isOpenAt(hours: BusinessHours, time: ReturnType<typeof getIndiaTime>): boolean {
  const { day, minute } = time;
  if (hours.start < hours.end)
    return hours.days.includes(day) && minute >= hours.start && minute < hours.end;
  // Overnight shift: the early-morning portion belongs to the previous day.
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
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2,"0")} ${h < 12 ? "AM" : "PM"}`;
}
export function formatBusinessHours(hours: BusinessHours) {
  const days = hours.days.length === 7 ? "Daily" : "Mon–Sat";
  return hours.start === 0 && hours.end === 1440
    ? "24 hours · daily"
    : `${days} · ${clockLabel(hours.start)}–${clockLabel(hours.end)} IST`;
}
// Every listing is fictional. No real business address, contact number or verification is provided.
export const listings: Listing[] = [0, 1].flatMap(variant =>
  cities.flatMap((city, cityIndex) => directoryCategories.map((cat, catIndex) => {
    const seed = examples[cat.name][variant];
    const n = cityIndex * 13 + catIndex * 7 + variant * 11;
    return { ...seed, id: `demo-${cityIndex}-${catIndex}-${variant}`, name: `${seed.name} · ${city.name}`, category: cat.name, city: city.name, state: city.state, locality: city.areas[(catIndex + variant * 2) % city.areas.length], rating: (37 + n % 13) / 10, reviews: 12 + (n * 19) % 187, response: ["Within an hour","Same day","Within 24 hours"][n % 3], hours: sampleHours(cat.name, seed.type) };
  }))
);

export type Filters = {
  query: string; city: string; locality: string; category: string; type: string; minRating: boolean; openNow: boolean; sort: "recommended" | "rating" | "reviews" | "name"; savedOnly: boolean;
};
export const initialFilters: Filters = { query: "", city: "", locality: "", category: "", type: "", minRating: false, openNow: false, sort: "recommended", savedOnly: false };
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
const searchIndex = new Map(listings.map(listing => {
  const cat = directoryCategories.find(c => c.name === listing.category)!;
  return [listing.id, words([listing.name, listing.category, ...cat.aliases, listing.offer,
    ...listing.products, listing.description, listing.type, listing.city, listing.locality,
    listing.state].join(" "))] as const;
}));
export function filterListings(filters: Filters, savedIds: string[] = [], now = new Date()) {
  const query = tidyQuery(filters.query);
  const tokens = [...new Set(words(query).filter(token => !stopWords.has(token)))];
  // An explicitly non-empty but meaningless query is not the same as an empty search.
  if (query && !tokens.length) return [];
  const saved = new Set(savedIds);
  const clock = getIndiaTime(now);
  const matches = listings.filter(listing =>
    (!filters.city || listing.city === filters.city) &&
    (!filters.locality || listing.locality === filters.locality) &&
    (!filters.category || listing.category === filters.category) &&
    (!filters.type || listing.type === filters.type) &&
    (!filters.minRating || listing.rating >= 4) &&
    (!filters.openNow || isOpenAt(listing.hours, clock)) &&
    (!filters.savedOnly || saved.has(listing.id)) &&
    tokens.every(token => searchIndex.get(listing.id)!.some(term =>
      term === token || (token.length >= 3 && term.startsWith(token))))
  );
  if (filters.sort === "rating") matches.sort((a,b) => b.rating - a.rating || b.reviews - a.reviews);
  if (filters.sort === "reviews") matches.sort((a,b) => b.reviews - a.reviews || b.rating - a.rating);
  if (filters.sort === "name") matches.sort((a,b) => a.name.localeCompare(b.name));
  return matches;
}

// Keep comparisons independent of the current filters, but never add a fourth or an unknown listing.
export function toggleComparison(ids: string[], id: string): string[] {
  if (ids.includes(id)) return ids.filter(value => value !== id);
  if (ids.length >= MAX_COMPARE || !listings.some(listing => listing.id === id)) return ids;
  return [...ids, id];
}

/** Guided sourcing uses the same exact matching rules as the directory. */
export type Requirement = { product: string; city: string; category: string; quantity: string };
export function matchRequirement(requirement: Requirement): Listing[] {
  const product = tidyQuery(requirement.product);
  if (!product || requirement.product.length > MAX_QUERY_LENGTH || requirement.quantity.length > 80) return [];
  if (requirement.city && !cities.some(city => city.name === requirement.city)) return [];
  if (requirement.category && !directoryCategories.some(cat => cat.name === requirement.category)) return [];
  return filterListings({ ...initialFilters, query: product, city: requirement.city, category: requirement.category, sort: "rating" });
}
