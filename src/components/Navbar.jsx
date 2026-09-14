import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "../constants/company.js";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    function dismiss(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (
        event.type === "pointerdown" &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    }
    const query = window.matchMedia("(min-width: 1024px)");
    const resize = () => {
      if (query.matches) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    query.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      query.removeEventListener("change", resize);
    };
  }, []);
  return (
    <header ref={header} className="site-header">
      <div className="container-shell nav-inner">
        <a href="#top" className="logo-link" aria-label="Dundaa Labs home">
          <img
            src="/dundaa-labs-logo.png"
            alt="Dundaa Labs"
            width="142"
            height="54"
          />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn-primary nav-project" href="#contact">
          Start a Project <ArrowUpRight size={16} />
        </a>
        <button
          ref={toggle}
          className="icon-button menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navLinks.map((link) => (
          <a href={link.href} key={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="btn-primary"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Start a Project <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
