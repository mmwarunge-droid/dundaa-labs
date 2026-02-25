import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Dundaa Labs"
      title="Built for Scale"
      subtitle="Our mission is to help business owners scale their digital presence through websites, mobile apps, and blogsites that improve reach, engagement, and revenue."
    >
      <div className="grid md:grid-cols-3 gap-5">
        {[
          {
            title: "We build platforms",
            text: "Websites, mobile applications, and content platforms that are modern, responsive, and conversion-focused.",
          },
          {
            title: "We run the platform",
            text: "Maintenance, updates, and reliability so your business never goes dark.",
          },
          {
            title: "You focus on growth",
            text: "Spend your time selling, serving, and building relationships — not troubleshooting tech.",
          },
        ].map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
          >
            <GlowCard>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-white/70 leading-relaxed">{c.text}</p>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}