import Section from "./ui/Section.jsx";
const steps = [
  [
    "Discover",
    "Understand your customers, team, workflows and the problem to solve.",
  ],
  [
    "Architect",
    "Agree on scope, data flows, integrations and the technical approach.",
  ],
  ["Design", "Make the user journey tangible with interfaces you can review."],
  [
    "Build",
    "Develop in stages, connect the systems and review progress together.",
  ],
  ["Launch", "Test, deploy, document and help your team take ownership."],
  [
    "Improve",
    "Agree a support plan, learn from usage and prioritise what comes next.",
  ],
];
export default function Process() {
  return (
    <Section
      id="process"
      eyebrow="03 / HOW WE WORK"
      title="A clear path from idea to operation."
      subtitle="Shared decisions, visible progress and a handover your team can actually use."
    >
      <ol className="process-grid">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span className="process-number">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <div id="addons" className="support-note">
        <strong>Built for what comes after launch.</strong>
        <span>
          Documentation, team training, maintenance and future improvements can
          be scoped alongside your build.
        </span>
      </div>
    </Section>
  );
}
