import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { engagements } from "../constants/engagements.js";
export default function CompareModal({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!open) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);
  function trapFocus(event) {
    if (event.key !== "Tab") return;
    const controls = ref.current.querySelectorAll("button, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
  return (
    <dialog
      onKeyDown={trapFocus}
      ref={ref}
      className="compare-dialog"
      aria-labelledby="compare-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="compare-inner">
        <div className="compare-header">
          <div>
            <div className="eyebrow">FIND YOUR STARTING POINT</div>
            <h2 id="compare-title">Compare engagement options</h2>
          </div>
          <button
            className="icon-button"
            aria-label="Close comparison"
            onClick={onClose}
            autoFocus
          >
            <X size={22} />
          </button>
        </div>
        <div className="compare-grid">
          {engagements.map((item) => (
            <div key={item.name}>
              <h3>{item.name}</h3>
              <dl>
                <dt>Best for</dt>
                <dd>{item.scope}</dd>
                <dt>Indicative budget (USD)</dt>
                <dd>{item.price}</dd>
                <dt>Delivery</dt>
                <dd>{item.timeline}</dd>
              </dl>
            </div>
          ))}
        </div>
        <p>
          Scope, third-party costs and support terms are agreed in your
          proposal. Enterprise requirements are assessed individually.
        </p>
        <a href="#contact" className="btn-primary" onClick={onClose}>
          Start a Project
        </a>
      </div>
    </dialog>
  );
}
