import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "../constants/company.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={
          "mx-auto max-w-7xl rounded-3xl border px-4 py-3 transition duration-300 sm:px-5 " +
          (scrolled
            ? "border-dundaa-border bg-white/[0.86] shadow-brand backdrop-blur-xl"
            : "border-white/60 bg-white/[0.68] backdrop-blur-md")
        }
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="group inline-flex items-center gap-3" aria-label="Dundaa Labs home">
            <img src="/dundaa-labs-logo.png" alt="Dundaa Labs" className="h-9 w-auto object-contain sm:h-10" />
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-3.5 py-2 text-sm font-semibold text-dundaa-navy/[0.76] transition hover:text-dundaa-navy"
              >
                {link.label}
                <span className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-dundaa-coral via-dundaa-magenta to-dundaa-teal transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a href="#contact" className="btn-primary py-2.5">
              Book a Strategy Call
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-dundaa-border bg-white text-dundaa-navy shadow-sm md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <Motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 space-y-2 rounded-3xl border border-dundaa-border bg-white p-3 shadow-brand">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-semibold text-dundaa-navy/[0.80] transition hover:bg-dundaa-bg hover:text-dundaa-navy"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
                  Start a Project
                </a>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
