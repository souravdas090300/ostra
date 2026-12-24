"use client";

import { useActionState, useState } from "react";
import type { TaxActionState } from "@/app/(app)/settings/taxes/actions";

type Values = {
  vatMode: "NONE" | "INCLUDED" | "ADDED";
  vatRatePercent: number;
  vatOnCleaningFee: boolean;
  ecoContributionOn: boolean;
  taxConfirmed: boolean;
};

const VAT_EXAMPLES: Record<"INCLUDED" | "ADDED", { label: string; text: string }> = {
  INCLUDED: {
    label: "Prices include VAT",
    text: "Your nightly prices already contain VAT. Example: €107.00 at 7% contains €7.00 VAT.",
  },
  ADDED: {
    label: "Add VAT on top",
    text: "VAT is added to the accommodation total. Example: €100.00 + 7% VAT = €107.00.",
  },
};

export function TaxSettingsForm({
  action,
  values,
  confirmedAt,
}: {
  action: (prev: TaxActionState, fd: FormData) => Promise<TaxActionState>;
  values: Values;
  confirmedAt: string | null;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [vatOn, setVatOn] = useState(values.vatMode !== "NONE");
  const [vatMode, setVatMode] = useState<"INCLUDED" | "ADDED">(
    values.vatMode === "ADDED" ? "ADDED" : "INCLUDED",
  );

  return (
    <form action={formAction} className="border rounded-lg p-6 space-y-6 max-w-2xl">
      <fieldset className="space-y-2">
        <legend className="text-lg font-medium">VAT</legend>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={vatOn}
            onChange={(e) => setVatOn(e.target.checked)}
          />
          <span className="font-medium">Charge VAT on quotes</span>
        </label>
        {!vatOn && (
          <p className="text-xs text-gray-500 pl-6">
            VAT is off — quotes show no VAT line. Your rate and cleaning-fee
            preference are kept for when you switch it back on.
          </p>
        )}
        <div hidden={!vatOn} className="space-y-2 pl-6">
          {vatOn &&
            (["INCLUDED", "ADDED"] as const).map((mode) => (
            <label key={mode} className="flex items-start gap-2 text-sm">
              <input
                type="radio"
                name="vatMode"
                value={mode}
                checked={vatMode === mode}
                onChange={() => setVatMode(mode)}
                className="mt-1"
              />
              <span>
                <span className="font-medium">{VAT_EXAMPLES[mode].label}</span>
                <span className="block text-gray-600">{VAT_EXAMPLES[mode].text}</span>
              </span>
            </label>
          ))}
          <label className="block pt-2">
            <span className="text-sm font-medium">VAT rate (%)</span>
            <input
              name="vatRatePercent"
              type="number"
              step="0.01"
              min="0"
              max="25"
              defaultValue={values.vatRatePercent}
              className="mt-1 w-32 rounded-md border px-3 py-2"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="vatOnCleaningFee"
              defaultChecked={values.vatOnCleaningFee}
            />
            VAT also applies to the cleaning fee
          </label>
        </div>
        {!vatOn && <input type="hidden" name="vatMode" value="NONE" />}
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-lg font-medium">Eco-contribution</legend>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="ecoContributionOn"
            defaultChecked={values.ecoContributionOn}
          />
          Show the eco-contribution estimate on quotes
        </label>
        <p className="text-xs text-gray-500">
          Charged per adult (18+) per night with a per-person cap, based on the
          apartment&apos;s accommodation type. Always an estimate — guests sharing
          a trip with other providers share the cap.
        </p>
      </fieldset>

      <fieldset className="space-y-2 border-t pt-4">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="taxConfirmed" className="mt-1" />
          <span>
            I checked these settings with my accountant
            {confirmedAt && (
              <span className="block text-xs text-gray-500">
                Last confirmed: {new Date(confirmedAt).toLocaleDateString()}
              </span>
            )}
          </span>
        </label>
        <p className="text-xs text-gray-500">
          Saving any change without this tick clears the confirmation.
        </p>
      </fieldset>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        disabled={pending}
        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save tax settings"}
      </button>
    </form>
  );
}
