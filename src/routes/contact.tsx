import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact-page";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Request a Demo",
      "Discuss Inventory ERP, healthcare systems, integrations or ICT requirements with ProPoint Technologies.",
    ),
  component: ContactPage,
});
