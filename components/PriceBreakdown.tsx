export type PriceSnapshot = {
  nightsCents: number;
  cleaningCents: number;
  vatMode: "NONE" | "INCLUDED" | "ADDED";
  vatRateBps: number;
  vatCents: number;
  accommodationTotalCents: number;
  ecoCents: number;
  grandTotalCents: number;
  ecoDetail?: {
    adults: number;
    nights: number;
    confirmed: boolean;
  };
};

const eur = (cents: number) => `€${(cents / 100).toFixed(2)}`;

export function PriceBreakdown({ snapshot }: { snapshot: PriceSnapshot }) {
  const s = snapshot;
  return (
    <div className="mt-3 text-sm space-y-1">
      <div className="flex justify-between">
        <span>Nightly total</span>
        <span>{eur(s.nightsCents)}</span>
      </div>
      {s.cleaningCents > 0 && (
        <div className="flex justify-between">
          <span>Cleaning fee</span>
          <span>{eur(s.cleaningCents)}</span>
        </div>
      )}
      {s.vatMode !== "NONE" && (
        <div className="flex justify-between">
          <span>
            VAT ({Number((s.vatRateBps / 100).toFixed(2))}%
            {s.vatMode === "INCLUDED" ? ", included" : ""})
          </span>
          <span>{eur(s.vatCents)}</span>
        </div>
      )}
      {s.ecoCents > 0 && s.ecoDetail && (
        <div className="flex justify-between">
          <span>
            Eco-contribution (est.: {s.ecoDetail.adults} adult
            {s.ecoDetail.adults === 1 ? "" : "s"} × {s.ecoDetail.nights} night
            {s.ecoDetail.nights === 1 ? "" : "s"})
          </span>
          <span>{eur(s.ecoCents)}</span>
        </div>
      )}
      <div className="flex justify-between font-medium border-t pt-1">
        <span>Total</span>
        <span>{eur(s.grandTotalCents)}</span>
      </div>
      {s.ecoDetail && !s.ecoDetail.confirmed && (
        <p className="text-amber-700">
          Eco-contribution rate is announced, not yet confirmed.
        </p>
      )}
      <p className="text-gray-500">
        Tax amounts are an estimate. Confirm with your accountant.
      </p>
    </div>
  );
}
