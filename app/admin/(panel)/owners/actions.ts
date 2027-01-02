"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

const FLAGS = ["enquiriesEnabled", "weeklySummaryEnabled"] as const;
type Flag = (typeof FLAGS)[number];

export async function setOwnerFlag(
  ownerId: string,
  flag: Flag,
  value: boolean,
): Promise<{ error?: string }> {
  await requireAdmin();
  if (!FLAGS.includes(flag)) return { error: "Unknown flag" };

  const owner = await prisma.owner.findUnique({
    where: { id: ownerId },
    select: { [flag]: true },
  });
  if (!owner) return { error: "Client not found" };

  await prisma.owner.update({ where: { id: ownerId }, data: { [flag]: value } });
  await prisma.auditLog.create({
    data: {
      ownerId,
      action: `ADMIN_SET_${flag.toUpperCase()}`,
      targetType: "Owner",
      targetId: ownerId,
    },
  });
  revalidatePath(`/admin/owners/${ownerId}`);
  revalidatePath("/admin/owners");
  return {};
}
