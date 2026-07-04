import { motion as Motion } from "framer-motion";

export default function Section({ id, eyebrow, title, subtitle, children, dark = false, className = "" }) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle) && (
          <Motion.div
            className="mb-10 max-w-3xl sm:mb-14"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            {eyebrow && (
              <div className={dark ? "brand-eyebrow border-white/10 bg-white/10 text-white" : "brand-eyebrow"}>
                <span className="brand-dot" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2
                className={
                  "mt-5 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl " +
                  (dark ? "text-white" : "text-dundaa-navy")
                }
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={"mt-4 text-base leading-8 sm:text-lg " + (dark ? "text-white/[0.72]" : "text-dundaa-muted")}>
                {subtitle}
              </p>
            )}
          </Motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
