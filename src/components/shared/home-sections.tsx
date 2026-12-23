import Link from "next/link";
import {
  ArrowRight,
  Search,
  CalendarCheck,
  Wrench,
  CreditCard,
  Smartphone,
  Laptop,
  Snowflake,
  Refrigerator,
  Tv,
  WashingMachine,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

// Social media icons using SVG
function SocialIcon({ name }: { name: "Facebook" | "LinkedIn" | "GitHub" }) {
  if (name === "Facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.8-.1-1.7-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v1.9H7V13h2.7v8h3.8Z" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.5h3.8V21H3.3V9.5Zm6.1 0H13v1.6h.1c.5-.9 1.7-2 3.5-2 3.7 0 4.4 2.4 4.4 5.5V21h-3.8v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.4V9.5Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.7 1.3 3.3 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

const steps = [
  {
    number: "01",
    title: "Find a Service",
    description:
      "Browse repair services and choose the one that matches your device problem.",
    icon: Search,
  },
  {
    number: "02",
    title: "Send a Request",
    description:
      "Select your preferred date, share your problem and submit a repair request.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Get It Repaired",
    description:
      "A technician accepts your request and works on getting your device fixed.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Pay After Completion",
    description:
      "Review the completed repair and securely pay the final service amount.",
    icon: CreditCard,
  },
];

const sampleServices = [
  {
    title: "Smartphone Screen Repair",
    category: "Smartphone",
    description: "Screen replacement and display troubleshooting.",
    icon: Smartphone,
    color: "bg-[#E6F2F5] text-[#172B3A] dark:bg-[#203847] dark:text-[#A5E1E5]",
  },
  {
    title: "Laptop Diagnostics",
    category: "Laptop & PC",
    description: "Hardware inspection and software troubleshooting.",
    icon: Laptop,
    color: "bg-[#E8EEF5] text-[#244D68] dark:bg-[#253747] dark:text-[#A5E1E5]",
  },
  {
    title: "AC Maintenance",
    category: "AC",
    description: "Cooling performance checks and maintenance.",
    icon: Snowflake,
    color: "bg-[#E2F3F6] text-[#168C9D] dark:bg-[#193B45] dark:text-[#A5E1E5]",
  },
  {
    title: "Refrigerator Repair",
    category: "Refrigerator",
    description: "Cooling system inspection and appliance repair.",
    icon: Refrigerator,
    color: "bg-[#E6F0F2] text-[#24596B] dark:bg-[#203B45] dark:text-[#A5E1E5]",
  },
  {
    title: "TV Troubleshooting",
    category: "TV",
    description: "Display, sound and connectivity troubleshooting.",
    icon: Tv,
    color: "bg-[#EEF0F3] text-[#344D60] dark:bg-[#303B47] dark:text-[#A5E1E5]",
  },
  {
    title: "Washing Machine Repair",
    category: "Washing Machine",
    description: "Motor, drum and drainage problem inspection.",
    icon: WashingMachine,
    color: "bg-[#E5EFF3] text-[#267B8C] dark:bg-[#1D3C45] dark:text-[#A5E1E5]",
  },
];

// How It Works Section
export function HowItWorks() {
  return (
    <section className="bg-surface px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">
            Simple Process
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Repair service in
            <span className="text-secondary"> four easy steps.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-text-secondary sm:text-base">
            Getting your device repaired should not be complicated. FixMate
            makes the entire process simple and convenient.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-secondary">
                    {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="mt-7 text-lg font-bold text-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Latest Services Section
export function LatestServices() {
  return (
    <section className="bg-background px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              Repair Solutions
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Explore our
              <span className="text-secondary"> services.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-text-secondary">
              Find repair solutions for your everyday devices and essential home
              appliances.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4 hover:text-secondary"
          >
            View all services
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sampleServices.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-xl hover:shadow-primary/5"
              >
                <div
                  className={`relative flex h-40 items-center justify-center overflow-hidden ${service.color}`}
                >
                  <div className="absolute h-28 w-28 rounded-full bg-white/40 blur-2xl dark:bg-white/5" />

                  <Icon
                    size={72}
                    strokeWidth={1.4}
                    className="relative transition-transform duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-current/10 bg-white/70 px-3 py-1 text-[11px] font-semibold text-[#172B3A] dark:bg-[#172B3A]/80 dark:text-[#E8F1F5]">
                    {service.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {service.description}
                  </p>

                  <Link
                    href={`/services?category=${encodeURIComponent(service.category)}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-all hover:gap-3"
                  >
                    Explore service
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-text-muted">
          Service previews — live listings will be connected to the database.
        </p>
      </div>
    </section>
  );
}

// Footer Section
export function HomeFooter() {
  const footerCategories = [
    "Smartphone",
    "Laptop & PC",
    "AC",
    "Refrigerator",
    "TV",
    "Washing Machine",
    "Electrical",
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/tanvirahsan5462",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/md-tanvir-ahsan/",
    },
    {
      name: "GitHub",
      href: "https://github.com/tanvir134338",
    },
  ] as const;

  return (
    <footer className="bg-[#172B3A] text-[#E8F1F5]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand and Social Links */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-[#102B35]">
                <Wrench size={22} />
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Fix<span className="text-secondary">Mate</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#B0C1CA]">
              Making device and home appliance repair simple, reliable and
              convenient.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#B0C1CA]">
              <ShieldCheck size={16} className="text-secondary" />
              Trusted repair service platform
            </div>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:bg-secondary hover:text-[#172B3A]"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-sm text-[#B0C1CA]">
              <li>
                <Link href="/" className="transition hover:text-secondary">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="transition hover:text-secondary"
                >
                  All Services
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-secondary">
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-in"
                  className="transition hover:text-secondary"
                >
                  Sign In
                </Link>
              </li>

              <li>
                <Link
                  href="/sign-up"
                  className="transition hover:text-secondary"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-sm font-bold">Popular Categories</h3>

            <ul className="mt-5 space-y-3 text-sm text-[#B0C1CA]">
              {footerCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/services?category=${encodeURIComponent(category)}`}
                    className="transition hover:text-secondary"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-bold">Get in Touch</h3>

            <p className="mt-5 text-sm leading-7 text-[#B0C1CA]">
              Have a question about a repair or need help using FixMate?
            </p>

            <div className="mt-5 space-y-4">
              <a
                href="mailto:tanvir13438@gmail.com"
                className="flex items-center gap-3 text-sm text-[#B0C1CA] transition hover:text-secondary"
              >
                <Mail size={18} className="shrink-0 text-secondary" />
                <span className="break-all">tanvir13438@gmail.com</span>
              </a>

              <a
                href="tel:+8801935655955"
                className="flex items-center gap-3 text-sm text-[#B0C1CA] transition hover:text-secondary"
              >
                <Phone size={18} className="shrink-0 text-secondary" />
                <span>01935655955</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#B0C1CA]">
                <MapPin size={18} className="shrink-0 text-secondary" />
                <span>Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#91A0A8] sm:flex-row sm:items-center">
          <p>© 2026 FixMate. All rights reserved.</p>

          <p>Repair made simple. Service made reliable.</p>
        </div>
      </div>
    </footer>
  );
}
