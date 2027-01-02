import { redirect } from "next/navigation";
import { auth } from "./auth";

/** The logged-in platform admin, or a redirect to /admin/login. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.isAdmin) redirect("/admin/login");
  return session.user;
}
