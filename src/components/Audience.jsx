import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Section from "./ui/Section.jsx";
const paths = [
  {
    label: "Growing Businesses",
    eyebrow: "YOUR NEXT STEP ONLINE",
    title: "Go digital without building a technology team.",
    text: "One partner to turn what your business needs into a practical plan, a clear scope and a system your team can use.",
    items: [
      "Websites, online stores and booking journeys",
      "Customer portals and mobile experiences",
      "CRM, payment provider and workflow integrations",
    ],
    note: "A focused first release. Room to grow.",
    cta: "Plan your business build",
  },
  {
    label: "Enterprise & Technical",
    eyebrow: "BUILT AROUND YOUR OPERATIONS",
    title: "Turn complex requirements into connected systems.",
    text: "Work through business logic, data flows and integration constraints with an engineering partner, from architecture to deployment and ongoing improvement.",
    items: [
      "Custom platforms, APIs and complex workflows",
      "Operational dashboards and data integrations",
      "Access controls, cloud deployment and monitoring planning",
    ],
    note: "Scope the architecture before committing to the build.",
    cta: "Discuss your technical requirements",
  },
];
export default function Audience() {
  const [selected, setSelected] = useState(0);
  const path = paths[selected];
  function navigate(event, index) {
    let next;
    if (["ArrowLeft", "ArrowRight"].includes(event.key)) next = 1 - index;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 1;
    if (next !== undefined) {
      event.preventDefault();
      setSelected(next);
      document.getElementById(`audience-tab-${next}`).focus();
    }
  }
  return (
    <Section
      id="audience"
      eyebrow="02 / YOUR STARTING POINT"
      title="Different stages. One technology partner."
      className="audience-section"
    >
      <div
        className="audience-tabs"
        role="tablist"
        aria-label="Choose your business stage"
      >
        {paths.map((item, i) => (
          <button
            type="button"
            key={item.label}
            role="tab"
            id={`audience-tab-${i}`}
            aria-selected={selected === i}
            aria-controls="audience-panel"
            tabIndex={selected === i ? 0 : -1}
            onKeyDown={(event) => navigate(event, i)}
            onClick={() => setSelected(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        id="audience-panel"
        role="tabpanel"
        aria-labelledby={`audience-tab-${selected}`}
        tabIndex={0}
        className="audience-panel"
      >
        <div>
          <div className="eyebrow">{path.eyebrow}</div>
          <h3>{path.title}</h3>
          <p>{path.text}</p>
          <a className="btn-primary" href="#contact">
            {path.cta}
            <ArrowRight size={17} />
          </a>
        </div>
        <div className="audience-checklist">
          <span className="micro-label">WHAT WE CAN HELP YOU BUILD</span>
          <ul>
            {path.items.map((item) => (
              <li key={item}>
                <Check size={19} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>{path.note}</p>
          <a className="text-link" href="#packages">
            Explore engagement options <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </Section>
  );
}
