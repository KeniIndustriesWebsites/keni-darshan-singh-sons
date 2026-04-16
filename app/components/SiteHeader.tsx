"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-white/90 backdrop-blur-md">
      <div className="layout-shell flex items-center justify-between gap-4 py-4">
        <div className="grid items-center gap-2 sm:grid-cols-[58px_1fr]">
          <Link
            href="/"
            aria-label="Darshan Singh and Sons Home"
            className="relative h-[52px] w-[58px] overflow-hidden"
          >
            <Image
              src="/darshansinghandsons.png"
              alt="Darshan Singh and Sons logo"
              fill
              sizes="58px"
              className="object-contain"
              priority
            />
          </Link>
          <div>
            <Link href="/" className="headline text-[1.28rem] font-extrabold text-(--ink-0)">
              Darshan Singh and Sons
            </Link>
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-(--ink-1)">
              Die cast and forged product trading
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center border border-(--line) bg-(--bg-2) text-(--ink-0) transition hover:border-(--signal) md:hidden"
        >
          {isMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6L18 18" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7H20" />
              <path d="M4 12H20" />
              <path d="M4 17H20" />
            </svg>
          )}
        </button>

        <nav className="hidden flex-wrap items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
                  ? "border-(--brand) bg-(--brand) text-white"
                  : "border-(--line) bg-white text-(--ink-0) hover:border-(--signal) hover:text-(--signal)"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div
        className={`layout-shell overflow-hidden transition-all duration-300 md:hidden ${
          isMenuOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition ${
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
                  ? "border-(--brand) bg-(--brand) text-white"
                  : "border-(--line) bg-white text-(--ink-0) hover:border-(--signal) hover:text-(--signal)"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
