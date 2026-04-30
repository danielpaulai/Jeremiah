"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "diagnostic", label: "01 / Diagnostic" },
  { id: "mentor", label: "02 / Mentor Map" },
  { id: "framework", label: "03 / Rebel Scale" },
  { id: "ladder", label: "04 / Offer Ladder" },
  { id: "calculator", label: "05 / Revenue Math" },
  { id: "plan", label: "06 / 90-Day Plan" },
  { id: "vault", label: "07 / Asset Vault" },
  { id: "mechanics", label: "08 / Stolen Plays" },
  { id: "edge", label: "09 / SG Edge" },
  { id: "risk", label: "10 / Risk Map" },
];

export function Nav() {
  const [active, setActive] = useState("diagnostic");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + 200;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) current = s.id;
      }
      setActive(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-ink-950/70 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="font-display italic text-2xl text-ember-500 leading-none">
              J.
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-ink-100/60 group-hover:text-white transition">
              The Beyond / Playbook v1
            </span>
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-xs uppercase tracking-widest text-ink-100/60"
          >
            {open ? "Close" : "Index"}
          </button>
          <nav className="hidden md:flex items-center gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`text-[11px] uppercase tracking-widest px-2 py-1 rounded transition ${
                  active === s.id
                    ? "text-ember-400"
                    : "text-ink-100/50 hover:text-white"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
        {open && (
          <nav className="md:hidden border-t border-white/5 px-6 py-4 grid grid-cols-2 gap-2 bg-ink-950">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`text-[11px] uppercase tracking-widest py-1 ${
                  active === s.id ? "text-ember-400" : "text-ink-100/60"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
