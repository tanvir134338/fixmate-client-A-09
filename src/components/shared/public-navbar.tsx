"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Menu, X, ChevronDown } from "lucide-react";
import ThemeToggle from "@/components/shared/theme-toggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

export default function PublicNavbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B3A] text-white transition-colors dark:bg-secondary dark:text-[#102B35]">
            <Wrench size={22} />
          </span>

          <span className="text-2xl font-bold tracking-tight text-primary">
            Fix<span className="text-secondary">Mate</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-secondary ${
                isActive(link.href)
                  ? "font-semibold text-primary"
                  : "text-text-secondary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 sm:flex">
          <ThemeToggle />

          <Link
            href="/sign-in"
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface-muted"
          >
            Sign In
          </Link>

          <Link
            href="/sign-up"
            className="rounded-lg bg-[#172B3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#243E50] dark:bg-secondary dark:text-[#102B35] dark:hover:bg-[#55CBD5]"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-primary transition hover:border-secondary"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-5 py-5 sm:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive(link.href)
                    ? "bg-secondary/10 text-secondary"
                    : "text-text-secondary hover:bg-surface-muted hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="my-2 border-t border-border" />

            <Link
              href="/sign-in"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-primary transition hover:bg-surface-muted"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-[#172B3A] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#243E50] dark:bg-secondary dark:text-[#102B35]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
