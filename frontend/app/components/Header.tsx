"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/eleicoes", label: "Eleições" },
  { href: "/brasilia", label: "Brasília" },
  { href: "/midia", label: "Mídia" },
  { href: "/redes", label: "Redes" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-neutral-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <h1 className="text-lg font-semibold tracking-tight">
            <Link href="/">Portal Política 2026</Link>
          </h1>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-primary-400 transition-colors ${
                  pathname === item.href || pathname?.startsWith(item.href + "/") ? "text-primary-400" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}