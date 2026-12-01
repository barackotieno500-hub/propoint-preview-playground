import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/components/company-pages";
import { pageHead } from "@/lib/site-data";

export const Route = createFileRoute("/solutions")({
  head: () =>
    pageHead(
      "Solutions & Industries",
      "Explore technology capabilities for retail, distribution, healthcare, manufacturing, hospitality and field operations.",
    ),
  component: SolutionsPage,
});
