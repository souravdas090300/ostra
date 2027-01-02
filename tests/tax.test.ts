import { describe, it, expect } from "vitest";
import {
  computeBreakdown,
  pickEcoRate,
  roundDiv,
  type EcoRateInput,
  type TaxConfig,
} from "@/lib/tax";

const NO_ECO: TaxConfig = {
  vatMode: "NONE",
  vatRateBps: 700,
  vatOnCleaningFee: true,
  ecoOn: false,
};

const base = {
  nights: 3,
  checkInYmd: "2026-06-01",
  guests: 2,
  accommodationType: "SHORT_LET" as const,
  ecoRates: [] as EcoRateInput[],
};

describe("roundDiv", () => {
  it("rounds half up", () => {
    expect(roundDiv(100, 1, 2)).toBe(50);
    expect(roundDiv(101, 1, 2)).toBe(51); // 50.5 -> 51
    expect(roundDiv(1, 1, 3)).toBe(0);
    expect(roundDiv(2, 1, 3)).toBe(1);
  });
});

describe("VAT NONE", () => {
  it("no VAT line, total is nights + cleaning", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 30000,
      cleaningCents: 5000,
      tax: NO_ECO,
    });
    expect(b.vatCents).toBe(0);
    expect(b.accommodationTotalCents).toBe(35000);
    expect(b.grandTotalCents).toBe(35000);
    expect(b.ecoCents).toBe(0);
  });
});

describe("VAT INCLUDED", () => {
  const tax: TaxConfig = { ...NO_ECO, vatMode: "INCLUDED", vatRateBps: 700 };

  it("extracts 7% VAT: EUR 107.00 contains EUR 7.00", () => {
    // base = 10700 cents; vat = round(10700*700/10700) = 700
    const b = computeBreakdown({
      ...base,
      nightsCents: 10000,
      cleaningCents: 700,
      tax,
    });
    // taxableBase = 10700 (cleaning in base), vat = 10700*700/10700 = 700
    expect(b.vatCents).toBe(700);
    expect(b.accommodationTotalCents).toBe(10700);
    expect(b.grandTotalCents).toBe(10700);
  });

  it("excludes cleaning fee from base when vatOnCleaningFee=false", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 10000,
      cleaningCents: 1000,
      tax: { ...tax, vatOnCleaningFee: false },
    });
    // taxableBase = 10000; vat = round(10000*700/10700) = 654
    expect(b.vatCents).toBe(654);
    expect(b.accommodationTotalCents).toBe(11000);
  });
});

describe("VAT ADDED", () => {
  const tax: TaxConfig = { ...NO_ECO, vatMode: "ADDED", vatRateBps: 700 };

  it("EUR 100.00 + 7% = EUR 7.00 VAT, EUR 107.00 total", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 9000,
      cleaningCents: 1000,
      tax,
    });
    // taxableBase = 10000; vat = 700; total = 10700
    expect(b.vatCents).toBe(700);
    expect(b.accommodationTotalCents).toBe(10700);
    expect(b.grandTotalCents).toBe(10700);
  });

  it("rounds half up on odd cents", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 333,
      cleaningCents: 0,
      tax,
    });
    // 333*700/10000 = 23.31 -> 23
    expect(b.vatCents).toBe(23);
  });
});

describe("edge cases", () => {
  it("zero price gives zero VAT", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 0,
      cleaningCents: 0,
      tax: { ...NO_ECO, vatMode: "ADDED" },
    });
    expect(b.vatCents).toBe(0);
    expect(b.grandTotalCents).toBe(0);
  });

  it("large totals stay exact integers", () => {
    const b = computeBreakdown({
      ...base,
      nightsCents: 123456789,
      cleaningCents: 0,
      tax: { ...NO_ECO, vatMode: "INCLUDED" },
    });
    expect(Number.isInteger(b.vatCents)).toBe(true);
    expect(b.grandTotalCents).toBe(123456789);
  });
});

