// src/components/ui/GlowCard.jsx
import { motion } from "framer-motion";

export default function GlowCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      className={
        "dl-sheen group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm " +
        "backdrop-blur-md " +
        className
      }
    >
      {/* hover glow */}
      <div
        className="pointer-events-none absolute -inset-20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(212,175,55,0.35), transparent 55%)",
        }}
      />

      {/* subtle top highlight (premium glass look) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.08), transparent 45%)",
        }}
      />

      {/* crisp inner border */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10" />

      <div className="relative">{children}</div>
    </motion.div>
  );
}