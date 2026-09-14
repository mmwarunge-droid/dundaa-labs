import {
  ArrowDown,
  Database,
  Globe2,
  Layers3,
  PlugZap,
  Smartphone,
} from "lucide-react";

export default function SystemDiagram({ technical = false }) {
  return (
    <figure
      className={`system-diagram ${technical ? "technical-diagram" : ""}`}
    >
      <figcaption>
        <span className="diagram-dot" />
        {technical ? "REFERENCE ARCHITECTURE" : "ONE CONNECTED BUSINESS"}
        <span className="diagram-caption">Conceptual example</span>
      </figcaption>
      <div className="diagram-body">
        <div className="diagram-endpoints">
          {[
            [Globe2, "Website"],
            [Smartphone, "Mobile app"],
            [Layers3, "Team portal"],
          ].map(([Icon, name]) => (
            <div key={name}>
              <Icon size={20} />
              <span>{name}</span>
            </div>
          ))}
        </div>
        <div className="diagram-connector">
          <ArrowDown size={18} />
          <span>
            {technical
              ? "Authenticated requests · role-based access"
              : "Customers and teams, connected"}
          </span>
        </div>
        <div className="diagram-core">
          <div className="core-icon">
            <img src="/dundaa-labs-icon.png" width="40" height="40" alt="" />
          </div>
          <div>
            <span className="micro-label">YOUR BUSINESS SYSTEM</span>
            <strong>Built around your operations.</strong>
            <p>Bookings · orders · workflows · reporting</p>
          </div>
        </div>
        <div className="diagram-connector">
          <ArrowDown size={18} />
          <span>
            {technical
              ? "Validated events · retries · audit records"
              : "Less manual work. A clearer picture."}
          </span>
        </div>
        <div className="diagram-foundation">
          <div>
            <Database size={18} />
            {technical ? "Data & backups" : "Business data"}
          </div>
          <div>
            <PlugZap size={18} />
            {technical ? "Provider APIs" : "Your existing tools"}
          </div>
        </div>
      </div>
      <div className="diagram-footer">
        <span>
          {technical
            ? "Define → test → deploy → monitor"
            : "Designed together. Built to work together."}
        </span>
        <span aria-hidden="true">↗</span>
      </div>
    </figure>
  );
}
