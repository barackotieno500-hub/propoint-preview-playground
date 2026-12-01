import retail from "@/assets/retail-business.jpg";
import warehouse from "@/assets/warehouse-business.jpg";
import healthcare from "@/assets/healthcare-business.jpg";
import hospitality from "@/assets/hospitality-business.jpg";
import manufacturing from "@/assets/manufacturing-business.jpg";
import delivery from "@/assets/delivery-business.jpg";

export const businessImages = [
  { id: "retail", name: "Retail & point of sale", image: retail, alt: "Illustrative Kenyan shop owner assisting a customer at checkout", detail: "Stock, sales and customers. Connected.", to: "/inventory-erp" },
  { id: "distribution", name: "Warehousing & distribution", image: warehouse, alt: "Illustrative warehouse team reviewing stock on a tablet", detail: "From receiving to dispatch. One clear picture.", to: "/inventory-erp" },
  { id: "healthcare", name: "Hospitals & clinics", image: healthcare, alt: "Illustrative healthcare professionals reviewing a tablet in a clinic", detail: "Patient administration, pharmacy and billing.", to: "/healthcare" },
  { id: "hospitality", name: "Hospitality & food", image: hospitality, alt: "Illustrative chefs preparing food in a restaurant kitchen", detail: "Ingredients, recipes and costs. In focus.", to: "/solutions" },
  { id: "manufacturing", name: "Manufacturing", image: manufacturing, alt: "Illustrative manufacturing team inspecting a packaging production line", detail: "Materials, production and inventory. In sync.", to: "/solutions" },
  { id: "delivery", name: "Field sales & delivery", image: delivery, alt: "Illustrative delivery professional handing a parcel to a business owner", detail: "Orders and fulfilment. Beyond the office.", to: "/solutions" },
] as const;

export type BusinessImage = (typeof businessImages)[number];