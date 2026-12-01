import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/company-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Technology Services",
      "Enterprise systems, custom software, integrations, infrastructure, digital transformation, implementation and support from ProPoint.",
    ),
  component: ServicesPage,
});
