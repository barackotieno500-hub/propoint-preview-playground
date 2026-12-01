import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import { createRouter, RouterProvider, createRootRoute } from "@tanstack/react-router";
import { DesktopPreview, DevicePreview } from "@/components/erp-preview";
afterEach(cleanup);
function mount(component: React.ReactNode) {
  const route = createRootRoute({ component: () => component });
  const router = createRouter({ routeTree: route });
  return render(<RouterProvider router={router} />);
}
describe("Product previews", () => {
  it("switches desktop and mobile interfaces", async () => {
    mount(<DevicePreview />);
    const mobile = await screen.findByRole("button", { name: /^Mobile$/ });
    fireEvent.click(mobile);
    expect(screen.getAllByText("Good morning, Alex")).toHaveLength(1);
    expect(screen.getByText("My deliveries")).toBeInTheDocument();
  });
  it("filters inventory sample records by query and location", async () => {
    mount(<DesktopPreview initialView="inventory" />);
    const search = await screen.findByLabelText("Search inventory products");
    fireEvent.change(search, { target: { value: "Rice" } });
    expect(screen.getByText("Pishori Rice 5kg")).toBeInTheDocument();
    expect(screen.queryByText("Unga Maize Flour 2kg")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Filter inventory location"), {
      target: { value: "Mombasa store" },
    });
    expect(screen.getByText("No products match your search.")).toBeInTheDocument();
  });
});
