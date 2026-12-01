import { createFileRoute } from "@tanstack/react-router";
import { IntegrationsPage } from "@/components/company-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/integrations")({
  head: () =>
    pageHead(
      "Integrations & APIs",
      "Explore configurable M-Pesa, bank, payment, POS, eTIMS and API integration capabilities with ProPoint Technologies.",
    ),
  component: IntegrationsPage,
});
