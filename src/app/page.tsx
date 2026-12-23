import Link from "next/link";
import {
  ArrowRight,
  Wrench,
  Smartphone,
  Laptop,
  ShieldCheck,
  Check,
  Snowflake,
  Refrigerator,
  Tv,
  Waves,
  Zap,
} from "lucide-react";
import ThemeToggle from "@/components/shared/theme-toggle";

const categories = [
  {
    name: "Smartphone",
    icon: Smartphone,
    number: "01",
    description: "Screen, battery & device repair",
    visual: "bg-[#E6F2F5]",
    darkVisual: "dark:bg-[#203847]",
    iconColor: "text-[#172B3A]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "Laptop & PC",
    icon: Laptop,
    number: "02",
    description: "Hardware & software solutions",
    visual: "bg-[#E8EEF5]",
    darkVisual: "dark:bg-[#253747]",
    iconColor: "text-[#244D68]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "AC",
    icon: Snowflake,
    number: "03",
    description: "Cooling & maintenance service",
    visual: "bg-[#E2F3F6]",
    darkVisual: "dark:bg-[#193B45]",
    iconColor: "text-[#168C9D]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "Refrigerator",
    icon: Refrigerator,
    number: "04",
    description: "Cooling system & appliance repair",
    visual: "bg-[#E6F0F2]",
    darkVisual: "dark:bg-[#203B45]",
    iconColor: "text-[#24596B]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "TV",
    icon: Tv,
    number: "05",
    description: "Display & connectivity issues",
    visual: "bg-[#EEF0F3]",
    darkVisual: "dark:bg-[#303B47]",
    iconColor: "text-[#344D60]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "Washing Machine",
    icon: Waves,
    number: "06",
    description: "Drum, motor & drainage repair",
    visual: "bg-[#E5EFF3]",
    darkVisual: "dark:bg-[#1D3C45]",
    iconColor: "text-[#267B8C]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
  {
    name: "Electrical",
    icon: Zap,
    number: "07",
    description: "Home electrical solutions",
    visual: "bg-[#F3F0E9]",
    darkVisual: "dark:bg-[#403B30]",
    iconColor: "text-[#172B3A]",
    darkIconColor: "dark:text-[#A5E1E5]",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B3A] text-white transition-colors dark:bg-secondary dark:text-[#102B35]">
              <Wrench size={22} />
            </span>

            <span className="text-2xl font-bold tracking-tight text-primary">
              Fix<span className="text-secondary">Mate</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-text-secondary md:flex">
            <Link
              href="/"
              className="font-semibold text-primary transition hover:text-secondary"
            >
              Home
            </Link>

            <Link href="/services" className="transition hover:text-secondary">
              Services
            </Link>

            <Link href="/about" className="transition hover:text-secondary">
              About
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              href="/sign-in"
              className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface-muted sm:block"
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
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Repair made simple. Service made reliable.
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-[1.12] tracking-tight text-primary sm:text-6xl lg:text-[68px]">
            Your devices
            <br />
            deserve a
            <br />
            <span className="text-secondary">second life.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-text-secondary sm:text-lg">
            From everyday device issues to essential home appliance repairs,
            connect with skilled technicians and get things working again.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-xl bg-[#172B3A] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:bg-[#243E50] dark:bg-secondary dark:text-[#102B35] dark:hover:bg-[#55CBD5]"
            >
              Find a Service
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-primary transition hover:border-secondary hover:bg-secondary/5"
            >
              How It Works
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-border pt-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={20} className="text-secondary" />
              <span className="text-sm font-medium text-text-secondary">
                Verified Technicians
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Check size={20} className="text-secondary" />
              <span className="text-sm font-medium text-text-secondary">
                Secure Payments
              </span>
            </div>
          </div>
        </div>

        {/* Abstract Hero Visual */}
        <div className="relative mx-auto flex min-h-[390px] w-full max-w-[580px] items-center justify-center sm:min-h-[500px]">
          <div className="absolute inset-4 rotate-[-6deg] rounded-[48px] bg-secondary/10 sm:inset-8" />

          <div className="absolute right-8 top-5 h-24 w-24 rounded-full bg-accent/30 blur-2xl sm:right-16 sm:top-10" />

          <div className="absolute bottom-8 left-8 h-32 w-32 rounded-full bg-secondary/25 blur-3xl" />

          <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/30 sm:h-[350px] sm:w-[350px]" />

          <div className="absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-secondary/50 sm:h-[270px] sm:w-[270px]" />

          {/* Main Repair Panel */}
          <div className="relative z-10 flex h-[190px] w-[190px] rotate-[-7deg] items-center justify-center rounded-[36px] border border-white/20 bg-gradient-to-br from-[#36B8C5] to-[#172B3A] shadow-2xl shadow-primary/25 sm:h-[240px] sm:w-[240px]">
            <div className="absolute inset-3 rounded-[28px] border border-white/15" />

            <div className="flex flex-col items-center gap-3 text-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm sm:h-20 sm:w-20">
                <Wrench size={38} strokeWidth={1.5} />
              </div>

              <span className="text-xs font-medium tracking-[0.25em] text-white/80">
                REPAIR / RESTORE
              </span>
            </div>

            <div className="absolute -right-3 -top-3 h-7 w-7 rounded-lg bg-accent shadow-lg shadow-accent/30" />
          </div>

          {/* Smartphone Panel */}
          <div className="absolute left-2 top-12 z-20 flex h-28 w-20 rotate-[-12deg] flex-col items-center justify-between rounded-2xl border border-border bg-surface p-3 shadow-xl sm:left-7 sm:top-14 sm:h-36 sm:w-24">
            <div className="h-1 w-7 rounded-full bg-border" />
            <Smartphone size={32} className="text-secondary" />
            <div className="h-1.5 w-10 rounded-full bg-secondary/30" />
          </div>

          {/* Laptop Panel */}
          <div className="absolute bottom-12 right-0 z-20 flex h-28 w-36 rotate-[9deg] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xl sm:bottom-16 sm:right-2 sm:h-32 sm:w-44">
            <Laptop size={36} className="text-primary" />

            <div className="flex gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-secondary" />
              <span className="h-1.5 w-5 rounded-full bg-accent" />
              <span className="h-1.5 w-3 rounded-full bg-border" />
            </div>
          </div>

          <div className="absolute right-5 top-8 z-20 h-5 w-5 rounded-full bg-accent shadow-lg shadow-accent/30 sm:right-12 sm:top-12" />

          <div className="absolute bottom-12 left-10 z-20 h-3 w-3 rotate-45 rounded-sm bg-secondary sm:bottom-20 sm:left-16" />

          {/* Status Card */}
          <div className="absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-xl border border-border bg-surface/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-auto sm:right-8 sm:top-8 sm:translate-x-0">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15">
                <Check size={15} className="text-primary" />
              </span>

              <div>
                <p className="text-xs font-bold text-primary">
                  Quality Service
                </p>
                <p className="mt-0.5 text-[10px] text-text-secondary">
                  Every repair matters
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="bg-background px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                Our Expertise — 01 / 07
              </span>

              <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
                Everything needs
                <br />
                <span className="text-secondary">the right expert.</span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-7 text-text-secondary">
                Professional repair solutions for the devices and appliances you
                depend on every day.
              </p>

              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-3 text-sm font-bold text-primary transition-all hover:gap-5 hover:text-secondary"
              >
                Explore all services
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* Illustrated Category Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  href={`/services?category=${encodeURIComponent(category.name)}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl hover:shadow-primary/10"
                >
                  {/* Illustration Area */}
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden sm:h-48 ${category.visual} ${category.darkVisual}`}
                  >
                    {/* Grid Texture */}
                    <div
                      className="absolute inset-0 opacity-[0.12] dark:opacity-[0.08]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(23,43,58,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,0.3) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                      }}
                    />

                    {/* Category Label */}
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm dark:bg-[#172B3A]/90 dark:text-[#E8F1F5]">
                      {category.name}
                    </span>

                    {/* Soft Circular Background */}
                    <div className="absolute h-36 w-36 rounded-full bg-white/65 blur-xl transition-transform duration-500 group-hover:scale-125 dark:bg-[#A5E1E5]/10" />

                    {/* Large Illustration Icon */}
                    <Icon
                      size={84}
                      strokeWidth={1.35}
                      className={`relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 ${category.iconColor} ${category.darkIconColor}`}
                    />

                    {/* Decorative Accent */}
                    <span className="absolute bottom-5 right-6 h-2 w-2 rounded-full bg-white/90 dark:bg-[#A5E1E5]/60" />
                  </div>

                  {/* Card Information */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold tracking-tight text-primary sm:text-lg">
                          {category.name}
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-text-secondary sm:text-sm">
                          {category.description}
                        </p>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Section Footer */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <p className="text-xs font-medium text-text-muted">
              ONE PLATFORM · SEVEN SERVICE CATEGORIES
            </p>

            <span className="text-xs font-semibold text-primary">
              FIXMATE / SERVICES
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
