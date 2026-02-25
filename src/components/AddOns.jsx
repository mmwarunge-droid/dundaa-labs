import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const addons = [
  "SEO content strategy & execution",
  "Social media management",
  "Brand design & identity",
  "Custom API development",
  "On-site training workshops",
  "Retainer consulting (quarterly growth planning)",
];

export default function AddOns() {
  return (
    <Section
      id="addons"
      eyebrow="Add-ons"
      title="Boost growth with targeted add-ons"
      subtitle="Optional enhancements that increase reach, consistency, and conversion over time."
    >
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {addons.map((a, i) => (
          <motion.div
            key={a}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <GlowCard>
              <div className="text-white font-medium">{a}</div>
              <div className="mt-2 text-sm text-white/65">
                Add this to any package for extra performance.
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}