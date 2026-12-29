import { directoryCategories, getBusinessDisplayName, type Listing } from "./marketplace";

const objects = import.meta.glob<string>("../assets/objects/*.webp", { import: "default", eager: true });
const editorial = import.meta.glob<string>("../assets/editorial/*.webp", {
  import: "default",
  eager: true,
});

export function objectImage(key: string) {
  return objects[`../assets/objects/${key}.webp`];
}

// Each branch uses the same visual in search, featured and gallery views.
// The sample directory repeats the same trading names across six cities.
const subjects: Record<string, string> = {
  "Paperbeam Prints": "prints",
  "Gatherplate Catering": "catering",
  "Neatspace Care": "cleaning",
  "Harvestlane Traders": "pulses",
  "Glowleaf Beauty": "makeup",
  "Skillnest Academy": "training",
  "Threadbay Apparel": "shirts",
  "Torquecrest Auto": "garage",
  "Gearbridge Tools": "tools",
  "Forgeline Industries": "pumps",
  "Petal & Parcel": "flowers",
  "Circuitbay Systems": "network",
};
const branches: Record<string, Record<string, string>> = {
  "Fixhaven Services": {
    Coimbatore: "cooling",
    Hyderabad: "electrical",
    Mumbai: "cooling",
    Chennai: "electrical",
  },
  "Stonegrid Materials": { Hyderabad: "samples", Chennai: "samples", Delhi: "samples" },
  "Saffronlane Kitchen": {
    Coimbatore: "thali",
    Chennai: "idli",
    Bengaluru: "biryani",
    Hyderabad: "biryani",
  },
};

export function listingPhoto(listing: Listing) {
  const name = getBusinessDisplayName(listing);
  const key =
    branches[name]?.[listing.city] ??
    subjects[name] ??
    directoryCategories.find((item) => item.name === listing.category)?.icon;
  return editorial[`../assets/editorial/${key}.webp`];
}
