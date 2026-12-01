import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/product-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Inventory ERP & ICT Solutions",
      "Bring sales, inventory, purchasing, payments and operations together with ProPoint Inventory ERP in Kenya and East Africa.",
    ),
  component: HomePage,
});
