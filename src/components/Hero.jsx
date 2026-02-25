import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton.jsx";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 sm:pt-24 pb-14">
      {/* animated orb */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-120px] h-[420px] w-[420px] rounded-full blur-3xl opacity-35"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(212,175,55,0.65), transparent 55%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
          >
            <Sparkles size={14} className="text-dundaa-gold" />
            Build Digital Experiences that Connect, Convert & Grow
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="mt-5 text-4xl sm:text-6xl font-semibold leading-[1.05]"
          >
            Websites, Apps & AI-driven platforms
            <span className="text-dundaa-gold"> that scale your brand.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 text-white/70 text-base sm:text-lg leading-relaxed"
          >
            We design, build, and run your digital platform so you can focus on what matters:
            approaching prospects, serving customers, and growing revenue.
          </motion.p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <MagneticButton
              onClick={() => (window.location.hash = "#packages")}
              className="bg-dundaa-gold text-dundaa-black"
            >
              View Packages <ArrowRight size={18} />
            </MagneticButton>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white hover:bg-white/10 transition"
            >
              Talk to Dundaa
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-white/70">
            {[
              ["Fast", "Performance-first builds"],
              ["Modern", "Clean UI/UX & motion"],
              ["Scalable", "APIs, eCommerce, portals"],
              ["Reliable", "Support & maintenance"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-dundaa-gold/30 transition">
                <div className="font-semibold text-white">{k}</div>
                <div className="mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}