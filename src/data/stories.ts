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
      "ZONE Market place is a next-generation digital platform built to empower B2B and B2C commerce through trust, transparency, and technology. It connects verified vendors, suppliers, and service providers directly with customers — eliminating brokers, resellers, and unnecessary commissions. ZONE Marketplace ensures every business on the platform is authentic, verified, and accountable.",
    features: [
      {
        icon: "badge-check",
        title: "Vendor Verification",
        description:
          "Every business completes a KYC-based verification before going live, ensuring authenticity and trust.",
      },
      {
        icon: "search",
        title: "Smart Discovery",
        description:
          "Customers can explore products, services, or businesses by category, location, and keywords through intelligent search filters.",
      },
      {
        icon: "phone",
        title: "Direct Contact",
        description:
          "Buyers connect directly with vendors using chat, calls, or integrated lead forms — no resellers or third-party interference.",
      },
      {
        icon: "chart-no-axes-combined",
        title: "Real-Time Insights",
        description:
          "Businesses can track leads, impressions, and engagement to measure performance and customer reach.",
      },
    ],
  },
  {
    index: 1,
    tag: "02   /   Vendors",
    title: "About Vendors",
    description:
      "ZONE Marketplace helps genuine vendors, manufacturers, and service providers showcase their products and services to verified buyers — all without middlemen or commissions. Every vendor gets a trusted digital identity and access to powerful tools to grow faster, connect smarter, and build long-term credibility.",
    features: [
      {
        icon: "shield-check",
        title: "Verified Identity",
        description:
          "Build instant trust with customers through verified business profiles, ensuring transparency and authenticity.",
      },
      {
        icon: "users",
        title: "Direct Buyer Access",
        description:
          "No brokers, no resellers — communicate directly with customers who are ready to buy.",
      },
      {
        icon: "eye",
        title: "Business Visibility",
        description:
          "Get discovered by local and national buyers searching for trusted products and services.",
      },
      {
        icon: "settings",
        title: "Smart Tools",
        description:
          "Manage listings, track inquiries, and respond instantly from your dashboard.",
      },
    ],
  },
  {
    index: 2,
    tag: "03   /   Customers",
    title: "About Customer",
    description:
      "ZONE Marketplace makes it easy for customers and buyers to discover trusted businesses, compare genuine offerings, and connect directly with verified vendors — no brokers, no hidden costs. Every profile is verified, so you can shop, hire, or partner with complete confidence.",
    features: [
      {
        icon: "store",
        title: "Verified Vendors",
        description:
          "All listed sellers and service providers are identity-checked — you only deal with authentic businesses.",
      },
      {
        icon: "messages-square",
        title: "Direct Communication",
        description:
          "Call, chat, or message vendors directly; no middlemen inflating prices.",
      },
      {
        icon: "list-filter",
        title: "Smart Search",
        description:
          "Instantly find what you need using category, location, and keyword filters.",
      },
      {
        icon: "handshake",
        title: "Safe & Transparent Deals",
        description:
          "Review ratings, certifications, and social proofs before you decide.",
      },
    ],
  },
];
