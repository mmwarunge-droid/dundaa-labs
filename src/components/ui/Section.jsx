export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  dark = false,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`section ${dark ? "section-dark" : ""} ${className}`}
    >
      <div className="container-shell">
        {(eyebrow || title || subtitle) && (
          <div className="section-heading">
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
