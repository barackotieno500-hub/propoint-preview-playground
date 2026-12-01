import { createFileRoute } from "@tanstack/react-router";
import { FeaturesPage } from "@/components/product-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/erp-features")({
  head: () =>
    pageHead(
      "ERP Features",
      "Explore inventory, sales, purchasing, accounting, HR, manufacturing, kitchen, CRM, reporting and mobile ERP capabilities.",
    ),
  component: FeaturesPage,
});
