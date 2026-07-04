import { motion as Motion } from "framer-motion";
import { BarChart3, Bot, CalendarCheck2, Globe2, PanelsTopLeft, ShoppingCart } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const services = [
  {
    icon: Globe2,
    title: "Web Design & Development",
    text: "Conversion-focused websites, landing pages, content hubs, and performance-first digital storefronts.",
    bestFor: "Best for: visibility + leads",
  },
  {
    icon: PanelsTopLeft,
    title: "Custom Platforms & Portals",
    text: "Client portals, dashboards, internal tools, member areas, data flows, and scalable product experiences.",
    bestFor: "Best for: operations + scale",
  },
  {
    icon: Bot,
    title: "AI Workflows & Automations",
    text: "AI assistants, lead routing, content systems, repetitive task automation, and decision-support workflows.",
    bestFor: "Best for: speed + leverage",
  },
  {
    icon: ShoppingCart,
    title: "Payment & Monetization Systems",
    text: "Checkout, booking, subscriptions, ticketing, paid content, and payment-enabled user journeys.",
    bestFor: "Best for: revenue capture",
  },
  {
    icon: CalendarCheck2,
    title: "E-commerce, Booking & Ticketing",
    text: "Practical commerce experiences for businesses that need smoother discovery, order, booking, and confirmation flows.",
    bestFor: "Best for: transaction-heavy services",
  },
  {
    icon: BarChart3,
    title: "Product Strategy & Analytics",
    text: "Positioning, UX architecture, launch planning, analytics setup, and growth loops to make the build measurable.",
    bestFor: "Best for: smarter decisions",
  },
];

export default function Impact() {
  return (
    <Section
      id="services"
      eyebrow="What we do"
      title="Capabilities for businesses that need digital systems, not digital decoration."
      subtitle="Every engagement is shaped around the same goal: build useful infrastructure that helps your business attract demand, convert customers, and operate with less friction."
      className="section-mesh"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((item, index) => {
          const Icon = item.icon;
          return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <GlowCard className="group h-full p-6">
                <div className="flex items-start gap-4">
                  <div className="icon-chip shrink-0 group-hover:text-dundaa-teal">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-dundaa-navy">{item.title}</h3>
                    <p className="mt-3 leading-7 text-dundaa-muted">{item.text}</p>
                    <div className="mt-5 inline-flex rounded-full bg-dundaa-teal/10 px-3 py-1 text-xs font-semibold text-dundaa-navy">
                      {item.bestFor}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </Motion.div>
          );
        })}
      </div>
    </Section>
  );
}
