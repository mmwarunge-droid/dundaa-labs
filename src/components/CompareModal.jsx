import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const rows = [
  ["Responsive Website", "✅", "✅", "✅", "✅"],
  ["Basic SEO", "✅", "✅", "✅", "✅"],
  ["Analytics & Reporting", "❌", "Basic", "Advanced", "Enterprise BI"],
  ["App Development", "❌", "❌", "Hybrid/PWA", "Native iOS & Android"],
  ["AI Integration", "❌", "❌", "❌", "✅"],
  ["Ongoing Support", "1 mo", "2 mo", "6 mo", "12 mo + SLA"],
  ["eCommerce / Custom Logic", "Optional", "Optional", "Yes", "Yes + scalable"],
];

export default function CompareModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-dundaa-ink shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <div className="text-sm text-white/60">Package comparison</div>
                  <div className="text-lg font-semibold">
                    Bronze → <span className="text-dundaa-gold">Platinum</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 transition"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 overflow-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-dundaa-ink">
                    <tr className="text-left text-white/70">
                      <th className="py-3 pr-3">Feature</th>
                      <th className="py-3 pr-3">Bronze</th>
                      <th className="py-3 pr-3">Silver</th>
                      <th className="py-3 pr-3">Gold</th>
                      <th className="py-3">Platinum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r[0]} className="border-t border-white/10">
                        <td className="py-3 pr-3 text-white/80">{r[0]}</td>
                        <td className="py-3 pr-3 text-white/70">{r[1]}</td>
                        <td className="py-3 pr-3 text-white/70">{r[2]}</td>
                        <td className="py-3 pr-3 text-white/70">{r[3]}</td>
                        <td className="py-3 text-white/70">{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-xl bg-dundaa-gold px-5 py-3 font-medium text-dundaa-black hover:shadow-glowStrong transition"
                  >
                    Request a quote
                  </a>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white hover:bg-white/10 transition"
                  >
                    Back to packages
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}