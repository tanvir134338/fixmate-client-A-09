"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Wrench,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import ThemeToggle from "@/components/shared/theme-toggle";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

type AuthUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string;
};

// Profile Avatar Component
function ProfileAvatar({
  user,
  size = 40,
}: {
  user?: AuthUser;
  size?: number;
}) {
  if (user?.image) {
    return (
      <Image
        src={user.image}
        alt={user.name || "Profile"}
        width={size}
        height={size}
        unoptimized
        className="shrink-0 rounded-full border border-border object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-[#172B3A] text-sm font-bold text-white dark:bg-secondary dark:text-[#102B35]"
    >
      {user?.name?.charAt(0).toUpperCase() || "U"}
    </span>
  );
}

export default function PublicNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user as AuthUser | undefined;

  const dashboardHref =
    user?.role === "technician"
      ? "/dashboard/technician"
      : user?.role === "admin"
        ? "/dashboard/admin"
        : "/dashboard/customer";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close menus when pressing Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout failed:", error.message);
        return;
      }

      setProfileMenuOpen(false);
      setMobileMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  // Profile Dropdown
  const profileDropdown = (
    <div className="relative" ref={profileRef}>
      <button
        type="button"
        onClick={() => setProfileMenuOpen((prev) => !prev)}
        aria-expanded={profileMenuOpen}
        aria-haspopup="true"
        aria-label="Toggle profile menu"
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-surface-muted"
      >
        <ProfileAvatar user={user} />

        <span className="max-w-28 truncate text-sm font-semibold text-primary">
          {user?.name}
        </span>

        <ChevronDown
          size={17}
          className={`text-text-secondary transition-transform ${
            profileMenuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {profileMenuOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-xl border border-border bg-surface py-2 shadow-xl">
          {/* User Information */}
          <div className="border-b border-border px-4 py-3">
            <div className="flex items-center gap-3">
              <ProfileAvatar user={user} />

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-primary">
                  {user?.name}
                </p>

                <p className="truncate text-xs text-text-secondary">
                  {user?.email}
                </p>
              </div>
            </div>

            <p className="mt-2 text-xs capitalize text-secondary">
              {user?.role || "Customer"}
            </p>
          </div>

          {/* Dashboard */}
          <Link
            href={dashboardHref}
            onClick={() => {
              setProfileMenuOpen(false);
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-primary transition hover:bg-surface-muted"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>

          <div className="mx-3 border-t border-border" />

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-60 dark:hover:bg-red-950/20"
          >
            <LogOut size={17} />
            {loggingOut ? "Signing Out..." : "Logout"}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => {
            setMobileMenuOpen(false);
            setProfileMenuOpen(false);
          }}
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

          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-full bg-surface-muted" />
          ) : user ? (
            profileDropdown
          ) : (
            <>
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
            </>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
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
                onClick={() => {
                  setMobileMenuOpen(false);
                  setProfileMenuOpen(false);
                }}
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

            {isPending ? (
              <div className="h-10 animate-pulse rounded-lg bg-surface-muted" />
            ) : user ? (
              <div className="flex justify-end">{profileDropdown}</div>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
