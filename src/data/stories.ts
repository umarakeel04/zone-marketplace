export type StoryIndex = 0 | 1 | 2;
export type Feature = { icon: string; title: string; description: string };
export type StoryData = {
  index: StoryIndex;
  tag: string;
  title: string;
  description: string;
  features: Feature[];
};

export const stories: StoryData[] = [
  {
    index: 0,
    tag: "01   /   Marketplace",
    title: "About Market Place",
    description:
      "Explore a directory of fictional businesses across India. Try searching for cotton fabric in Coimbatore, then check the supplier’s price per metre and minimum order.",
    features: [
      {
        icon: "badge-check",
        title: "Vendor checks (planned)",
        description:
          "A future version could check business documents before publishing a listing. This demo does not verify vendors.",
      },
      {
        icon: "search",
        title: "Local search",
        description:
          "Choose a city and enter a product or service. Narrow the results by category or locality.",
      },
      {
        icon: "phone",
        title: "Direct contact (planned)",
        description:
          "Future listings could let buyers contact vendors. Demo enquiries stay on this device.",
      },
      {
        icon: "chart-no-axes-combined",
        title: "Analytics (planned)",
        description:
          "Vendors could see how many people viewed a listing or asked about a product.",
      },
    ],
  },
  {
    index: 1,
    tag: "02   /   Vendors",
    title: "About Vendors",
    description:
      "See how a shop, manufacturer or service provider could present its work. The sample profiles show what each business offers, where it operates and when it opens.",
    features: [
      {
        icon: "shield-check",
        title: "Business identity",
        description:
          "Each demo profile shows a fictional name, business type and location. Identity checks are a proposed feature.",
      },
      {
        icon: "users",
        title: "Buyer enquiries",
        description:
          "Try a sample request with an order quantity or preferred date. No vendor receives it.",
      },
      {
        icon: "eye",
        title: "Business visibility",
        description:
          "Product names and categories help buyers find a business even when they don’t know its name.",
      },
      {
        icon: "settings",
        title: "Vendor tools (planned)",
        description:
          "A future dashboard could let vendors update listings and respond to enquiries.",
      },
    ],
  },
  {
    index: 2,
    tag: "03   /   Customers",
    title: "About Customer",
    description:
      "Save businesses to a shortlist and compare up to three at a time. Use the sample prices, order sizes and opening hours to see which offer fits your needs.",
    features: [
      {
        icon: "store",
        title: "Business profiles",
        description:
          "Explore sample products, services and opening hours for each fictional business.",
      },
      {
        icon: "messages-square",
        title: "Demo enquiries",
        description:
          "Practise writing a request without contacting a supplier. Leave out personal details.",
      },
      {
        icon: "list-filter",
        title: "Search filters",
        description:
          "Filter by price, minimum order or delivery to narrow your shortlist.",
      },
      {
        icon: "handshake",
        title: "Compare offers",
        description:
          "Check the unit next to each price and compare minimum quantities side by side.",
      },
    ],
  },
];
