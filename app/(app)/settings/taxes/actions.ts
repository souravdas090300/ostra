"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireOwner } from "@/lib/auth";

const taxSettingsSchema = z.object({
  vatMode: z.enum(["NONE", "INCLUDED", "ADDED"]),
  vatRatePercent: z.coerce.number().min(0).max(25),
  vatOnCleaningFee: z.boolean(),
  ecoContributionOn: z.boolean(),
  taxConfirmed: z.boolean(),
});

export type TaxActionState = { error?: string } | undefined;

export async function updateTaxSettings(
  _prev: TaxActionState,
  formData: FormData,
): Promise<TaxActionState> {
  const session = await requireOwner();

  const parsed = taxSettingsSchema.safeParse({
    vatMode: formData.get("vatMode"),
    vatRatePercent: formData.get("vatRatePercent") || "0",
    vatOnCleaningFee: formData.get("vatOnCleaningFee") === "on",
    ecoContributionOn: formData.get("ecoContributionOn") === "on",
    taxConfirmed: formData.get("taxConfirmed") === "on",
  });
  if (!parsed.success) {
    return { error: "Invalid tax settings. Check the VAT rate (0–25%) and mode." };
  }

  const d = parsed.data;
  await prisma.owner.update({
    where: { id: session.id },
    data: {
      vatMode: d.vatMode,
      vatRateBps: Math.round(d.vatRatePercent * 100),
      vatOnCleaningFee: d.vatOnCleaningFee,
      ecoContributionOn: d.ecoContributionOn,
      // Any change clears the accountant confirmation unless re-ticked now.
      taxConfirmedAt: d.taxConfirmed ? new Date() : null,
    },
  });

  revalidatePath("/settings/taxes");
  return {};
}
