import { createFileRoute } from "@tanstack/react-router";
import { HealthcarePage } from "@/components/company-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/healthcare")({
  head: () =>
    pageHead(
      "Healthcare Information Systems",
      "Funsoft HMIS / ERP capabilities for connected patient administration, clinical departments, pharmacy, billing and healthcare management.",
    ),
  component: HealthcarePage,
});
