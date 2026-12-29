"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type Layer = {
  tag: string;
  name: string;
  detail: string;
  note: string;
};

const LAYERS: Layer[] = [
  {
    tag: "Gateway",
    name: "HTTP request",
    detail: "POST /api/v1/orders",
    note: "The request arrives at one entry point. Nothing about the framework is known past this line.",
  },
  {
    tag: "Security",
    name: "Guard & validate",
    detail: "JWT guard · FormRequest",
    note: "Identity, role and payload are checked before any domain code runs. A bad request never reaches the domain.",
  },
  {
    tag: "Application",
    name: "Use case",
    detail: "CreateOrderUseCase::handle()",
    note: "One class, one job: it loads what it needs, calls the domain, and saves. No HTTP in here.",
  },
  {
    tag: "Domain",
    name: "Aggregate",
    detail: "OrderEntity::calculateTotal()",
    note: "Stock, price and installment rules live here in plain PHP. This is the part that would survive a rewrite of everything around it.",
  },
  {
    tag: "Infrastructure",
    name: "Persist",
    detail: "PDO transaction · MySQL",
    note: "One transaction, committed or rolled back whole. The order and its ledger rows are never half-written.",
  },
];

export default function RequestPath({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [runs, setRuns] = useState(0);

  useEffect(() => {
    if (reduce || pinned) return;
    const id = window.setTimeout(
      () => {
        if (step === LAYERS.length - 1) {
          setRuns((r) => r + 1);
          setStep(0);
        } else {
          setStep((s) => s + 1);
        }
      },
      step === LAYERS.length - 1 ? 2200 : 1700,
    );
    return () => window.clearTimeout(id);
  }, [step, pinned, reduce]);

  const current = LAYERS[step];
  const progress = (step / (LAYERS.length - 1)) * 100;
  const done = step === LAYERS.length - 1;

  return (
    <div className={compact ? "" : "pt-2"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
          One request, five layers
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] text-white/50 tabular-nums">
          {done ? "201 created · 41ms" : "in flight"} · run {String(runs + 1).padStart(2, "0")}
        </span>
      </div>

      {/* The rail: the request travelling through the system, not an arrow diagram of one. */}
      <div className="relative mt-5 hidden sm:block">
        <div className="absolute left-0 right-0 top-[7px] h-px bg-white/12" />
        <motion.div
          className="absolute left-0 top-[7px] h-px bg-white/70"
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="absolute top-[3px] -ml-[4px] h-[9px] w-[9px] rounded-full bg-[var(--accent)]"
          style={{ boxShadow: "0 0 14px 2px rgba(74,222,128,0.45)" }}
          animate={{ left: `${progress}%` }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        <div className="flex justify-between gap-2">
          {LAYERS.map((layer, idx) => {
            const on = idx === step;
            const passed = idx < step;
            return (
              <button
                key={layer.tag}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setStep(idx);
                  setPinned(true);
                }}
                onMouseEnter={() => setStep(idx)}
                onFocus={() => setStep(idx)}
                style={{ touchAction: "manipulation" }}
                className="group flex-1 basis-0 min-w-0 pt-5 text-left cursor-pointer"
              >
                <span
                  className={`block font-mono text-[9px] uppercase tracking-[0.18em] transition-colors ${
                    on ? "text-[var(--accent)]" : passed ? "text-white/60" : "text-white/40"
                  }`}
                >
                  L.{idx + 1} {layer.tag}
                </span>
                <span
                  className={`mt-1.5 block truncate text-[11px] sm:text-[12px] transition-colors ${
                    on ? "text-white" : "text-white/60 group-hover:text-white/80"
                  }`}
                >
                  {layer.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Narrow screens: the same five layers, read top to bottom. */}
      <div className="mt-4 sm:hidden">
        {LAYERS.map((layer, idx) => {
          const on = idx === step;
          return (
            <button
              key={layer.tag}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setStep(idx);
                setPinned(true);
              }}
              style={{ touchAction: "manipulation" }}
              className="flex w-full items-baseline gap-3 border-b border-white/10 py-3 text-left cursor-pointer"
            >
              <span
                className={`font-mono text-[9px] tabular-nums ${on ? "text-[var(--accent)]" : "text-white/35"}`}
              >
                L.{idx + 1}
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                  on ? "text-white" : "text-white/55"
                }`}
              >
                {layer.tag}
              </span>
              <span className={`ml-auto text-[11px] ${on ? "text-white" : "text-white/40"}`}>
                {layer.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* What happens at the lit layer, in the system's own words. */}
      <div className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <div className="font-mono text-[11px] text-white/85 truncate">{current.detail}</div>
        <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/60 max-w-xl">
          {current.note}
        </p>
      </div>
    </div>
  );
}
