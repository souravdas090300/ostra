"use client";

import { useTransition } from "react";
import { setOwnerFlag } from "./actions";

export function OwnerFlags({
  ownerId,
  enquiriesEnabled,
  weeklySummaryEnabled,
}: {
  ownerId: string;
  enquiriesEnabled: boolean;
  weeklySummaryEnabled: boolean;
}) {
  const [pending, startTransition] = useTransition();

  const toggle = (flag: "enquiriesEnabled" | "weeklySummaryEnabled", value: boolean) =>
    startTransition(async () => {
      await setOwnerFlag(ownerId, flag, value);
    });

  return (
    <div className="flex flex-wrap gap-3 text-sm">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={enquiriesEnabled}
          disabled={pending}
          onChange={(e) => toggle("enquiriesEnabled", e.target.checked)}
        />
        Enquiry assistant enabled
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={weeklySummaryEnabled}
          disabled={pending}
          onChange={(e) => toggle("weeklySummaryEnabled", e.target.checked)}
        />
        Weekly summary email enabled
      </label>
    </div>
  );
}
