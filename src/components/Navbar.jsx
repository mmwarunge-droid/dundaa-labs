import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 dl-glass border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
        <a href="#top" className="group inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-dundaa-gold shadow-glow" />
          <span className="font-semibold tracking-tight">
            Dundaa <span className="text-dundaa-gold">Labs</span>
          </span>
        </a>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-white/75">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="relative group py-1">
              {l.label}
              <motion.span
                className="absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0 bg-dundaa-gold"
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
              />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-xl border border-dundaa-gold/40 bg-dundaa-gold/10 px-4 py-2 text-sm font-medium text-dundaa-gold hover:bg-dundaa-gold/15 transition"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}