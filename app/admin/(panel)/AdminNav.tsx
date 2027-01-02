"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

export function AdminNav() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <nav className="flex items-center gap-4 text-sm">
          <span className="font-semibold">Ostra Admin</span>
          <Link href="/admin" className="text-gray-600 hover:text-gray-900">
            Dashboard
          </Link>
          <Link href="/admin/owners" className="text-gray-600 hover:text-gray-900">
            Clients
          </Link>
        </nav>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
