import { motion as Motion } from "framer-motion";
import { ArrowRight, Bot, CheckCircle2, CreditCard, DatabaseZap, Sparkles } from "lucide-react";
import MagneticButton from "./ui/MagneticButton.jsx";

const proof = ["Web Platforms", "AI Systems", "Payment Experiences", "Growth Infrastructure"];

const stackCards = [
  {
    icon: DatabaseZap,
    label: "Platform Build",
    title: "Launch-ready systems",
    text: "Sites, portals, dashboards and product flows engineered around conversion.",
    accent: "text-dundaa-coral",
  },
  {
    icon: Bot,
    label: "AI Workflow",
    title: "Automated operations",
    text: "Assistants, routing, content workflows and data-backed decisions.",
    accent: "text-dundaa-teal",
  },
  {
    icon: CreditCard,
    label: "Monetization",
    title: "Payments that work",
    text: "Bookings, checkout, subscriptions and revenue journeys for African markets.",
    accent: "text-dundaa-magenta",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-20 lg:pb-28">
      <Motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12rem] top-12 h-[28rem] w-[28rem] rounded-full bg-dundaa-coral/16 blur-3xl"
        animate={{ x: [0, 18, 0], y: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <Motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] top-28 h-[30rem] w-[30rem] rounded-full bg-dundaa-teal/18 blur-3xl"
        animate={{ x: [0, -26, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58 }}
              className="brand-eyebrow"
            >
              <Sparkles size={14} className="text-dundaa-coral" />
              Modern African digital product studio
            </Motion.div>

            <Motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-6 max-w-5xl text-balance text-4xl font-semibold tracking-[-0.055em] text-dundaa-navy sm:text-6xl lg:text-7xl"
            >
              We build digital platforms that help businesses{" "}
              <span className="brand-gradient-text">grow, sell, and scale.</span>
            </Motion.h1>

            <Motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-2xl text-lg leading-8 text-dundaa-muted sm:text-xl"
            >
              Dundaa Labs helps ambitious businesses launch high-performing websites, custom platforms,
              AI workflows, payment-enabled experiences, and growth infrastructure that moves the business forward.
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <MagneticButton onClick={() => (window.location.hash = "#contact")} className="btn-primary">
                Book a Strategy Call <ArrowRight size={18} />
              </MagneticButton>
              <a href="#work" className="btn-secondary">
                See Our Work
              </a>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {proof.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-dundaa-border bg-white/[0.78] px-3 py-2 text-sm font-semibold text-dundaa-navy/[0.76] shadow-sm backdrop-blur"
                >
                  <CheckCircle2 size={15} className="text-dundaa-teal" />
                  {item}
                </span>
              ))}
            </Motion.div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <Motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.18 }}
      className="relative min-h-[520px]"
      aria-label="Digital platform capabilities visual"
    >
      <div className="absolute inset-0 rounded-[2.5rem] border border-white/60 bg-white/[0.38] shadow-brand backdrop-blur-2xl" />
      <div className="absolute inset-5 rounded-[2rem] border border-dundaa-border bg-white/[0.78]" />
      <Motion.div
        aria-hidden="true"
        className="absolute right-6 top-7 h-28 w-28 rounded-[2rem] bg-gradient-to-br from-dundaa-coral via-dundaa-magenta to-dundaa-teal opacity-90 blur-2xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.62, 0.82, 0.62] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-x-8 top-8 flex items-center justify-between rounded-3xl border border-dundaa-border bg-white/[0.88] p-4 shadow-brand backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <img src="/dundaa-labs-icon.png" alt="" className="h-8 w-8 object-contain" />
          </div>
          <div>
            <div className="text-sm font-semibold text-dundaa-navy">Dundaa Build OS</div>
            <div className="text-xs text-dundaa-muted">Strategy → design → launch → growth</div>
          </div>
        </div>
        <div className="hidden rounded-full bg-dundaa-teal/12 px-3 py-1 text-xs font-semibold text-dundaa-navy sm:block">
          Live pipeline
        </div>
      </div>

      <div className="absolute left-8 right-8 top-32 grid gap-4">
        {stackCards.map((item, index) => {
          const Icon = item.icon;
          return (
            <Motion.div
              key={item.title}
              className="group rounded-3xl border border-dundaa-border bg-white/90 p-4 shadow-brand backdrop-blur transition hover:-translate-y-1 hover:shadow-brandStrong"
              animate={{ y: [0, index % 2 ? -8 : 8, 0] }}
              transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.35 }}
            >
              <div className="flex items-start gap-4">
                <div className="icon-chip shrink-0">
                  <Icon size={21} className={item.accent} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-dundaa-muted">
                    {item.label}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-dundaa-navy">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-dundaa-muted">{item.text}</p>
                </div>
              </div>
            </Motion.div>
          );
        })}
      </div>

      <Motion.div
        className="absolute bottom-8 left-8 right-8 overflow-hidden rounded-3xl border border-dundaa-navy/10 bg-dundaa-navy p-5 text-white shadow-brandStrong"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/[0.58]">Growth signal</div>
            <div className="mt-2 text-2xl font-semibold tracking-[-0.03em]">From launch to measurable demand</div>
          </div>
          <div className="hidden h-16 w-28 items-end gap-1 sm:flex" aria-hidden="true">
            {[36, 52, 42, 74, 58, 86].map((h, index) => (
              <span
                key={index}
                className="w-full rounded-t-lg bg-gradient-to-t from-dundaa-coral to-dundaa-teal"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  );
}
