import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import { BarChart3, Megaphone, Smartphone, Globe } from "lucide-react";

const items = [
  { icon: Globe, title: "Websites that convert", text: "Clear messaging, speed, SEO basics, and modern UX for better leads." },
  { icon: Megaphone, title: "Social platforms that engage", text: "Landing pages, integrated links, and share-ready content pathways." },
  { icon: Smartphone, title: "Apps that retain users", text: "PWA / hybrid apps that keep customers close and returning." },
  { icon: BarChart3, title: "Analytics that guide decisions", text: "From basic tracking to advanced dashboards and BI (package dependent)." },
];

export default function Impact() {
  return (
    <Section
      id="impact"
      eyebrow="Why this matters"
      title="Your digital presence should do real work — not just look nice"
      subtitle="We combine design, performance, and measurable outcomes so your audience doesn’t just visit — they engage & return."
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {items.map((it, idx) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
            >
              <GlowCard className="h-full">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl border border-dundaa-gold/30 bg-dundaa-gold/10 p-2 text-dundaa-gold">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{it.title}</h3>
                    <p className="mt-1 text-white/70">{it.text}</p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}