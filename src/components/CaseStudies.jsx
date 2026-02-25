import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const studies = [
  {
    title: "Lead-gen website overhaul",
    industry: "Professional Services",
    result: "More qualified enquiries + cleaner brand presence",
    bullets: ["UX refresh", "Speed improvements", "Conversion sections"],
  },
  {
    title: "Booking & payments flow",
    industry: "Hospitality / Events",
    result: "Reduced back-and-forth + faster confirmations",
    bullets: ["Booking forms", "Payment integration", "Automated confirmations"],
  },
  {
    title: "Content + SEO foundation",
    industry: "SME Retail",
    result: "Better discovery + consistent social traffic routing",
    bullets: ["SEO setup", "Landing pages", "Analytics tracking"],
  },
];

export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      eyebrow="Proof"
      title="Small wins compound into big growth"
      subtitle="A few examples of how a strong digital platform improves reach, engagement, and revenue."
    >
      <div className="grid md:grid-cols-3 gap-5">
        {studies.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
          >
            <GlowCard className="h-full">
              <div className="text-xs text-white/60">{s.industry}</div>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-white/70">{s.result}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-dundaa-gold shadow-glow" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}