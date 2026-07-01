import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About us", to: "/About" },
      { label: "Management", to: "/About#management-profile" },
      { label: "Careers", to: "/About" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Products & Services", to: "/Services" },
      { label: "Fuel Stations", to: "/FuelingStations" },
      { label: "Bulk Fuel Supply", to: "/BulkFuelSupply" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", to: "/Contact" },
      { label: "Search", to: "/SearchResults?q=" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute -right-24 top-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-16 h-72 w-72 rounded-full bg-secondary/15 blur-3xl" />

      <div className="site-container relative py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_32px_120px_-70px_rgba(255,255,255,0.25)] backdrop-blur-md">
            <span className="inline-flex rounded-full border border-secondary/20 bg-secondary/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-secondary shadow-sm">
              Wells Petroleum
            </span>
            <h2 className="mt-6 text-3xl font-semibold leading-tight text-white">Fuel. Energy. Logistics.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
              Built for Ghana’s energy economy, Wells Petroleum delivers trusted fuel supply, transport, and downstream services with an industrial edge and modern execution.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/Contact"
                className="rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition hover:bg-secondary/90"
              >
                Get in touch
              </Link>
              <Link
                to="/Services"
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-secondary hover:text-secondary"
              >
                View services
              </Link>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-200 transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[32px] border border-white/10 bg-slate-900/70 px-6 py-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.7)] backdrop-blur-md sm:flex sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm text-slate-300">
            <p className="font-semibold text-white">Wells Petroleum & Engineering Limited</p>
            <p>© {year} All rights reserved.</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-0">
            <a
              href="mailto:info@wellspetroleumandengineering.com"
              className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-secondary/15"
            >
              info@wellspetroleumandengineering.com
            </a>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-secondary/20"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-secondary/20"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-secondary/20"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-100 transition hover:bg-secondary/20"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
