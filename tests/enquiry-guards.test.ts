import { describe, it, expect } from "vitest";
import { unsupportedAmounts } from "@/lib/enquiry-guards";

const allowed = new Set([362.1, 353.1, 23.1, 300, 30, 9, 1234.56, 1200, 1.2]);

describe("unsupportedAmounts", () => {
  it("accepts every breakdown line of a quote", () => {
    const reply =
      "Total €362.10: €300.00 nights, €30.00 cleaning, €23.10 VAT, €9.00 eco.";
    expect(unsupportedAmounts(reply, allowed)).toBe(false);
  });

  it("rejects an invented amount", () => {
    expect(unsupportedAmounts("Or €350.00 if you prefer.", allowed)).toBe(true);
  });

  it("accepts English thousands format", () => {
    expect(unsupportedAmounts("Total €1,234.56", allowed)).toBe(false);
  });

  it("accepts European thousands format", () => {
    expect(unsupportedAmounts("Total €1.234,56", allowed)).toBe(false);
  });

  it("accepts comma thousands without decimals", () => {
    expect(unsupportedAmounts("Total €1,200", allowed)).toBe(false);
  });

  it("accepts dot thousands without decimals", () => {
    expect(unsupportedAmounts("Total €1.200", allowed)).toBe(false);
  });

  it("accepts comma decimals", () => {
    expect(unsupportedAmounts("Total €362,10", allowed)).toBe(false);
  });

  it("rejects malformed multi-decimal tokens", () => {
    // €362.10.00 must not pass as 362.10 via parseFloat prefix parsing
    expect(unsupportedAmounts("Total €362.10.00", allowed)).toBe(true);
  });

  it("rejects amounts not in the allowed set", () => {
    expect(unsupportedAmounts("€999.99", allowed)).toBe(true);
  });
});
