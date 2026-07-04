import { motion as Motion } from "framer-motion";

export default function GlowCard({ children, className = "", dark = false, hover = true, ...props }) {
  return (
    <Motion.div
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={(dark ? "brand-dark-card " : "brand-card ") + className}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,90,78,0.20), transparent 48%), radial-gradient(circle at 72% 38%, rgba(17,183,184,0.18), transparent 48%)",
        }}
      />
      {children}
    </Motion.div>
  );
}
