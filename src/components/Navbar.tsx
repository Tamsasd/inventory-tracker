"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutCommand } from "@/src/actions/auth/commands";

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/items", label: "Cikkek" },
  { href: "/categories", label: "Kategóriák" },
];

export function Navbar() {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/75 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-semibold tracking-tight text-neutral-100"
          >
            Inventory Tracker
          </Link>

          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-neutral-800 text-white font-medium"
                      : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <form action={logoutCommand}>
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg text-sm text-neutral-400 hover:text-red-400 hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            Kijelentkezés
          </button>
        </form>
      </nav>
    </header>
  );
}