const ECO_RATES: EcoRateInput[] = [
  { type: "SHORT_LET", effectiveFrom: "2000-01-01", perAdultNightCents: 150, capPerAdultCents: 2250, confirmed: true },
  { type: "SHORT_LET", effectiveFrom: "2027-01-01", perAdultNightCents: 1000, capPerAdultCents: 8000, confirmed: false },
  { type: "COLLECTIVE", effectiveFrom: "2000-01-01", perAdultNightCents: 150, capPerAdultCents: 2250, confirmed: true },
  { type: "COLLECTIVE", effectiveFrom: "2027-01-01", perAdultNightCents: 800, capPerAdultCents: 6400, confirmed: false },
];

const ecoTax: TaxConfig = { ...NO_ECO, ecoOn: true };

describe("eco-contribution", () => {
  it("2026 rate: EUR 1.50/night, cap EUR 22.50 hit after 15 nights", () => {
    const b = computeBreakdown({
      ...base,
      nights: 20,
      nightsCents: 100000,
      cleaningCents: 0,
      guests: 2,
      adults: 2,
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // perAdult = min(20*150, 2250) = 2250; eco = 2*2250 = 4500
    expect(b.ecoCents).toBe(4500);
    expect(b.ecoDetail?.confirmed).toBe(true);
    expect(b.ecoDetail?.perAdultNightCents).toBe(150);
  });

  it("2027 short-let: cap after 8 nights; 10 nights x 2 adults = EUR 160", () => {
    const b = computeBreakdown({
      ...base,
      nights: 10,
      nightsCents: 100000,
      cleaningCents: 0,
      checkInYmd: "2027-02-01",
      guests: 2,
      adults: 2,
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // perAdult = min(10*1000, 8000) = 8000; eco = 2*8000 = 16000
    expect(b.ecoCents).toBe(16000);
    expect(b.ecoDetail?.confirmed).toBe(false);
  });

  it("collective rate differs from short-let in 2027", () => {
    const b = computeBreakdown({
      ...base,
      nights: 10,
      nightsCents: 100000,
      cleaningCents: 0,
      checkInYmd: "2027-02-01",
      guests: 2,
      adults: 2,
      accommodationType: "COLLECTIVE",
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // perAdult = min(10*800, 6400) = 6400; eco = 2*6400 = 12800
    expect(b.ecoCents).toBe(12800);
  });

  it("adults defaults to guests when unknown", () => {
    const b = computeBreakdown({
      ...base,
      nights: 2,
      nightsCents: 10000,
      cleaningCents: 0,
      guests: 3,
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // 3 adults * 2 nights * 150 = 900
    expect(b.ecoDetail?.adults).toBe(3);
    expect(b.ecoCents).toBe(900);
  });

  it("adults is clamped to the guest count", () => {
    const b = computeBreakdown({
      ...base,
      nights: 2,
      nightsCents: 10000,
      cleaningCents: 0,
      guests: 2,
      adults: 5,
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // 2 adults (clamped) * 2 nights * 150 = 600
    expect(b.ecoDetail?.adults).toBe(2);
    expect(b.ecoCents).toBe(600);
  });

  it("stay crossing 2027-01-01 uses the check-in rate", () => {
    const b = computeBreakdown({
      ...base,
      nights: 10,
      nightsCents: 100000,
      cleaningCents: 0,
      checkInYmd: "2026-12-28", // ends 2027-01-07
      guests: 1,
      adults: 1,
      tax: ecoTax,
      ecoRates: ECO_RATES,
    });
    // check-in rate = 2026: perAdult = min(10*150, 2250) = 1500
    expect(b.ecoCents).toBe(1500);
    expect(b.ecoDetail?.confirmed).toBe(true);
  });

  it("eco is never part of the VAT base", () => {
    const b = computeBreakdown({
      ...base,
      nights: 5,
      nightsCents: 50000,
      cleaningCents: 5000,
      guests: 2,
      adults: 2,
      tax: { ...ecoTax, vatMode: "ADDED", vatRateBps: 700 },
      ecoRates: ECO_RATES,
    });
    // VAT only on 55000; eco added after
    expect(b.vatCents).toBe(3850);
    expect(b.accommodationTotalCents).toBe(58850);
    expect(b.grandTotalCents).toBe(b.accommodationTotalCents + b.ecoCents);
  });

  it("no eco when switch off or no rate row", () => {
    const off = computeBreakdown({
      ...base,
      nightsCents: 10000,
      cleaningCents: 0,
      tax: NO_ECO,
      ecoRates: ECO_RATES,
    });
    expect(off.ecoCents).toBe(0);
    const noRate = computeBreakdown({
      ...base,
      nightsCents: 10000,
      cleaningCents: 0,
      tax: ecoTax,
      ecoRates: [],
    });
    expect(noRate.ecoCents).toBe(0);
    expect(noRate.ecoDetail).toBeUndefined();
  });
});

describe("golden cases (spec §6)", () => {
  // 3 nights @ EUR 100.00 = 300.00 + 30.00 cleaning = 330.00 base,
  // 7% VAT, 2 adults, eco on, check-in 2026-06-01 (2026 rate: 1.50/night, cap 22.50)
  const golden = {
    nights: 3,
    nightsCents: 30000,
    cleaningCents: 3000,
    checkInYmd: "2026-06-01",
    guests: 2,
    adults: 2,
    accommodationType: "SHORT_LET" as const,
    ecoRates: ECO_RATES,
  };

  it("ADDED: VAT 23.10, accommodation 353.10, eco 9.00, grand 362.10", () => {
    const b = computeBreakdown({
      ...golden,
      tax: { ...NO_ECO, vatMode: "ADDED", ecoOn: true },
    });
    expect(b.vatCents).toBe(2310);
    expect(b.accommodationTotalCents).toBe(35310);
    expect(b.ecoCents).toBe(900);
    expect(b.grandTotalCents).toBe(36210);
  });

  it("INCLUDED: VAT 21.59, accommodation 330.00, grand 339.00", () => {
    const b = computeBreakdown({
      ...golden,
      tax: { ...NO_ECO, vatMode: "INCLUDED", ecoOn: true },
    });
    expect(b.vatCents).toBe(2159);
    expect(b.accommodationTotalCents).toBe(33000);
    expect(b.ecoCents).toBe(900);
    expect(b.grandTotalCents).toBe(33900);
  });

  it("NONE: grand 339.00", () => {
    const b = computeBreakdown({
      ...golden,
      tax: { ...NO_ECO, ecoOn: true },
    });
    expect(b.vatCents).toBe(0);
    expect(b.accommodationTotalCents).toBe(33000);
    expect(b.ecoCents).toBe(900);
    expect(b.grandTotalCents).toBe(33900);
  });

  it("same stay from 2027-01-01 (short-let): eco 60.00", () => {
    const b = computeBreakdown({
      ...golden,
      checkInYmd: "2027-01-01",
      tax: { ...NO_ECO, ecoOn: true },
    });
    // perAdult = min(3*1000, 8000) = 3000; eco = 2*3000 = 6000
    expect(b.ecoCents).toBe(6000);
    expect(b.ecoDetail?.confirmed).toBe(false);
  });

  it("10 nights, 2 adults, 2027 short-let: eco 160.00 (cap)", () => {
    const b = computeBreakdown({
      ...golden,
      nights: 10,
      nightsCents: 100000,
      checkInYmd: "2027-03-01",
      tax: { ...NO_ECO, ecoOn: true },
    });
    expect(b.ecoCents).toBe(16000);
  });
});

describe("pickEcoRate", () => {
  it("picks latest effectiveFrom <= check-in", () => {
    expect(pickEcoRate(ECO_RATES, "SHORT_LET", "2026-12-31")?.perAdultNightCents).toBe(150);
    expect(pickEcoRate(ECO_RATES, "SHORT_LET", "2027-01-01")?.perAdultNightCents).toBe(1000);
    expect(pickEcoRate(ECO_RATES, "COLLECTIVE", "2030-01-01")?.perAdultNightCents).toBe(800);
    expect(pickEcoRate(ECO_RATES, "SHORT_LET", "1999-01-01")).toBeNull();
  });
});
