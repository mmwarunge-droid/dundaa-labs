import {
  Globe2,
  Smartphone,
  PanelsTopLeft,
  Workflow,
  PlugZap,
  Bot,
  ArrowUpRight,
} from "lucide-react";
import Section from "./ui/Section.jsx";
const capabilities = [
  {
    icon: Globe2,
    title: "Websites & digital experiences",
    text: "Give customers a clear route from discovery to enquiry, purchase or booking.",
    tags: ["Business websites", "E-commerce", "Booking"],
    kind: "web",
    wide: true,
  },
  {
    icon: PanelsTopLeft,
    title: "Business systems",
    text: "Bring scattered information and daily operations into one purpose-built workspace.",
    tags: ["Portals", "Dashboards", "Internal tools"],
    kind: "systems",
    wide: true,
  },
  {
    icon: Smartphone,
    title: "Mobile applications",
    text: "Put the services your customers and field teams need within reach, wherever they work.",
    tags: ["iOS & Android", "Cross-platform"],
    kind: "mobile",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    text: "Move requests, approvals and follow-ups forward without repeating the same manual tasks.",
    tags: ["Approvals", "Notifications"],
    kind: "automation",
  },
  {
    icon: PlugZap,
    title: "System integrations",
    text: "Connect your CRM, payment providers and existing tools so information moves with the work.",
    tags: ["APIs", "Payment integrations"],
    kind: "integrations",
  },
  {
    icon: Bot,
    title: "Practical AI features",
    text: "Help teams search, summarise and triage information, with human review where decisions matter.",
    tags: ["Knowledge search", "Assisted workflows"],
    kind: "ai",
  },
];
function CapabilityVisual({ kind }) {
  if (kind === "web")
    return (
      <div className="mini-browser" aria-hidden="true">
        <div className="browser-bar">
          <span>● ● ●</span>
          <span>your-business.com</span>
        </div>
        <div className="browser-content">
          <div>
            <span className="mini-kicker">A BETTER CUSTOMER EXPERIENCE</span>
            <strong>
              Open for
              <br />
              business.
            </strong>
            <span className="mini-button">Explore our services ↗</span>
          </div>
          <div className="browser-art">
            <Globe2 size={72} strokeWidth={0.7} />
          </div>
        </div>
      </div>
    );
  if (kind === "systems")
    return (
      <div className="mini-dashboard" aria-hidden="true">
        <div className="dashboard-sidebar">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="dashboard-content">
          <div className="dashboard-title">
            Operations overview <span>Illustrative</span>
          </div>
          <div className="dashboard-stats">
            <div>
              Requests<strong>Received</strong>
            </div>
            <div>
              Workflows<strong>Connected</strong>
            </div>
            <div>
              Reporting<strong>In one place</strong>
            </div>
          </div>
          <div className="dashboard-bars">
            {[35, 58, 42, 70, 56, 88, 74, 96].map((height, i) => (
              <span key={i} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  return null;
}
export default function Impact() {
  return (
    <Section
      id="services"
      eyebrow="01 / WHAT WE BUILD"
      title="The right systems. For the work ahead."
      subtitle="Start with the business problem. Bring together the capabilities that solve it."
    >
      <div className="bento-grid">
        {capabilities.map(({ icon: Icon, ...item }) => (
          <article
            className={`capability-card capability-${item.kind} ${item.wide ? "capability-wide" : ""}`}
            key={item.title}
          >
            <div className="capability-top">
              <span className="capability-icon">
                <Icon size={23} />
              </span>
              <span className="micro-label">
                {item.wide
                  ? "CUSTOMER & BUSINESS PLATFORMS"
                  : "CONNECTED CAPABILITIES"}
              </span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <CapabilityVisual kind={item.kind} />
            <div className="capability-tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <a className="text-link section-link" href="#audience">
        Find the right starting point <ArrowUpRight size={17} />
      </a>
    </Section>
  );
}
