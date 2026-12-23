"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Smartphone,
  Laptop,
  Snowflake,
  Refrigerator,
  Tv,
  Waves,
  Zap,
  Clock3,
  MapPin,
  Wrench,
  X,
} from "lucide-react";

import PublicNavbar from "@/components/shared/public-navbar";
import PublicFooter from "@/components/shared/public-footer";

const categories = [
  "All Categories",
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

const serviceModes = ["All Modes", "Home Visit", "Shop Drop-off"];

const sampleServices = [
  {
    id: "preview-1",
    title: "Smartphone Screen Replacement",
    category: "Smartphone",
    description:
      "Professional screen replacement service for damaged or cracked smartphone displays.",
    price: 45,
    duration: "1–2 hours",
    mode: "Shop Drop-off",
    technician: "Alex Morgan",
    area: "Dhaka",
    icon: Smartphone,
    iconColor: "text-[#168C9D]",
    visual: "bg-[#E2F3F6]",
  },
  {
    id: "preview-2",
    title: "Laptop Hardware Repair",
    category: "Laptop & PC",
    description:
      "Diagnosis and repair for laptop hardware, performance and component issues.",
    price: 65,
    duration: "2–4 hours",
    mode: "Home Visit",
    technician: "Daniel Smith",
    area: "Dhaka",
    icon: Laptop,
    iconColor: "text-[#24596B]",
    visual: "bg-[#E8EEF5]",
  },
  {
    id: "preview-3",
    title: "Air Conditioner Servicing",
    category: "AC",
    description:
      "AC cleaning, inspection and maintenance to improve cooling performance.",
    price: 35,
    duration: "1–2 hours",
    mode: "Home Visit",
    technician: "James Wilson",
    area: "Dhaka",
    icon: Snowflake,
    iconColor: "text-[#168C9D]",
    visual: "bg-[#E2F3F6]",
  },
  {
    id: "preview-4",
    title: "Refrigerator Repair",
    category: "Refrigerator",
    description:
      "Troubleshooting and repair for refrigerator cooling and electrical problems.",
    price: 55,
    duration: "2–3 hours",
    mode: "Home Visit",
    technician: "Michael Brown",
    area: "Dhaka",
    icon: Refrigerator,
    iconColor: "text-[#24596B]",
    visual: "bg-[#E6F0F2]",
  },
  {
    id: "preview-5",
    title: "Smart TV Repair",
    category: "TV",
    description:
      "Expert diagnosis for display, connectivity and smart TV software issues.",
    price: 50,
    duration: "1–3 hours",
    mode: "Shop Drop-off",
    technician: "David Clark",
    area: "Dhaka",
    icon: Tv,
    iconColor: "text-[#344D60]",
    visual: "bg-[#EEF0F3]",
  },
  {
    id: "preview-6",
    title: "Washing Machine Repair",
    category: "Washing Machine",
    description:
      "Repair solutions for drainage, motor, drum and washing machine problems.",
    price: 60,
    duration: "2–3 hours",
    mode: "Home Visit",
    technician: "Robert Taylor",
    area: "Dhaka",
    icon: Waves,
    iconColor: "text-[#267B8C]",
    visual: "bg-[#E5EFF3]",
  },
  {
    id: "preview-7",
    title: "Home Electrical Repair",
    category: "Electrical",
    description:
      "Professional help with common home electrical faults and installations.",
    price: 30,
    duration: "1–2 hours",
    mode: "Home Visit",
    technician: "Chris Anderson",
    area: "Dhaka",
    icon: Zap,
    iconColor: "text-[#9A7437]",
    visual: "bg-[#F3F0E9]",
  },
  {
    id: "preview-8",
    title: "Laptop Software Troubleshooting",
    category: "Laptop & PC",
    description:
      "Operating system, software installation and common laptop troubleshooting.",
    price: 25,
    duration: "1–2 hours",
    mode: "Shop Drop-off",
    technician: "Daniel Smith",
    area: "Dhaka",
    icon: Laptop,
    iconColor: "text-[#24596B]",
    visual: "bg-[#E8EEF5]",
  },
];

function ServicesPageContent({ initialCategory }: { initialCategory: string }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [serviceMode, setServiceMode] = useState("All Modes");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filteredServices = useMemo(() => {
    let result = [...sampleServices];

    if (search.trim()) {
      const searchTerm = search.toLowerCase().trim();

      result = result.filter(
        (service) =>
          service.title.toLowerCase().includes(searchTerm) ||
          service.category.toLowerCase().includes(searchTerm) ||
          service.description.toLowerCase().includes(searchTerm),
      );
    }

    if (category !== "All Categories") {
      result = result.filter((service) => service.category === category);
    }

    if (serviceMode !== "All Modes") {
      result = result.filter((service) => service.mode === serviceMode);
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, serviceMode, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setServiceMode("All Modes");
    setSortBy("newest");
  };

  const hasActiveFilters =
    search !== "" ||
    category !== "All Categories" ||
    serviceMode !== "All Modes" ||
    sortBy !== "newest";

  return (
    <main className="min-h-screen bg-background">
      <PublicNavbar />

      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-xs font-semibold text-primary">
              <Wrench size={14} className="text-secondary" />
              FIXMATE / OUR SERVICES
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Find the right expert.
              <br />
              <span className="text-secondary">Fix it with confidence.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              Explore repair solutions for your smartphones, computers and home
              appliances. Find a service that fits your needs.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 text-xs font-semibold text-text-secondary sm:text-sm">
              <span className="rounded-full border border-border bg-background px-4 py-2">
                07 Service Categories
              </span>

              <span className="rounded-full border border-border bg-background px-4 py-2">
                Home & Shop Services
              </span>

              <span className="rounded-full border border-border bg-background px-4 py-2">
                Simple Booking
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8">
        {/* Section Heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Explore our expertise
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Available Services
            </h2>

            <p className="mt-3 text-sm text-text-secondary">
              Find the repair service you are looking for.
            </p>
          </div>

          <p className="text-sm font-medium text-text-secondary">
            Showing{" "}
            <span className="font-bold text-primary">
              {filteredServices.length}
            </span>{" "}
            services
          </p>
        </div>

        {/* Search and Filter Panel */}
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services, categories..."
                className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-primary outline-none transition placeholder:text-text-muted focus:border-secondary focus:ring-2 focus:ring-secondary/10"
              />
            </div>

            {/* Filter Toggle */}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold transition lg:hidden ${
                showFilters
                  ? "border-secondary bg-secondary/10 text-secondary"
                  : "border-border bg-background text-primary hover:border-secondary"
              }`}
            >
              <SlidersHorizontal size={17} />
              Filters
              <span
                className={`h-2 w-2 rounded-full ${
                  hasActiveFilters ? "bg-secondary" : "bg-transparent"
                }`}
              />
            </button>

            {/* Desktop Filters */}
            <div className="hidden gap-3 lg:flex">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-12 min-w-44 rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={serviceMode}
                onChange={(event) => setServiceMode(event.target.value)}
                className="h-12 min-w-40 rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                {serviceModes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-12 min-w-40 rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-3 lg:hidden">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={serviceMode}
                onChange={(event) => setServiceMode(event.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                {serviceModes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-primary outline-none focus:border-secondary"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          )}

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
              <span className="mr-1 text-xs font-semibold text-text-muted">
                ACTIVE FILTERS:
              </span>

              {category !== "All Categories" && (
                <span className="rounded-full bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary">
                  {category}
                </span>
              )}

              {serviceMode !== "All Modes" && (
                <span className="rounded-full bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary">
                  {serviceMode}
                </span>
              )}

              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-text-secondary transition hover:text-danger"
              >
                <X size={14} />
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Demo Data Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4">
          <Wrench size={18} className="mt-0.5 shrink-0 text-accent" />

          <p className="text-xs leading-6 text-text-secondary sm:text-sm">
            <span className="font-bold text-primary">Preview data:</span> These
            are sample services for the current UI preview. Live
            technician-approved services will be loaded from the database when
            the backend is connected.
          </p>
        </div>

        {/* Service Cards */}
        {filteredServices.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl hover:shadow-primary/10"
                >
                  {/* Card Visual */}
                  <div
                    className={`relative flex h-44 items-center justify-center overflow-hidden ${service.visual} dark:bg-[#203847]`}
                  >
                    <div
                      className="absolute inset-0 opacity-[0.12]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(23,43,58,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,0.3) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                      }}
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#172B3A] shadow-sm dark:bg-[#172B3A]/90 dark:text-[#E8F1F5]">
                      {service.category}
                    </span>

                    <div className="absolute h-32 w-32 rounded-full bg-white/60 blur-xl dark:bg-[#A5E1E5]/10" />

                    <Icon
                      size={82}
                      strokeWidth={1.35}
                      className={`relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 ${service.iconColor}`}
                    />

                    <span className="absolute bottom-4 right-5 text-[10px] font-bold tracking-[0.2em] text-[#172B3A]/50">
                      FIXMATE
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-bold leading-6 text-primary transition-colors group-hover:text-secondary">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 line-clamp-2 min-h-10 text-xs leading-5 text-text-secondary sm:text-sm">
                      {service.description}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-border pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs text-text-secondary">
                          <Clock3 size={15} className="text-secondary" />
                          {service.duration}
                        </span>

                        <span className="rounded-full bg-secondary/10 px-3 py-1 text-[11px] font-semibold text-secondary">
                          {service.mode}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <MapPin size={15} className="text-secondary" />
                        {service.area}
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                        <div>
                          <p className="text-[11px] text-text-muted">
                            Starting from
                          </p>

                          <p className="mt-1 text-xl font-bold text-primary">
                            ${service.price}
                          </p>
                        </div>

                        <Link
                          href={`/services/${service.id}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#172B3A] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#243E50] dark:bg-secondary dark:text-[#102B35] dark:hover:bg-[#55CBD5]"
                        >
                          Details
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
              <Search size={28} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-primary">
              No services found
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-text-secondary">
              We could not find any services matching your search. Try another
              keyword or change your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-[#172B3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#243E50] dark:bg-secondary dark:text-[#102B35]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-2xl bg-[#172B3A] p-7 sm:p-10 dark:bg-[#203847]">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                Need a helping hand?
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s get it working again.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                Explore our repair categories and find the right service for
                your device or home appliance.
              </p>
            </div>

            <Link
              href="/sign-up"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-3.5 text-sm font-bold text-[#102B35] transition hover:bg-[#55CBD5]"
            >
              Get Started
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}

function ServicesPageWithParams() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");

  const initialCategory =
    categories.find(
      (item) => item.toLowerCase() === urlCategory?.toLowerCase(),
    ) ?? "All Categories";

  return (
    <ServicesPageContent
      key={initialCategory}
      initialCategory={initialCategory}
    />
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background">
          <PublicNavbar />

          <div className="mx-auto max-w-7xl px-5 py-24 text-center">
            <p className="text-sm font-medium text-text-secondary">
              Loading services...
            </p>
          </div>

          <PublicFooter />
        </main>
      }
    >
      <ServicesPageWithParams />
    </Suspense>
  );
}
