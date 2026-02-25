export default function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5">
        {(eyebrow || title || subtitle) && (
          <div className="mb-10 sm:mb-12">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-dundaa-gold shadow-glow" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-tight">
                <span className="text-white">{title.split("—")[0]}</span>
                {title.includes("—") && (
                  <span className="text-dundaa-gold"> — {title.split("—")[1]}</span>
                )}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 max-w-3xl text-white/70 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}