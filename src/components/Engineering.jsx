import { ArrowRight, Code2, ShieldCheck, Server } from "lucide-react";
import Section from "./ui/Section.jsx";
import SystemDiagram from "./SystemDiagram.jsx";
const principles = [
  [
    Code2,
    "Architecture before implementation",
    "Define APIs, business rules and data ownership before connecting systems.",
  ],
  [
    ShieldCheck,
    "Security as a design requirement",
    "Plan access controls, input validation and appropriate handling of business data.",
  ],
  [
    Server,
    "An operational plan, too",
    "Scope deployment, backups, monitoring and maintenance around your requirements.",
  ],
];
export default function Engineering() {
  return (
    <Section
      id="engineering"
      dark
      eyebrow="05 / THE ENGINEERING BEHIND IT"
      title="Thoughtful interfaces. Serious engineering."
      subtitle="What happens behind the screen matters just as much as what your customers see."
    >
      <div className="engineering-grid">
        <div>
          {principles.map(([Icon, title, text]) => (
            <div className="engineering-principle" key={title}>
              <Icon size={23} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
          <a href="#contact" className="text-link">
            Talk through your architecture <ArrowRight size={17} />
          </a>
        </div>
        <SystemDiagram technical />
      </div>
    </Section>
  );
}
