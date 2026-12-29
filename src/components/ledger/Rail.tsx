"use client";
import { useEffect, useState } from "react";
import Clock from "./Clock";

const sections = [
  { id: "work", label: "Work", no: "01" },
  { id: "about", label: "About", no: "02" },
  { id: "contact", label: "Contact", no: "03" },
];

export default function Rail() {
  const [active, setActive] = useState("work");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.6] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <aside className="rail">
      <div className="rail-top">
        <div className="rail-name">Bassel Essam</div>
        <nav className="rail-nav">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rail-link${active === s.id ? " on" : ""}`}
            >
              <i>{s.no}</i>
              {s.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="rail-bottom">
        <Clock />
        <button
          type="button"
          className="kbd-btn"
          onClick={() => window.dispatchEvent(new CustomEvent("open-palette"))}
        >
          <kbd>⌘K</kbd> <span>Jump</span>
        </button>
      </div>
    </aside>
  );
}
