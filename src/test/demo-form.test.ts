import { describe, expect, it } from "vitest";
import { demoEmail, validateDemo, type DemoValues } from "@/lib/demo-form";
const valid: DemoValues = {
  name: "Alex Otieno",
  email: "alex@example.com",
  company: "Example Trading",
  phone: "+254 712 345 678",
  interest: "Inventory ERP",
  message: "Two locations",
  consent: true,
};
describe("Demo enquiry", () => {
  it("accepts a complete enquiry", () => expect(validateDemo(valid)).toEqual({}));
  it("requires a valid email", () =>
    expect(validateDemo({ ...valid, email: "not-an-email" }).email).toBeTruthy());
  it("requires permission to contact the visitor", () =>
    expect(validateDemo({ ...valid, consent: false }).consent).toBeTruthy());
  it("allows an omitted optional phone", () =>
    expect(validateDemo({ ...valid, phone: "" })).toEqual({}));
  it("prepares the enquiry for the supplied ProPoint contact address", () =>
    expect(demoEmail(valid).startsWith("mailto:info@propointtech.co.ke?")).toBe(true));
  it("preserves visitor input in the prepared email", () =>
    expect(decodeURIComponent(demoEmail(valid))).toContain("Two locations"));
});
