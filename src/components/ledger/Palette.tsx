"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { systems } from "@/data/work";

type Item = { id: string; title: string; kind: string; run: () => void };

export default function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    return [
      { id: "s-work", title: "Work", kind: "Section", run: go("work") },
      { id: "s-about", title: "About", kind: "Section", run: go("about") },
      { id: "s-contact", title: "Contact", kind: "Section", run: go("contact") },
      {
        id: "s-built",
        title: "How I built this site",
        kind: "Page",
        run: () => {
          window.location.href = "/how-i-built-this";
        },
      },
      ...systems.map((s) => ({
        id: s.id,
        title: s.name,
        kind: s.type,
        run: () => window.dispatchEvent(new CustomEvent("open-system", { detail: s.id })),
      })),
    ];
  }, []);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return items;
    return items.filter(
      (it) => it.title.toLowerCase().includes(t) || it.kind.toLowerCase().includes(t)
    );
  }, [items, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQ("");
        setI(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => {
      setOpen(true);
      setQ("");
      setI(0);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const choose = (it?: Item) => {
    const target = it ?? list[i];
    if (!target) return;
    setOpen(false);
    target.run();
  };

  return (
    <div className="palette-back" onClick={() => setOpen(false)}>
      <div className="palette" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Jump to">
        <input
          ref={inputRef}
          value={q}
          placeholder="Jump to a project or a section…"
          onChange={(e) => {
            setQ(e.target.value);
            setI(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setI((v) => Math.min(v + 1, list.length - 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setI((v) => Math.max(v - 1, 0));
            }
            if (e.key === "Enter") {
              e.preventDefault();
              choose();
            }
          }}
        />
        {list.length === 0 ? (
          <div className="empty">Nothing by that name</div>
        ) : (
          <ul>
            {list.map((it, n) => (
              <li key={it.id}>
                <button
                  type="button"
                  data-on={n === i ? "1" : "0"}
                  onMouseEnter={() => setI(n)}
                  onClick={() => choose(it)}
                >
                  <span className="t">{it.title}</span>
                  <span className="k">{it.kind}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
