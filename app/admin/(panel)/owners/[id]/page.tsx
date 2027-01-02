import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { OwnerFlags } from "../OwnerFlags";

export const dynamic = "force-dynamic";

const eur = (cents: number) => `€${(cents / 100).toFixed(2)}`;

export default async function AdminOwnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const monthStart = new Date(
    Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1),
  );

  const owner = await prisma.owner.findUnique({
    where: { id },
    include: {
      apartments: { select: { id: true, name: true, maxGuests: true } },
      _count: { select: { leads: true, unmatched: true } },
    },
  });
  if (!owner) notFound();

  const [leadGroups, bookings, usage, recentLeads] = await Promise.all([
    prisma.lead.groupBy({ by: ["status"], where: { ownerId: id }, _count: true }),
    prisma.booking.findMany({
      where: { apartment: { ownerId: id } },
      orderBy: { checkIn: "desc" },
      take: 10,
      select: {
        id: true,
        checkIn: true,
        checkOut: true,
        guestName: true,
        status: true,
        guests: true,
        apartment: { select: { name: true } },
      },
    }),
    prisma.usageDaily.groupBy({
      by: ["kind"],
      where: { ownerId: id, day: { gte: monthStart } },
      _sum: { count: true },
    }),
    prisma.lead.findMany({
      where: { ownerId: id },
      orderBy: { lastInboundAt: "desc" },
      take: 10,
      select: {
        id: true,
        phone: true,
        name: true,
        status: true,
        lastInboundAt: true,
      },
    }),
  ]);

  const leadByStatus = Object.fromEntries(
    leadGroups.map((g) => [g.status, g._count]),
  );

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/owners" className="text-sm text-blue-600 hover:underline">
          ← All clients
        </Link>
        <h1 className="text-xl font-semibold">{owner.email}</h1>
        <p className="text-sm text-gray-600">
          Joined {owner.createdAt.toISOString().slice(0, 10)} ·{" "}
          {owner.apartments.length} apartments · host language{" "}
          {owner.hostLanguage}
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 text-lg font-medium">Feature flags</h2>
        <OwnerFlags
          ownerId={owner.id}
          enquiriesEnabled={owner.enquiriesEnabled}
          weeklySummaryEnabled={owner.weeklySummaryEnabled}
        />
        <p className="mt-2 text-xs text-gray-500">
          AI budget {eur(owner.monthlyAiBudgetCents)}/month · template cap{" "}
          {owner.monthlyTemplateCap}/month · retention {owner.retentionDays} days
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 text-lg font-medium">Apartments</h2>
        <ul className="text-sm space-y-1">
          {owner.apartments.map((a) => (
            <li key={a.id}>
              {a.name} — max {a.maxGuests} guests
            </li>
          ))}
          {owner.apartments.length === 0 && (
            <li className="text-gray-500">No apartments.</li>
          )}
        </ul>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 text-lg font-medium">Leads by status</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          {["NEW", "QUOTED", "NEEDS_HOST", "BOOKED", "LOST"].map((s) => (
            <span key={s} className="rounded bg-gray-100 px-2 py-1">
              {s}: {leadByStatus[s] ?? 0}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 text-lg font-medium">Usage this month</h2>
        <table className="w-full text-sm">
          <tbody>
            {usage.map((u) => (
              <tr key={u.kind} className="border-b last:border-0">
                <td className="py-1 font-mono text-xs">{u.kind}</td>
                <td className="text-right">{u._sum.count ?? 0}</td>
              </tr>
            ))}
            {usage.length === 0 && (
              <tr>
                <td className="py-1 text-gray-500">No usage this month.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border bg-white p-4">
          <h2 className="mb-2 text-lg font-medium">Recent bookings</h2>
          <ul className="text-sm space-y-1">
            {bookings.map((b) => (
              <li key={b.id} className="flex justify-between gap-2">
                <span>
                  {b.apartment.name} · {b.guestName ?? "guest"} ·{" "}
                  {b.checkIn.toISOString().slice(0, 10)} →{" "}
                  {b.checkOut.toISOString().slice(0, 10)}
                </span>
                <span className="text-gray-500">{b.status}</span>
              </li>
            ))}
            {bookings.length === 0 && (
              <li className="text-gray-500">No bookings.</li>
            )}
          </ul>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <h2 className="mb-2 text-lg font-medium">Recent leads</h2>
          <ul className="text-sm space-y-1">
            {recentLeads.map((l) => (
              <li key={l.id} className="flex justify-between gap-2">
                <span>
                  {l.name ?? l.phone} ·{" "}
                  {l.lastInboundAt.toISOString().slice(0, 10)}
                </span>
                <span className="text-gray-500">{l.status}</span>
              </li>
            ))}
            {recentLeads.length === 0 && (
              <li className="text-gray-500">No leads.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
