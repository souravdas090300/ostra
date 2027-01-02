import Link from "next/link";
import { prisma } from "@/lib/db";
import { CALENDAR_STALE_MS } from "@/lib/availability-core";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setUTCHours(0, 0, 0, 0);
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const staleBefore = new Date(now.getTime() - CALENDAR_STALE_MS);

  const [
    ownerCount,
    apartmentCount,
    bookingCount,
    leadGroups,
    usageToday,
    usageMonth,
    recentJobs,
    staleFeeds,
    unmatchedCount,
  ] = await Promise.all([
    prisma.owner.count(),
    prisma.apartment.count(),
    prisma.booking.count({ where: { status: "CONFIRMED" } }),
    prisma.lead.groupBy({ by: ["status"], _count: true }),
    prisma.usageDaily.aggregate({
      where: { day: { gte: dayStart } },
      _sum: { count: true },
    }),
    prisma.usageDaily.aggregate({
      where: { day: { gte: monthStart } },
      _sum: { count: true },
    }),
    prisma.jobRun.findMany({
      orderBy: { startedAt: "desc" },
      take: 100,
    }),
    prisma.calendarFeed.count({
      where: {
        OR: [{ lastSuccessAt: null }, { lastSuccessAt: { lt: staleBefore } }],
      },
    }),
    prisma.unmatchedMessage.count(),
  ]);

  // Latest run per job + failure count in last 24h
  const latestByJob = new Map<string, (typeof recentJobs)[number]>();
  for (const j of recentJobs) {
    if (!latestByJob.has(j.job)) latestByJob.set(j.job, j);
  }
  const dayAgo = new Date(now.getTime() - 24 * 3_600_000);
  const failed24h = recentJobs.filter((j) => !j.ok && j.startedAt >= dayAgo).length;

  const leadByStatus = Object.fromEntries(
    leadGroups.map((g) => [g.status, g._count]),
  );

  const stats = [
    { label: "Clients", value: ownerCount },
    { label: "Apartments", value: apartmentCount },
    { label: "Confirmed bookings", value: bookingCount },
    { label: "Leads", value: leadGroups.reduce((n, g) => n + g._count, 0) },
    { label: "Messages today", value: usageToday._sum.count ?? 0 },
    { label: "Messages this month", value: usageMonth._sum.count ?? 0 },
    { label: "Stale calendar feeds", value: staleFeeds },
    { label: "Unmatched messages", value: unmatchedCount },
    { label: "Failed jobs (24h)", value: failed24h },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border bg-white p-4">
            <div className="text-2xl font-semibold">{s.value}</div>
            <div className="text-sm text-gray-600">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Leads by status</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          {["NEW", "QUOTED", "NEEDS_HOST", "BOOKED", "LOST"].map((s) => (
            <span key={s} className="rounded bg-gray-100 px-2 py-1">
              {s}: {leadByStatus[s] ?? 0}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-medium">Cron jobs — latest run</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-1">Job</th>
              <th>Last run</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {Array.from(latestByJob.values()).map((j) => (
              <tr key={j.job} className="border-b last:border-0">
                <td className="py-1 font-mono text-xs">{j.job}</td>
                <td>{j.startedAt.toISOString().replace("T", " ").slice(0, 16)}</td>
                <td>
                  {j.ok ? (
                    <span className="text-green-700">ok</span>
                  ) : (
                    <span className="text-red-700">failed</span>
                  )}
                  {j.summary && (
                    <span className="ml-2 text-gray-500">{j.summary}</span>
                  )}
                </td>
              </tr>
            ))}
            {latestByJob.size === 0 && (
              <tr>
                <td colSpan={3} className="py-2 text-gray-500">
                  No job runs recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        <Link href="/admin/owners" className="text-blue-600 hover:underline">
          Manage clients →
        </Link>
      </p>
    </div>
  );
}
