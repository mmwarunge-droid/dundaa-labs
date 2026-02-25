// src/components/Packages.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import CompareModal from "./CompareModal.jsx";
import { Check, Crown, Gem, Shield, Rocket } from "lucide-react";

const packages = [
  {
    tier: "Bronze",
    tone: "pkg-bronze",
    nickname: "Digital Starter",
    price: "$1,000 – $3,000",
    timeline: "2–4 weeks",
    icon: Shield,
    highlight: false,
    bullets: [
      "Basic responsive business website (5–7 pages)",
      "CMS setup (e.g., WordPress)",
      "Basic SEO + contact form + map integration",
      "Social media integration",
      "1 month basic support (email only)",
    ],
  },
  {
    tier: "Silver",
    tone: "pkg-silver",
    nickname: "Growth Accelerator",
    price: "$3,000 – $7,500",
    timeline: "4–6 weeks",
    icon: Rocket,
    highlight: true,
    bullets: [
      "Custom brand-focused site (8–15 pages)",
      "Performance optimization + UI/UX improvements",
      "Basic analytics reporting (Google Analytics)",
      "Monthly content updates (2 revisions)",
      "2 months support + basic security",
    ],
  },
  {
    tier: "Gold",
    tone: "pkg-gold",
    nickname: "Digital Expansion",
    price: "$8,000 – $20,000",
    timeline: "8–12 weeks",
    icon: Crown,
    highlight: false,
    bullets: [
      "Everything in Silver + complex features",
      "eCommerce / bookings / portals",
      "Hybrid/PWA mobile app",
      "API integrations (CRM, payments, SMS)",
      "6 months maintenance + A/B testing",
    ],
  },
  {
    tier: "Platinum",
    tone: "pkg-platinum",
    nickname: "Enterprise & AI Leader",
    price: "$25,000 – $150,000+",
    timeline: "12–24+ weeks",
    icon: Gem,
    highlight: false,
    bullets: [
      "Fully custom platform (multi-tenant, complex logic)",
      "Native iOS & Android apps",
      "AI integration (chatbots, personalization, predictive analytics)",
      "Enterprise BI dashboards + cloud backups",
      "12 months support + SLA + dedicated manager",
    ],
  },
];

export default function Packages() {
  const [openCompare, setOpenCompare] = useState(false);

  return (
    <Section
      id="packages"
      eyebrow="Packages"
      title="Choose your build level — Bronze to Platinum"
      subtitle="We’ll match the right package to your goals, timeline, and budget. Start lean, then scale."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setOpenCompare(true)}
          className="rounded-xl border border-dundaa-gold/40 bg-dundaa-gold/10 px-4 py-2 text-sm font-medium text-dundaa-gold hover:bg-dundaa-gold/15 transition"
        >
          Compare packages
        </button>
      </div>

      <CompareModal open={openCompare} onClose={() => setOpenCompare(false)} />

      <div className="grid md:grid-cols-2 gap-5">
        {packages.map((p, idx) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.tier}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
            >
              <GlowCard
                className={
                  `pkg-card ${p.tone} h-full ` +
                  (p.highlight
                    ? "border-dundaa-gold/40 bg-dundaa-gold/10 shadow-glowStrong"
                    : "")
                }
              >
                {/* shine */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(120deg, transparent 35%, rgba(212,175,55,0.10) 45%, transparent 60%)",
                  }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="rounded-xl border border-dundaa-gold/30 bg-dundaa-gold/10 p-2 text-dundaa-gold">
                          <Icon size={20} />
                        </div>
                        <div className="text-lg font-semibold">
                          {p.tier}{" "}
                          <span className="text-dundaa-gold">— {p.nickname}</span>
                        </div>
                      </div>

                      {p.highlight && (
                        <div className="pkg-badge mt-2 inline-flex rounded-full bg-dundaa-gold text-dundaa-black px-3 py-1 text-xs font-semibold">
                          Recommended
                        </div>
                      )}
                    </div>

                    <div className="text-right">
                      <div className="text-white font-semibold">{p.price}</div>
                      <div className="text-xs text-white/60">{p.timeline}</div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-white/75">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <Check size={16} className="mt-0.5 text-dundaa-gold" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-xl bg-dundaa-gold px-5 py-3 font-medium text-dundaa-black hover:shadow-glowStrong transition"
                    >
                      Request this package
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white hover:bg-white/10 transition"
                    >
                      Talk to us first
                    </a>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm text-white/70">
          Snapshot: <span className="text-white font-medium">Apps</span> start at Gold (PWA/Hybrid),
          <span className="text-white font-medium"> AI</span> is in Platinum, and
          <span className="text-white font-medium"> ongoing support</span> grows from 1 month → 12 months + SLA.
        </div>
      </div>
    </Section>
  );
}