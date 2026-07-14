import { motion as Motion } from "framer-motion";
import { ArrowUpRight, Bot, CreditCard, LineChart, MousePointerClick } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const work = [
  {
    title: "Conversion website engine",
    category: "Lead generation / professional services",
    challenge:
      "Turn a passive company profile into a clearer sales journey.",
    outcome:
      "Sharper positioning, faster pages, stronger inquiry paths, and analytics-ready conversion sections.",
    label: "Lead generation",
    icon: MousePointerClick,
    image: "/images/work/lead-generation.png",
    imageAlt:
      "Business professionals reviewing a digital lead generation and conversion experience.",
  },
  {
    title: "Booking and payment experience",
    category: "Hospitality / events / services",
    challenge:
      "Reduce back-and-forth around availability, pricing, confirmation, and payment.",
    outcome:
      "Structured booking flow, integrated payments, automated confirmations, and cleaner customer handoff.",
    label: "Hospitality",
    icon: CreditCard,
    image: "/images/work/hospitality-booking.png",
    imageAlt:
      "Hotel guests completing a professional hospitality booking and payment experience.",
  },
  {
    title: "AI-assisted operations layer",
    category: "Internal tools / automation",
    challenge:
      "Move repetitive work out of inboxes and manual spreadsheets.",
    outcome:
      "AI workflow design, form routing, data capture, dashboards, and practical operating automations.",
    label: "Internal tools",
    icon: Bot,
    image: "/images/work/ai-assisted-operations.png",
    imageAlt:
      "Operations team collaborating on an AI-assisted workflow and automation system.",
  },
  {
    title: "Growth measurement foundation",
    category: "Analytics / campaigns / landing pages",
    challenge:
      "Know which digital touchpoints are creating demand and revenue momentum.",
    outcome:
      "SEO foundations, campaign pages, event tracking, and reporting views that guide the next iteration.",
    label: "Analytics",
    icon: LineChart,
    image: "/images/work/growth-analytics.png",
    imageAlt:
      "Business team reviewing digital growth, campaign and revenue analytics.",
  },
];

export default function CaseStudies() {
  return (
    <Section
      id="work"
      eyebrow="Selected proof"
      title="The work is practical: digital systems that create momentum."
      subtitle="We design and build digital systems that help businesses generate leads, capture revenue, and measure growth."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        {work.map((item, index) => {
          const Icon = item.icon;

          return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
              }}
              className="lg:col-span-3"
            >
              <GlowCard className="group h-full p-0">
                <div className="grid h-full overflow-hidden rounded-[1.5rem] md:grid-cols-[0.92fr_1.08fr]">
                  {/* Image panel */}
                  <div className="relative min-h-72 overflow-hidden bg-dundaa-navy text-white md:min-h-[27rem]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.035]"
                    />

                    {/* Readability and depth overlays */}
                    <div className="absolute inset-0 bg-gradient-to-b from-dundaa-navy/10 via-transparent to-dundaa-navy/75" />
                    <div className="absolute inset-0 bg-gradient-to-r from-dundaa-navy/10 to-transparent" />

                    {/* Decorative dots */}
                    <div className="absolute left-6 top-6 flex gap-1.5">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="h-2.5 w-2.5 rounded-full bg-white/70 shadow-sm"
                        />
                      ))}
                    </div>

                    {/* Build pattern label */}
                    <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/20 bg-dundaa-navy/45 p-4 shadow-lg backdrop-blur-md">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/15">
                          <Icon size={22} aria-hidden="true" />
                        </div>

                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                            Build pattern
                          </div>

                          <div className="text-lg font-semibold tracking-[-0.03em] text-white">
                            {item.label}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content panel */}
                  <div className="flex flex-col p-6 sm:p-7">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-dundaa-muted">
                      {item.category}
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-dundaa-navy">
                      {item.title}
                    </h3>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-dundaa-muted">
                      <p>
                        <span className="font-semibold text-dundaa-navy">
                          Challenge:
                        </span>{" "}
                        {item.challenge}
                      </p>

                      <p>
                        <span className="font-semibold text-dundaa-navy">
                          Value delivered:
                        </span>{" "}
                        {item.outcome}
                      </p>
                    </div>

                    <a
                      href="#contact"
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-dundaa-navy transition-colors duration-300 group-hover:text-dundaa-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dundaa-coral focus-visible:ring-offset-4"
                    >
                      Discuss a similar build
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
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