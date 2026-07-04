import { motion as Motion } from "framer-motion";
import { Bot, Compass, CreditCard, Layers3 } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const values = [
  {
    icon: Compass,
    title: "Product Strategy",
    text: "We clarify the business goal, user journey, offer structure, and launch path before a line of code is written.",
  },
  {
    icon: Layers3,
    title: "UX & Frontend Experiences",
    text: "Sharp, responsive interfaces for websites, landing pages, portals, dashboards, and product-led journeys.",
  },
  {
    icon: Bot,
    title: "Platforms & Automations",
    text: "Custom systems, AI-powered workflows, API integrations, and operating tools that remove manual drag.",
  },
  {
    icon: CreditCard,
    title: "Payments & Growth",
    text: "Booking, checkout, monetization, analytics, and campaign-ready infrastructure that helps revenue move faster.",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Dundaa Labs"
      title="Building the digital infrastructure behind modern business growth."
      subtitle="Dundaa Labs Limited is a strategy, design, and technology partner for businesses that need more than a static online presence. We build digital systems that launch, automate, monetize, and scale."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <GlowCard dark className="h-full p-7 sm:p-8" hover={false}>
            <div className="relative z-10">
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                Strategy-led execution
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                We do the thinking and the build.
              </h3>
              <p className="mt-4 leading-8 text-white/[0.72]">
                Our work connects brand clarity, interface design, engineering, automation, payments, and ongoing iteration.
                The result is a digital presence that behaves like an asset: easier to sell through, easier to operate, and easier to improve.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["Launch", "Websites & landing pages"],
                  ["Operate", "Portals & workflows"],
                  ["Automate", "AI tools & integrations"],
                  ["Monetize", "Payments & growth systems"],
                ].map(([label, text]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                    <div className="text-lg font-semibold text-white">{label}</div>
                    <div className="mt-1 text-sm leading-6 text-white/[0.62]">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </Motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <Motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <GlowCard className="group h-full p-6">
                  <div className="icon-chip">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-dundaa-navy">{item.title}</h3>
                  <p className="mt-3 leading-7 text-dundaa-muted">{item.text}</p>
                </GlowCard>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
