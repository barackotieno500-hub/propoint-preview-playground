import {
  Boxes,
  ShoppingCart,
  Truck,
  Wallet,
  Users,
  Factory,
  ChefHat,
  Contact,
  BarChart3,
  Smartphone,
  ClipboardList,
  HeartPulse,
  Network,
  Code2,
  Server,
  Settings,
  Store,
} from "lucide-react";
export const modules = [
  {
    id: "inventory",
    name: "Inventory & warehouses",
    icon: Boxes,
    description:
      "See stock across locations. Manage receiving, transfers, adjustments, low-stock alerts, and batch or serial tracking where applicable.",
  },
  {
    id: "sales",
    name: "Sales & POS",
    icon: ShoppingCart,
    description:
      "Connect quotations, orders, invoices, returns and checkout to customer accounts and real-time stock activity.",
  },
  {
    id: "purchasing",
    name: "Purchasing & suppliers",
    icon: ClipboardList,
    description:
      "Bring purchase requests, purchase orders, receiving, supplier records and payables into one connected workflow.",
  },
  {
    id: "finance",
    name: "Finance & accounting",
    icon: Wallet,
    description:
      "Track cash flow, expenses, receivables, payables and banking. Support reconciliation and financial reporting.",
  },
  {
    id: "people",
    name: "HR & payroll",
    icon: Users,
    description:
      "Keep employee records, attendance, leave, payroll and workforce reporting connected.",
  },
  {
    id: "production",
    name: "Manufacturing",
    icon: Factory,
    description:
      "Plan materials, work orders, batches and production costing with a clear view of work in progress.",
  },
  {
    id: "kitchen",
    name: "Kitchen & recipes",
    icon: ChefHat,
    description:
      "Connect recipes, ingredients, preparation and consumption to stock and cost visibility.",
  },
  {
    id: "delivery",
    name: "Delivery & field operations",
    icon: Truck,
    description:
      "Follow orders from fulfilment to dispatch and delivery. Keep field-team activity visible.",
  },
  {
    id: "customers",
    name: "CRM & customer intelligence",
    icon: Contact,
    description:
      "Understand customer records, sales history and segments. Organise follow-ups and visualise customer locations.",
  },
  {
    id: "dashboard",
    name: "Reporting & dashboards",
    icon: BarChart3,
    description:
      "Bring sales, inventory, purchasing, payments and operations into useful management summaries.",
  },
  {
    id: "mobile",
    name: "Mobile application",
    icon: Smartphone,
    description:
      "Take inventory lookup, sales, approvals, deliveries and manager summaries beyond the office.",
  },
  {
    id: "payments",
    name: "Payments & integrations",
    icon: Network,
    description:
      "Configure M-Pesa collection workflows, bank and payment integrations, eTIMS and APIs to suit your organisation.",
  },
] as const;
export const services = [
  {
    name: "Healthcare information systems",
    icon: HeartPulse,
    description:
      "Connected patient, clinical, pharmacy and billing workflows with Funsoft HMIS / ERP.",
    to: "/healthcare",
  },
  {
    name: "Systems integration",
    icon: Network,
    description:
      "Bring business systems, payments and data together through purposeful integrations and APIs.",
    to: "/integrations",
  },
  {
    name: "Custom software & ICT",
    icon: Code2,
    description:
      "Web and mobile applications, infrastructure and technology shaped around your organisation.",
    to: "/services",
  },
] as const;
export const industries = [
  {
    name: "Retail & distribution",
    icon: Store,
    description: "Connect checkout, multi-location stock, procurement and customer accounts.",
    modules: "Inventory · POS · Purchasing · Finance",
  },
  {
    name: "Healthcare",
    icon: HeartPulse,
    description: "Connect patient administration, clinical departments, pharmacy and billing.",
    modules: "Funsoft HMIS · Pharmacy · Billing",
  },
  {
    name: "Hospitality & food operations",
    icon: ChefHat,
    description: "Follow ingredients from purchasing to preparation, service and consumption.",
    modules: "Kitchen · Recipes · Stock · POS",
  },
  {
    name: "Manufacturing",
    icon: Factory,
    description: "Bring materials, planning, production batches and costing into focus.",
    modules: "Production · BOM · Inventory · Purchasing",
  },
  {
    name: "Field sales & delivery",
    icon: Truck,
    description:
      "Give teams access to sales, orders, delivery status and customer records on the move.",
    modules: "Mobile · Sales · Dispatch · CRM",
  },
] as const;
export const implementation = [
  "Consultation",
  "Configuration",
  "Integration",
  "Training",
  "Rollout",
  "Ongoing support",
];
export const products = [
  {
    name: "Unga Maize Flour 2kg",
    sku: "PRD-001",
    location: "Nairobi warehouse",
    qty: 248,
    status: "In stock",
    price: 190,
  },
  {
    name: "Pishori Rice 5kg",
    sku: "PRD-002",
    location: "Nairobi warehouse",
    qty: 18,
    status: "Low stock",
    price: 850,
  },
  {
    name: "Sunflower Oil 1L",
    sku: "PRD-003",
    location: "Mombasa store",
    qty: 156,
    status: "In stock",
    price: 320,
  },
  {
    name: "Mumias Sugar 2kg",
    sku: "PRD-004",
    location: "Kisumu store",
    qty: 12,
    status: "Low stock",
    price: 310,
  },
  {
    name: "Kenyan Tea 500g",
    sku: "PRD-005",
    location: "Mombasa store",
    qty: 84,
    status: "In stock",
    price: 280,
  },
];
export const formatKsh = (amount: number) => `KSh ${amount.toLocaleString("en-KE")}`;
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ProPoint Technologies` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ProPoint Technologies` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export { Server, Settings };
