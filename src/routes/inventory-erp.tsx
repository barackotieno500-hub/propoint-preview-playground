import { createFileRoute } from "@tanstack/react-router";
import { InventoryPage } from "@/components/product-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/inventory-erp")({
  head: () =>
    pageHead(
      "Inventory ERP",
      "Explore ProPoint Inventory ERP, with connected desktop and mobile workflows for inventory, sales, purchasing, finance and delivery.",
    ),
  component: InventoryPage,
});
