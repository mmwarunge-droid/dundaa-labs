import { motion as Motion } from "framer-motion";
import { ArrowUpRight, Bot, CreditCard, LineChart, MousePointerClick } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const work = [
  {
    title: "Conversion website engine",
    category: "Lead generation / professional services",
    challenge: "Turn a passive company profile into a clearer sales journey.",
    outcome: "Sharper positioning, faster pages, stronger inquiry paths, and analytics-ready conversion sections.",
    icon: MousePointerClick,
    accent: "from-dundaa-coral to-dundaa-magenta",
  },
  {
    title: "Booking and payment experience",
    category: "Hospitality / events / services",
    challenge: "Reduce back-and-forth around availability, pricing, confirmation, and payment.",
    outcome: "Structured booking flow, integrated payments, automated confirmations, and cleaner customer handoff.",
    icon: CreditCard,
    accent: "from-dundaa-teal to-dundaa-coral",
  },
  {
    title: "AI-assisted operations layer",
    category: "Internal tools / automation",
    challenge: "Move repetitive work out of inboxes and manual spreadsheets.",
    outcome: "AI workflow design, form routing, data capture, dashboards, and practical operating automations.",
    icon: Bot,
    accent: "from-dundaa-magenta to-dundaa-teal",
  },
  {
    title: "Growth measurement foundation",
    category: "Analytics / campaigns / landing pages",
    challenge: "Know which digital touchpoints are creating demand and revenue momentum.",
    outcome: "SEO foundations, campaign pages, event tracking, and reporting views that guide the next iteration.",
    icon: LineChart,
    accent: "from-dundaa-navy to-dundaa-teal",
  },
];

export default function CaseStudies() {
  return (
    <Section
      id="work"
      eyebrow="Selected proof"
      title="The work is practical: digital systems that create momentum."
      subtitle="Rather than forcing a generic portfolio grid, this section shows the kinds of business problems Dundaa Labs designs and builds around — from public-facing websites to payment flows and AI-enabled operations."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        {work.map((item, index) => {
          const Icon = item.icon;
          const featured = index === 0;
          return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className={featured ? "lg:col-span-3" : "lg:col-span-3"}
            >
              <GlowCard className="group h-full p-0">
                <div className="grid h-full overflow-hidden rounded-[1.5rem] md:grid-cols-[0.92fr_1.08fr]">
                  <div className={`relative min-h-64 overflow-hidden bg-gradient-to-br ${item.accent} p-6 text-white`}>
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
                    <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/[0.18] bg-white/[0.16] p-4 backdrop-blur-md">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/18">
                          <Icon size={22} />
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                            Build pattern
                          </div>
                          <div className="text-lg font-semibold tracking-[-0.03em]">{item.category.split(" /")[0]}</div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute left-6 top-6 flex gap-1.5">
                      {[0, 1, 2].map((dot) => (
                        <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/[0.55]" />
                      ))}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-dundaa-muted">{item.category}</div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-dundaa-navy">{item.title}</h3>
                    <div className="mt-5 space-y-4 text-sm leading-7 text-dundaa-muted">
                      <p>
                        <span className="font-semibold text-dundaa-navy">Challenge:</span> {item.challenge}
                      </p>
                      <p>
                        <span className="font-semibold text-dundaa-navy">Value delivered:</span> {item.outcome}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-dundaa-navy transition group-hover:text-dundaa-coral"
                    >
                      Discuss a similar build <ArrowUpRight size={16} />
                    </a>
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
