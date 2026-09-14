import {
  ArrowUpRight,
  CalendarCheck2,
  Workflow,
  MousePointerClick,
  BarChart3,
} from "lucide-react";
import Section from "./ui/Section.jsx";
const work = [
  {
    icon: MousePointerClick,
    title: "A clearer route to enquiry",
    category: "PROFESSIONAL SERVICES",
    problem: "A company website leaves visitors unsure what to do next.",
    solution:
      "A service-led website with focused enquiry paths and event tracking.",
    outcome:
      "Help customers find the right service and give the team context for follow-up.",
    steps: ["Discover a service", "Send an enquiry", "Follow up"],
  },
  {
    icon: CalendarCheck2,
    title: "From availability to confirmation",
    category: "BOOKING & CUSTOMER EXPERIENCE",
    problem:
      "Booking requests create repeated calls and manual payment checks.",
    solution:
      "A booking journey connected to a payment provider and confirmation workflow.",
    outcome:
      "Give customers a clear next step and teams a consistent booking record.",
    steps: ["Choose a booking", "Provider checkout", "Confirmation"],
  },
  {
    icon: Workflow,
    title: "Less work between the work",
    category: "INTERNAL OPERATIONS",
    problem: "Requests get lost between inboxes and spreadsheets.",
    solution:
      "Structured forms, routing rules and a shared operational dashboard.",
    outcome: "Make ownership and the next action visible to the team.",
    steps: ["Capture a request", "Route to owner", "Track progress"],
  },
  {
    icon: BarChart3,
    title: "A shared view of performance",
    category: "DATA & REPORTING",
    problem: "Business information is scattered across separate tools.",
    solution:
      "Connected data sources, event tracking and focused reporting views.",
    outcome: "Help teams review activity and decide what to improve next.",
    steps: ["Connect sources", "Organise data", "Review together"],
  },
];
export default function CaseStudies() {
  return (
    <Section
      id="work"
      eyebrow="04 / BUILD EXAMPLES"
      title="Business problems, made tangible."
      subtitle="Illustrative build patterns from our existing portfolio. These explain possible solutions, not verified client case studies or measured results."
    >
      <div className="work-grid">
        {work.map(({ icon: Icon, ...item }, i) => (
          <article className="work-card" key={item.title}>
            <div className={`work-visual work-visual-${i}`}>
              <div className="work-visual-label">
                <span>EXAMPLE / 0{i + 1}</span>
                <Icon size={24} />
              </div>
              <div className="work-flow">
                {item.steps.map((step, index) => (
                  <div key={step}>
                    <span>0{index + 1}</span>
                    {step}
                    {index < 2 && (
                      <span className="flow-arrow" aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="work-content">
              <span className="micro-label">{item.category}</span>
              <h3>{item.title}</h3>
              <dl>
                <dt>The problem</dt>
                <dd>{item.problem}</dd>
                <dt>The system</dt>
                <dd>{item.solution}</dd>
                <dt>Intended outcome</dt>
                <dd>{item.outcome}</dd>
              </dl>
              <a className="text-link" href="#contact">
                Discuss a similar build <ArrowUpRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
