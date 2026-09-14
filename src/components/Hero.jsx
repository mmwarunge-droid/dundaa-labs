import { ArrowRight, ArrowDownRight } from "lucide-react";
import SystemDiagram from "./SystemDiagram.jsx";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="small-dot" /> BUSINESS SYSTEMS. BUILT WITH
              PURPOSE.
            </div>
            <h1>
              We build the digital systems <span>your business runs on.</span>
            </h1>
            <p>
              Serve your customers. Connect your operations. Grow with
              confidence. Dundaa Labs designs, builds and improves websites,
              apps and business systems around the way you work.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Start a Project <ArrowRight size={18} />
              </a>
              <a href="#work" className="btn-secondary">
                See Our Work <ArrowDownRight size={18} />
              </a>
            </div>
            <div className="hero-note">
              <span />
              From your first website to your next business platform.
            </div>
          </div>
          <SystemDiagram />
        </div>
        <div className="hero-baseline">
          <span>YOUR TECHNOLOGY PARTNER, FROM NAIROBI.</span>
          <div>
            <span>Discover</span>
            <i>/</i>
            <span>Build</span>
            <i>/</i>
            <span>Launch</span>
            <i>/</i>
            <span>Improve</span>
          </div>
        </div>
      </div>
    </section>
  );
}
