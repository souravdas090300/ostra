import { prisma } from "@/lib/db";
import { requireOwner } from "@/lib/auth";
import { updateTaxSettings } from "./actions";
import { TaxSettingsForm } from "@/components/TaxSettingsForm";

export default async function TaxesSettingsPage() {
  const session = await requireOwner();
  const [owner, ecoRates] = await Promise.all([
    prisma.owner.findUnique({
      where: { id: session.id },
      select: {
        vatMode: true,
        vatRateBps: true,
        vatOnCleaningFee: true,
        ecoContributionOn: true,
        taxConfirmedAt: true,
      },
    }),
    prisma.ecoRate.findMany({ orderBy: [{ type: "asc" }, { effectiveFrom: "asc" }] }),
  ]);
  if (!owner) throw new Error("Owner not found");

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Taxes &amp; eco-contribution</h1>
      <p className="text-sm text-gray-600">
        Ostra is not an accounting system. These settings only affect the price
        breakdown shown in quotes and stored on bookings. Tax amounts are an
        estimate. Confirm with your accountant.
      </p>

      {!owner.taxConfirmedAt && (
        <div className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Tax estimate, not confirmed — quotes carry this notice until you tick
          the confirmation below.
        </div>
      )}

      <TaxSettingsForm
        action={updateTaxSettings}
        values={{
          vatMode: owner.vatMode,
          vatRatePercent: owner.vatRateBps / 100,
          vatOnCleaningFee: owner.vatOnCleaningFee,
          ecoContributionOn: owner.ecoContributionOn,
          taxConfirmed: false,
        }}
        confirmedAt={owner.taxConfirmedAt?.toISOString() ?? null}
      />

      <div className="border rounded-lg p-6 space-y-3">
        <h2 className="text-lg font-medium">Eco-contribution rates</h2>
        <p className="text-sm text-gray-600">
          Read-only reference rates, effective-dated. Maintained by the operator;
          the rate in force is the one effective at check-in.
        </p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-1">Type</th>
              <th>Effective from</th>
              <th>Per adult / night</th>
              <th>Cap per adult</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ecoRates.map((r) => (
              <tr key={r.id} className="border-b last:border-0">
                <td className="py-1">
                  {r.type === "SHORT_LET" ? "Short-let" : "Collective"}
                </td>
                <td>{r.effectiveFrom.toISOString().slice(0, 10)}</td>
                <td>€{(r.perAdultNightCents / 100).toFixed(2)}</td>
                <td>€{(r.capPerAdultCents / 100).toFixed(2)}</td>
                <td>
                  {r.confirmed ? (
                    <span className="text-green-700">Confirmed</span>
                  ) : (
                    <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-amber-800">
                      Announced, not yet confirmed
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
