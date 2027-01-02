import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminOwnersPage() {
  const monthStart = new Date(
    Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1),
  );

  const [owners, apartments, bookingGroups, usageGroups] = await Promise.all([
    prisma.owner.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { apartments: true, leads: true, unmatched: true } },
      },
    }),
    prisma.apartment.findMany({ select: { id: true, ownerId: true } }),
    prisma.booking.groupBy({ by: ["apartmentId"], _count: true }),
    prisma.usageDaily.groupBy({
      by: ["ownerId"],
      where: { day: { gte: monthStart } },
      _sum: { count: true },
    }),
  ]);

  const aptOwner = new Map(apartments.map((a) => [a.id, a.ownerId]));
  const bookingsByOwner = new Map<string, number>();
  for (const g of bookingGroups) {
    const oid = aptOwner.get(g.apartmentId);
    if (oid) bookingsByOwner.set(oid, (bookingsByOwner.get(oid) ?? 0) + g._count);
  }
  const usageByOwner = new Map(
    usageGroups.map((u) => [u.ownerId, u._sum.count ?? 0]),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Clients ({owners.length})</h1>
      <div className="rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="px-4 py-2">Email</th>
              <th>Joined</th>
              <th>Apts</th>
              <th>Bookings</th>
              <th>Leads</th>
              <th>Msgs/mo</th>
              <th>Flags</th>
            </tr>
          </thead>
          <tbody>
            {owners.map((o) => (
              <tr key={o.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-2">
                  <Link
                    href={`/admin/owners/${o.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    {o.email}
                  </Link>
                </td>
                <td>{o.createdAt.toISOString().slice(0, 10)}</td>
                <td>{o._count.apartments}</td>
                <td>{bookingsByOwner.get(o.id) ?? 0}</td>
                <td>{o._count.leads}</td>
                <td>{usageByOwner.get(o.id) ?? 0}</td>
                <td className="space-x-1">
                  {o.enquiriesEnabled && (
                    <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs text-green-800">
                      enquiries
                    </span>
                  )}
                  {!o.weeklySummaryEnabled && (
                    <span className="rounded bg-gray-200 px-1.5 py-0.5 text-xs text-gray-700">
                      no summary
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {owners.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-4 text-gray-500">
                  No clients yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
