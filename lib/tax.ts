// Pure tax/eco-contribution calculation. No DB access, no floating-point sums.
// All amounts are integer cents; VAT rounding is half-up per line.

export type VatMode = "NONE" | "INCLUDED" | "ADDED";
export type AccommodationType = "SHORT_LET" | "COLLECTIVE";

export type TaxConfig = {
  vatMode: VatMode;
  vatRateBps: number; // basis points: 700 = 7.00%
  vatOnCleaningFee: boolean;
  ecoOn: boolean;
};

export type EcoRateInput = {
  type: AccommodationType;
  effectiveFrom: string; // YYYY-MM-DD
  perAdultNightCents: number;
  capPerAdultCents: number;
  confirmed: boolean;
};

export type EcoDetail = {
  adults: number;
  nights: number;
  perAdultNightCents: number;
  capPerAdultCents: number;
  confirmed: boolean;
};

export type Breakdown = {
  nightsCents: number;
  cleaningCents: number;
  vatMode: VatMode;
  vatRateBps: number;
  vatCents: number;
  accommodationTotalCents: number;
  ecoCents: number;
  grandTotalCents: number;
  ecoDetail?: EcoDetail;
};

/** Round half-up for non-negative integers: round(n * num / den). */
export function roundDiv(n: number, num: number, den: number): number {
  return Math.floor((2 * n * num + den) / (2 * den));
}

/** Latest rate row with effectiveFrom <= checkInYmd for the given type. */
export function pickEcoRate(
  rates: EcoRateInput[],
  type: AccommodationType,
  checkInYmd: string,
): EcoRateInput | null {
  const candidates = rates.filter(
    (r) => r.type === type && r.effectiveFrom <= checkInYmd,
  );
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => (a.effectiveFrom < b.effectiveFrom ? 1 : -1));
  return candidates[0];
}

/**
 * Compute the full price breakdown for a stay.
 * - taxableBase = nights + (vatOnCleaningFee ? cleaning : 0)
 * - INCLUDED: VAT extracted from base; ADDED: VAT on top; NONE: no VAT.
 * - Eco-contribution is outside the VAT base, estimated per adult per night
 *   with a per-person cap; the rate in force is the one effective at check-in.
 * - adults defaults to guests when unknown (callers pass Math.max(1, guests)).
 */
export function computeBreakdown(p: {
  nightsCents: number;
  cleaningCents: number;
  nights: number;
  checkInYmd: string;
  guests: number;
  adults?: number;
  accommodationType: AccommodationType;
  tax: TaxConfig;
  ecoRates: EcoRateInput[];
}): Breakdown {
  const { nightsCents, cleaningCents, nights, tax } = p;
  const base = nightsCents + cleaningCents;
  const taxableBase = nightsCents + (tax.vatOnCleaningFee ? cleaningCents : 0);

  let vatCents = 0;
  let accommodationTotalCents = base;
  if (tax.vatMode === "INCLUDED") {
    vatCents = roundDiv(taxableBase, tax.vatRateBps, 10000 + tax.vatRateBps);
  } else if (tax.vatMode === "ADDED") {
    vatCents = roundDiv(taxableBase, tax.vatRateBps, 10000);
    accommodationTotalCents = base + vatCents;
  }

  let ecoCents = 0;
  let ecoDetail: EcoDetail | undefined;
  if (tax.ecoOn) {
    const rate = pickEcoRate(p.ecoRates, p.accommodationType, p.checkInYmd);
    if (rate) {
      const adults = Math.min(p.guests, Math.max(0, p.adults ?? p.guests));
      const perAdult = Math.min(
        nights * rate.perAdultNightCents,
        rate.capPerAdultCents,
      );
      ecoCents = adults * perAdult;
      ecoDetail = {
        adults,
        nights,
        perAdultNightCents: rate.perAdultNightCents,
        capPerAdultCents: rate.capPerAdultCents,
        confirmed: rate.confirmed,
      };
    }
  }

  return {
    nightsCents,
    cleaningCents,
    vatMode: tax.vatMode,
    vatRateBps: tax.vatRateBps,
    vatCents,
    accommodationTotalCents,
    ecoCents,
    grandTotalCents: accommodationTotalCents + ecoCents,
    ecoDetail,
  };
}
