export default function GlowCard({
  children,
  className = "",
  dark = false,
  hover = true,
  ...props
}) {
  return (
    <div
      className={`${dark ? "brand-dark-card" : "brand-card"} ${hover ? "card-hover" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
