"use client";

import { useActionState } from "react";
import { calculateBookingPrice } from "@/app/(app)/bookings/actions";

export function CalculatePriceButton({ bookingId }: { bookingId: string }) {
  const [state, formAction, pending] = useActionState(
    async () => calculateBookingPrice(bookingId),
    undefined as { error?: string } | undefined,
  );
  return (
    <span className="inline-flex items-center gap-2">
      <form action={formAction}>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
        >
          {pending ? "Calculating..." : "Calculate price"}
        </button>
      </form>
      {state?.error && <span className="text-sm text-red-600">{state.error}</span>}
    </span>
  );
}
