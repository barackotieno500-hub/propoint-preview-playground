import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/company-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About ProPoint",
      "ProPoint Technologies connects people, processes and data with practical ICT solutions for Kenya and East Africa.",
    ),
  component: AboutPage,
});
