import { describe, expect, it } from "vitest";
import {
  buildCsvContent,
  formatCompactCurrency,
  formatCurrency,
  getCurrencySymbol,
} from "./formatters";

describe("InsightFlow currency formatters", () => {
  it("returns expected currency symbols", () => {
    expect(getCurrencySymbol("USD")).toBe("$");
    expect(getCurrencySymbol("INR")).toBe("₹");
    expect(getCurrencySymbol("EUR")).toBe("€");
    expect(getCurrencySymbol("GBP")).toBe("£");
  });

  it("formats whole and decimal amounts cleanly", () => {
    expect(formatCurrency(48294, "USD")).toBe("$48,294");
    expect(formatCurrency(420.5, "USD", 2)).toBe("$420.50");
    expect(formatCurrency(48294, "INR")).toBe("₹48,294");
  });

  it("formats compact chart axis ticks correctly", () => {
    expect(formatCompactCurrency(0, "USD")).toBe("$0k");
    expect(formatCompactCurrency(45000, "USD")).toBe("$45k");
    expect(formatCompactCurrency(30000, "INR")).toBe("₹30k");
    expect(formatCompactCurrency(12000, "EUR")).toBe("€12k");
    expect(formatCompactCurrency(1400, "GBP")).toBe("£1k");
  });

  it("escapes quotes and commas in CSV output cleanly", () => {
    const csv = buildCsvContent([
      ["Customer", "Notes", "Amount"],
      ['Acme, "Pro"', 'Say "Hi"', 420],
    ]);

    expect(csv).toBe(
      '"Customer","Notes","Amount"\n"Acme, ""Pro""","Say ""Hi""","420"'
    );
  });
});
