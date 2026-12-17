import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
export function Navigation() {
  const [open, set] = useState(false);
  return (
    <nav
      className="topbar"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="shell">
        <a className="logo" href="/#home" onClick={() => set(false)}>
          <span>DM</span>Dilruk Migara
        </a>
        <div
          id="menu"
          className={open ? "shown" : ""}
          onClick={() => set(false)}
        >
          {["Experience", "Projects", "Skills", "Leadership"].map((n) => (
            <a key={n} href={"/#" + n.toLowerCase()}>
              {n}
            </a>
          ))}
          <a
            href="https://research.dilrukmigara.me/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Research ↗
          </a>
        </div>
        <a href="/#contact" className="talk" onClick={() => set(false)}>
          Contact <ArrowUpRight />
        </a>
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
}
