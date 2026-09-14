import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { company, navLinks } from "../constants/company.js";

const services = [
  "Websites & apps",
  "Business systems",
  "Workflow automation",
  "System integrations",
  "Practical AI features",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden bg-dundaa-navy2 text-white">
      <div className="pointer-events-none absolute inset-0 bg-brandMesh opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08] [background-size:32px_32px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center rounded-2xl bg-white px-3 py-2 shadow-brand"
              aria-label="Dundaa Labs home"
            >
              <img
                src="/dundaa-labs-logo.png"
                alt="Dundaa Labs"
                width="142"
                height="54"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="mt-6 max-w-md leading-8 text-white/70">
              We design, build and continuously improve the digital systems
              businesses need to operate, serve customers and grow.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={company.emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-dundaa-coral/40 hover:text-white"
              >
                <Mail size={16} /> {company.email}
              </a>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-dundaa-teal/40 hover:text-white"
              >
                <Phone size={16} /> {company.phone}
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.50]">
              Navigate
            </h3>
            <div className="mt-5 grid gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition hover:text-dundaa-teal"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.50]">
              Services
            </h3>
            <div className="mt-5 grid gap-3">
              {services.map((item) => (
                <a
                  key={item}
                  href="#services"
                  className="text-sm font-medium text-white/70 transition hover:text-dundaa-teal"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.50]">
              Company
            </h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-white/70">
              <p className="font-semibold text-white">{company.name}</p>
              <p>{company.address}</p>
              <p>Postal Address: {company.postalAddress}</p>
              <p>{company.website}</p>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-2 rounded-2xl border border-white/10 bg-white px-4 text-sm font-semibold text-dundaa-navy transition hover:-translate-y-0.5"
              >
                Start a Project <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/[0.55] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {year} {company.name}. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href="#top" className="transition hover:text-white">
              Back to top
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
