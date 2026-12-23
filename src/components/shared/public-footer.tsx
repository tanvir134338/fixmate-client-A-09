import Link from "next/link";
import {
  Wrench,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Smartphone,
  Laptop,
  Snowflake,
  Refrigerator,
  Tv,
  Waves,
  Zap,
} from "lucide-react";

const popularCategories = [
  { name: "Smartphone", icon: Smartphone },
  { name: "Laptop & PC", icon: Laptop },
  { name: "AC", icon: Snowflake },
  { name: "Refrigerator", icon: Refrigerator },
  { name: "TV", icon: Tv },
  { name: "Washing Machine", icon: Waves },
  { name: "Electrical", icon: Zap },
];

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/tanvirahsan5462",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/md-tanvir-ahsan/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1A3.6 3.6 0 0 1 15.7 8c3.5 0 4.1 2.3 4.1 5.2v7.3h-3.4V14c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.6H9V9Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com/tanvir134338",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3.1 0 0 .9-.3 3.1 1.1a10.6 10.6 0 0 1 5.7 0c2.2-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
];

export default function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B3A] text-white dark:bg-secondary dark:text-[#102B35]">
                <Wrench size={22} />
              </span>

              <span className="text-2xl font-bold tracking-tight text-primary">
                Fix<span className="text-secondary">Mate</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-text-secondary">
              Reliable repair solutions for your devices and home appliances.
              Find skilled technicians and get your everyday essentials working
              again.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-text-secondary transition hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-primary">Quick Links</h3>

            <ul className="mt-5 space-y-4">
              {[
                { name: "Home", href: "/" },
                { name: "Browse Services", href: "/services" },
                { name: "About FixMate", href: "/about" },
                { name: "Sign In", href: "/sign-in" },
                { name: "Create Account", href: "/sign-up" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-text-secondary transition hover:text-secondary"
                  >
                    {link.name}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-primary">
              Popular Categories
            </h3>

            <ul className="mt-5 space-y-4">
              {popularCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <li key={category.name}>
                    <Link
                      href={`/services?category=${encodeURIComponent(category.name)}`}
                      className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-secondary"
                    >
                      <Icon size={15} />
                      {category.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-primary">Get in Touch</h3>

            <ul className="mt-5 space-y-5">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Mail size={17} />
                </span>

                <div>
                  <p className="text-xs text-text-muted">Email us</p>
                  <a
                    href="mailto:tanvir13438@gmail.com"
                    className="mt-1 block break-all text-sm font-medium text-primary transition hover:text-secondary"
                  >
                    tanvir13438@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Phone size={17} />
                </span>

                <div>
                  <p className="text-xs text-text-muted">Call us</p>
                  <a
                    href="tel:+8801935655955"
                    className="mt-1 block text-sm font-medium text-primary transition hover:text-secondary"
                  >
                    01935655955
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <MapPin size={17} />
                </span>

                <div>
                  <p className="text-xs text-text-muted">Location</p>
                  <p className="mt-1 text-sm font-medium text-primary">
                    Bangladesh
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-muted">
            © 2026 FixMate. All rights reserved.
          </p>

          <p className="text-xs font-medium text-text-secondary">
            Repair made simple. Service made reliable.
          </p>
        </div>
      </div>
    </footer>
  );
}
