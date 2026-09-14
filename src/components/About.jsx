import { ArrowRight } from "lucide-react";
export default function About() {
  return (
    <section id="about" className="problem-section section">
      <div className="container-shell problem-grid">
        <div>
          <div className="eyebrow">THE BUSINESS COMES FIRST</div>
          <h2>
            Your tools should work
            <br className="hidden sm:block" /> as hard as your team.
          </h2>
        </div>
        <div>
          <p>
            Orders in one inbox. Customer details in a spreadsheet. A website
            that cannot keep up. Disconnected tools turn everyday work into
            extra work.
          </p>
          <p>
            We help you bring it together: useful digital systems that make it
            easier to serve customers, manage operations and take the next step.
          </p>
          <a className="text-link" href="#services">
            Explore what we build <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
