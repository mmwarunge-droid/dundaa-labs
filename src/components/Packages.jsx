import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Section from "./ui/Section.jsx";
import CompareModal from "./CompareModal.jsx";
import { engagements } from "../constants/engagements.js";
export default function Packages() {
  const [open, setOpen] = useState(false);
  return (
    <Section
      id="packages"
      eyebrow="06 / WAYS TO WORK TOGETHER"
      title="Start where your business needs you."
      subtitle="A focused website or a custom platform: choose a starting point, then agree the scope together."
    >
      <div className="engagement-toolbar">
        <p>
          Indicative budgets in USD. Final pricing, timelines and support depend
          on agreed requirements.
        </p>
        <button className="btn-secondary" onClick={() => setOpen(true)}>
          Compare options
        </button>
      </div>
      <div className="engagement-grid">
        {engagements.map((item, i) => (
          <article
            key={item.name}
            className={`engagement-card ${i === 3 ? "engagement-custom" : ""}`}
          >
            <div className="micro-label">
              0{i + 1} / {i === 3 ? "CUSTOM ENGINEERING" : "DEFINED PROJECT"}
            </div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="engagement-price">
              {item.price}
              <span>{item.timeline}</span>
            </div>
            <ul>
              {item.items.map((text) => (
                <li key={text}>
                  <Check size={16} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={i === 3 ? "btn-primary" : "btn-secondary"}
            >
              Discuss {item.name.toLowerCase()}
              <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
      <CompareModal open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}
