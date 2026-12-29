"use client";
import { useEffect, useState } from "react";
import { systems } from "@/data/work";

type Hover = { id: string; x: number; y: number };

export default function Work() {
  const [open, setOpen] = useState<string | null>(systems[0]?.id ?? null);
  const [hover, setHover] = useState<Hover | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setOpen(id);
      window.setTimeout(() => {
        document
          .getElementById(`row-${id}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 60);
    };
    window.addEventListener("open-system", handler);
    const wanted = new URLSearchParams(window.location.search).get("open");
    if (wanted) setOpen(wanted);
    return () => window.removeEventListener("open-system", handler);
  }, []);

  const hovered = hover ? systems.find((s) => s.id === hover.id) : null;
  const left = hover ? Math.min(hover.x, (typeof window !== "undefined" ? window.innerWidth : 1440) - 380) : 0;

  return (
    <>
      <ul className="work">
        {systems.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} id={`row-${s.id}`}>
              <button
                type="button"
                className="row"
                aria-expanded={isOpen}
                aria-controls={`panel-${s.id}`}
                onClick={() => setOpen(isOpen ? null : s.id)}
                onMouseEnter={(e) =>
                  !isOpen && setHover({ id: s.id, x: e.clientX, y: e.clientY })
                }
                onMouseMove={(e) =>
                  !isOpen && setHover({ id: s.id, x: e.clientX, y: e.clientY })
                }
                onMouseLeave={() => setHover(null)}
                onFocus={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setHover({ id: s.id, x: r.right - 220, y: r.top + r.height / 2 });
                }}
                onBlur={() => setHover(null)}
              >
                <span className="name">
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  {s.name}
                  <small>{s.kind}</small>
                </span>
                <span className="col type">{s.type}</span>
                <span className="col num">{s.screens} screens</span>
                <span className={`badge${s.status === "Live" ? "" : " repo"}`}>
                  {s.status}
                </span>
              </button>

              {isOpen && (
                <div className="panel" id={`panel-${s.id}`}>
                  <figure className="shot">
                    <div className="shot-frame">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.shot} alt={`${s.name} screen`} loading="lazy" />
                    </div>
                    <figcaption className="cap">
                      <span>{s.cap}</span>
                      <span>1440</span>
                    </figcaption>
                  </figure>
                  <div>
                    <dl className="fields">
                      <div className="field">
                        <dt>Problem</dt>
                        <dd>{s.problem}</dd>
                      </div>
                      <div className="field">
                        <dt>What I shipped</dt>
                        <dd>{s.shipped}</dd>
                      </div>
                      <div className="field">
                        <dt>Stack</dt>
                        <dd>{s.stack}</dd>
                      </div>
                    </dl>
                    <div className="figures">{s.figures}</div>
                    <a
                      className="open-link"
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open the system ↗
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {hovered && hover && (
        <div className="preview" style={{ left, top: hover.y }} aria-hidden="true">
          <div className="shot-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hovered.shot} alt="" />
          </div>
          <span className="view">View</span>
        </div>
      )}
    </>
  );
}
