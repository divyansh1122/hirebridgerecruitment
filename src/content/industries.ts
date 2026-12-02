import {
  Banknote,
  Boxes,
  Cloud,
  Cog,
  Hotel,
  type LucideIcon,
  RadioTower,
  ShoppingBag,
  Smartphone,
  Store,
} from "lucide-react";

/**
 * GUARDRAIL: only list industries the recruitment team can genuinely support.
 * Remove an entry here and it disappears from the homepage and Industries page.
 */
export type Industry = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  roles: string[];
};

export const industries: Industry[] = [
  {
    id: "technology-saas",
    name: "Technology and SaaS",
    icon: Cloud,
    summary:
      "Product companies and SaaS businesses building engineering, product and data teams, from early stage to scale.",
    roles: [
      "Software Engineers",
      "Product Managers",
      "Data Scientists",
      "Cloud Engineers",
      "Technology Leaders",
    ],
  },
  {
    id: "consumer-internet",
    name: "Consumer Internet",
    icon: Smartphone,
    summary:
      "Fast-moving consumer platforms where product, growth and engineering hires shape the user experience.",
    roles: ["Product and Growth", "Engineering", "Marketing", "Business Operations", "Leadership"],
  },
  {
    id: "ecommerce-d2c",
    name: "E-commerce and D2C",
    icon: ShoppingBag,
    summary:
      "Brands and marketplaces that need category, supply chain and digital marketing talent to grow online.",
    roles: ["Category Management", "Supply Chain", "Digital Marketing", "Product", "Operations"],
  },
  {
    id: "bfsi-fintech",
    name: "BFSI and Fintech",
    icon: Banknote,
    summary:
      "Banks, NBFCs, insurers and fintechs hiring across technology, finance, risk and revenue functions.",
    roles: [
      "Technology",
      "Finance",
      "Risk and Compliance",
      "Product",
      "Sales and Business Development",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing and Industrial",
    icon: Cog,
    summary:
      "Plants and industrial businesses hiring leadership, production, quality and supply chain professionals.",
    roles: [
      "Plant Leadership",
      "Production Management",
      "Quality",
      "Supply Chain",
      "Procurement",
      "Operations",
      "Engineering",
    ],
  },
  {
    id: "retail-lifestyle",
    name: "Retail and Lifestyle",
    icon: Store,
    summary:
      "Retail and lifestyle brands building store, category and sales teams across cities.",
    roles: ["Retail Operations", "Store Management", "Category Management", "Sales", "Marketing"],
  },
  {
    id: "telecom",
    name: "Telecom",
    icon: RadioTower,
    summary:
      "Telecom operators and service providers hiring for network, technology and commercial roles.",
    roles: ["Network Engineering", "Technology", "Operations", "Sales", "Business Development"],
  },
  {
    id: "logistics-supply-chain",
    name: "Logistics and Supply Chain",
    icon: Boxes,
    summary:
      "Logistics providers and supply-chain-heavy businesses hiring across warehousing, procurement and operations.",
    roles: [
      "Supply Chain Management",
      "Warehouse Operations",
      "Logistics",
      "Procurement",
      "Operations Leadership",
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    icon: Hotel,
    summary:
      "Hotels and hospitality groups hiring for operations, revenue, finance and leadership roles.",
    roles: ["Operations", "Business Development", "Sales", "Finance", "Leadership"],
  },
];
