import { AnimatePresence, motion as Motion } from "framer-motion";
import { X } from "lucide-react";

const rows = [
  ["Responsive website", "Included", "Included", "Included", "Included"],
  ["Brand-led UX and interface system", "Foundational", "Custom", "Advanced", "Enterprise"],
  ["SEO and analytics", "Basic", "Improved", "Advanced", "Enterprise BI"],
  ["Commerce, booking, or portals", "Optional", "Optional", "Included", "Scalable"],
  ["App experience", "—", "—", "Hybrid/PWA", "Native iOS + Android"],
  ["AI workflows", "—", "—", "Optional", "Included"],
  ["Ongoing support", "1 month", "2 months", "6 months", "12 months + SLA"],
];

export default function CompareModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <Motion.div
            className="fixed inset-0 z-[60] bg-dundaa-navy/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <Motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="w-full max-w-5xl overflow-hidden rounded-[1.7rem] border border-white/10 bg-white shadow-brandStrong">
              <div className="flex items-start justify-between gap-4 border-b border-dundaa-border bg-dundaa-bg px-5 py-4 sm:px-6">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.16em] text-dundaa-muted">Package comparison</div>
                  <div className="mt-1 text-xl font-semibold tracking-[-0.03em] text-dundaa-navy">
                    Bronze to <span className="brand-gradient-text">Platinum</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-dundaa-border bg-white text-dundaa-navy transition hover:border-dundaa-coral/30 hover:text-dundaa-coral"
                  aria-label="Close package comparison"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-[70vh] overflow-auto p-5 sm:p-6">
                <table className="w-full min-w-[760px] text-sm">
                  <thead className="sticky top-0 bg-white">
                    <tr className="text-left text-dundaa-navy">
                      <th className="py-3 pr-3 font-semibold">Feature</th>
                      <th className="py-3 pr-3 font-semibold">Bronze</th>
                      <th className="py-3 pr-3 font-semibold">Silver</th>
                      <th className="py-3 pr-3 font-semibold">Gold</th>
                      <th className="py-3 font-semibold">Platinum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row[0]} className="border-t border-dundaa-border">
                        <td className="py-3 pr-3 font-semibold text-dundaa-navy">{row[0]}</td>
                        <td className="py-3 pr-3 text-dundaa-muted">{row[1]}</td>
                        <td className="py-3 pr-3 text-dundaa-muted">{row[2]}</td>
                        <td className="py-3 pr-3 text-dundaa-muted">{row[3]}</td>
                        <td className="py-3 text-dundaa-muted">{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href="#contact" onClick={onClose} className="btn-primary">
                    Request a quote
                  </a>
                  <button onClick={onClose} className="btn-secondary">
                    Back to packages
                  </button>
                </div>
              </div>
            </div>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
