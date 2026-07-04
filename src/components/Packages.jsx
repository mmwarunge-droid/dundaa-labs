import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Check, Crown, Gem, Rocket, Shield } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import CompareModal from "./CompareModal.jsx";

const packages = [
  {
    tier: "Bronze",
    nickname: "Digital Starter",
    fit: "For businesses that need a credible launchpad.",
    price: "$1,000 – $3,000",
    timeline: "2–4 weeks",
    icon: Shield,
    highlight: false,
    accent: "text-dundaa-coral bg-dundaa-coral/10 border-dundaa-coral/20",
    bullets: [
      "Responsive business website with 5–7 core pages",
      "CMS setup for manageable content updates",
      "Basic SEO, contact form, map and social links",
      "Performance-minded responsive implementation",
      "1 month basic support",
    ],
  },
  {
    tier: "Silver",
    nickname: "Growth Accelerator",
    fit: "For teams ready to improve demand and conversion.",
    price: "$3,000 – $7,500",
    timeline: "4–6 weeks",
    icon: Rocket,
    highlight: true,
    accent: "text-dundaa-teal bg-dundaa-teal/10 border-dundaa-teal/20",
    bullets: [
      "Custom brand-focused website with 8–15 pages",
      "Improved UX, performance optimization and content structure",
      "Analytics setup and basic reporting",
      "Monthly content update workflow with 2 revision cycles",
      "2 months support and basic security checks",
    ],
  },
  {
    tier: "Gold",
    nickname: "Digital Expansion",
    fit: "For businesses adding product, commerce, or platform logic.",
    price: "$8,000 – $20,000",
    timeline: "8–12 weeks",
    icon: Crown,
    highlight: false,
    accent: "text-dundaa-magenta bg-dundaa-magenta/10 border-dundaa-magenta/20",
    bullets: [
      "Everything in Silver plus complex feature development",
      "E-commerce, bookings, portals, dashboards, or gated areas",
      "Hybrid/PWA mobile app experience",
      "CRM, payment, SMS, email, or API integrations",
      "6 months maintenance and A/B testing support",
    ],
  },
  {
    tier: "Platinum",
    nickname: "Enterprise & AI Leader",
    fit: "For scalable platforms, AI systems, and deeper technical builds.",
    price: "$25,000 – $150,000+",
    timeline: "12–24+ weeks",
    icon: Gem,
    highlight: false,
    accent: "text-dundaa-navy bg-dundaa-navy/[0.08] border-dundaa-navy/[0.15]",
    bullets: [
      "Fully custom platform with complex business logic",
      "Native iOS and Android options",
      "AI integration: assistants, personalization, predictive analytics",
      "Enterprise dashboards, backups, infrastructure and data views",
      "12 months support, SLA and dedicated project lead",
    ],
  },
];

export default function Packages() {
  const [openCompare, setOpenCompare] = useState(false);

  return (
    <Section
      id="packages"
      eyebrow="Packages"
      title="A clearer offer architecture for every build stage."
      subtitle="Choose the engagement level that matches your ambition. We can start lean, validate the essentials, then extend into platforms, AI workflows, payments, and growth systems."
      className="bg-white/[0.50]"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-7 text-dundaa-muted">
          Pricing is scoped by complexity, integrations, content depth, and launch support. The comparison view helps you scan what changes between tiers.
        </p>
        <button type="button" onClick={() => setOpenCompare(true)} className="btn-secondary shrink-0">
          Compare packages
        </button>
      </div>

      <CompareModal open={openCompare} onClose={() => setOpenCompare(false)} />

      <div className="grid gap-5 lg:grid-cols-4">
        {packages.map((item, index) => {
          const Icon = item.icon;
          return (
            <Motion.div
              key={item.tier}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <GlowCard
                className={
                  "group flex h-full flex-col p-6 " +
                  (item.highlight ? "border-dundaa-teal/30 bg-gradient-to-b from-white to-dundaa-teal/[0.08] shadow-brandStrong" : "")
                }
              >
                {item.highlight && (
                  <div className="mb-5 inline-flex w-fit rounded-full bg-dundaa-navy px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </div>
                )}
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}>
                  <Icon size={22} />
                </div>
                <div className="mt-5">
                  <h3 className="text-2xl font-semibold tracking-[-0.04em] text-dundaa-navy">{item.tier}</h3>
                  <div className="mt-1 text-sm font-semibold text-dundaa-coral">{item.nickname}</div>
                  <p className="mt-3 min-h-14 text-sm leading-6 text-dundaa-muted">{item.fit}</p>
                </div>

                <div className="mt-6 rounded-3xl border border-dundaa-border bg-white/70 p-4">
                  <div className="text-xl font-semibold tracking-[-0.03em] text-dundaa-navy">{item.price}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-dundaa-muted">{item.timeline}</div>
                </div>

                <ul className="mt-6 flex-1 space-y-3 text-sm leading-6 text-dundaa-muted">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <Check size={17} className="mt-1 shrink-0 text-dundaa-teal" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid gap-3">
                  <a href="#contact" className={item.highlight ? "btn-primary w-full" : "btn-secondary w-full"}>
                    Request this package
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold text-dundaa-navy/75 transition hover:text-dundaa-coral"
                  >
                    Talk to us first
                  </a>
                </div>
              </GlowCard>
            </Motion.div>
          );
        })}
      </div>

      <div className="mt-10 rounded-[1.5rem] border border-dundaa-border bg-dundaa-navy p-6 text-white shadow-brandStrong">
        <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr] md:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">Package logic</div>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Scale when the business case is clear.</h3>
          </div>
          <p className="leading-7 text-white/72">
            Websites can start at Bronze or Silver. Commerce, bookings, portals and apps typically begin at Gold.
            AI, enterprise dashboards, advanced data flows and SLA support sit in Platinum.
          </p>
        </div>
      </div>
    </Section>
  );
}
