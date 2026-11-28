"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutCommand } from "@/src/actions/auth/commands";

const navLinks = [
  { href: "/", label: "dashboard" },
  { href: "/items", label: "cikkek" },
  { href: "/categories", label: "kategóriák" },
];

export function Navbar() {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  return (
    <header className="w-full max-w-5xl mx-auto px-5 pt-5 pb-2 flex items-center justify-between select-none">
      <Link
        href="/"
        className="text-2xl text-txt-primary hover:text-txt transition-colors"
      >
        inventory tracker
      </Link>

      <nav className="flex items-center gap-5">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-base transition-all duration-150 ${
                isActive
                  ? "text-err cursor-default"
                  : "text-txt-primary hover:text-txt hover:-translate-y-0.5 active:text-err"
              }`}
            >
              {link.label}
            </Link>
          );
        })}

        <span className="text-txt-secondary">|</span>

        <form action={logoutCommand}>
          <button
            type="submit"
            className="text-base text-txt-primary hover:text-err hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
          >
            kilépés
          </button>
        </form>
      </nav>
    </header>
  );
}
