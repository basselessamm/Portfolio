"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { PROJECTS as DEFAULT_PROJECTS, Project } from "@/lib/data";
import ArchitectureDiagram from "./ArchitectureDiagram";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProjectsSection({ projects = DEFAULT_PROJECTS }: { projects?: Project[] }) {
  const [feature, ...rest] = projects;
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="projects" className="relative z-10 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 pt-24 md:pt-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-[var(--border)] pb-8">
          <div>
            <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[var(--accent)] block mb-4">
              Selected work · {projects.length} systems
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[0.95] text-[var(--text-primary)]">
              Software that
              <br />
              keeps a business open.
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
            One product I sell and run, then the rest of the code. Each one opens: what it had to get
            right, and how it is put together.
          </p>
        </div>
      </div>

      {/* The one that earns the full screen. */}
      {feature && <Feature project={feature} />}

      <div className="max-w-6xl mx-auto px-6 pb-24 md:pb-32">
        <div className="flex items-baseline justify-between border-b border-[var(--border)] py-5">
          <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[var(--text-tertiary)]">
            The rest of the work
          </span>
          <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[var(--text-tertiary)] hidden sm:block">
            Open a row
          </span>
        </div>

        {rest.map((project, idx) => (
          <Row
            key={project.title}
            project={project}
            number={idx + 2}
            open={open === project.title}
            onToggle={() => setOpen(open === project.title ? null : project.title)}
          />
        ))}
      </div>
    </section>
  );
}

function Feature({ project }: { project: Project }) {
  const [shot, setShot] = useState<"image" | "diagram">("image");

  return (
    <div className="mt-14 md:mt-20 border-y border-[var(--border)]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div className="px-6 py-12 md:py-16 lg:px-10 lg:py-20 flex flex-col justify-between gap-10">
          <div className="flex items-baseline gap-4 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-[var(--accent)]">01</span>
            <span className="text-[var(--text-secondary)]">{project.categoryLabel ?? "Live product"}</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <div>
            <h3 className="text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="mt-6 text-sm md:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-xl">
              {project.problem}
            </p>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[var(--text-primary)] max-w-xl">
              {project.solution}
            </p>
          </div>

          <div>
            <ul className="space-y-2.5">
              {project.keyDecisions.map((d) => (
                <li
                  key={d}
                  className="text-[13px] leading-relaxed text-[var(--text-secondary)] pl-4 border-l border-[var(--border)]"
                >
                  {d}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[var(--text-tertiary)]">
                {project.role} · {project.stack.join(" · ")}
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ touchAction: "manipulation" }}
                  className="text-[var(--text-primary)] border-b border-[var(--accent)]/60 hover:border-[var(--accent)] pb-1 transition-colors"
                >
                  See it running ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="relative bg-[#05070a] min-h-[52svh] lg:min-h-[80svh] border-t lg:border-t-0 lg:border-l border-[var(--border)]">
          {project.image && shot === "image" && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="absolute inset-0 h-full w-full object-cover object-top [filter:brightness(1.18)_contrast(1.02)]"
            />
          )}
          {shot === "diagram" && (
            <div className="absolute inset-0 flex items-center justify-center p-6 md:p-12">
              <div className="absolute inset-0 bg-[linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] bg-[size:32px_32px]" />
              <div className="relative z-10 w-full max-w-md aspect-square">
                <ArchitectureDiagram projectIndex={0} project={project} />
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 bg-gradient-to-t from-[#05070a] via-[#05070a]/80 to-transparent px-5 pt-16 pb-5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-white/50">{shot === "image" ? "Live admin dashboard" : "Request path"}</span>
            <div className="flex gap-5">
              <button
                type="button"
                onClick={() => setShot("image")}
                style={{ touchAction: "manipulation" }}
                className={`pb-1 border-b transition-colors cursor-pointer ${
                  shot === "image" ? "text-white border-white" : "text-white/40 border-transparent hover:text-white/70"
                }`}
              >
                Screen
              </button>
              <button
                type="button"
                onClick={() => setShot("diagram")}
                style={{ touchAction: "manipulation" }}
                className={`pb-1 border-b transition-colors cursor-pointer ${
                  shot === "diagram" ? "text-white border-white" : "text-white/40 border-transparent hover:text-white/70"
                }`}
              >
                Inside
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  project,
  number,
  open,
  onToggle,
}: {
  project: Project;
  number: number;
  open: boolean;
  onToggle: () => void;
}) {
  const heavy = project.category !== "secondary";

  return (
    <div className="border-b border-[var(--border)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{ touchAction: "manipulation" }}
        className="group w-full text-left grid grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,16rem)_auto] items-baseline gap-x-4 md:gap-x-6 gap-y-1 py-6 md:py-7 cursor-pointer"
      >
        <span
          className={`font-mono text-[11px] tabular-nums transition-colors ${
            open ? "text-[var(--accent)]" : "text-[var(--text-tertiary)] group-hover:text-[var(--accent)]"
          }`}
        >
          {String(number).padStart(2, "0")}
        </span>

        <span className="min-w-0">
          <span
            className={`block font-semibold tracking-[-0.02em] transition-colors ${
              heavy ? "text-xl md:text-3xl" : "text-base md:text-xl"
            } ${open ? "text-[var(--accent)]" : "text-[var(--text-primary)] group-hover:text-[var(--accent)]"}`}
          >
            {project.title}
          </span>
          <span className="mt-1.5 block truncate text-[11px] md:text-xs text-[var(--text-tertiary)]">
            {project.role}
          </span>
        </span>

        <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-tertiary)] truncate">
          {project.stack.slice(0, 2).join(" · ")}
        </span>

        <span
          className={`font-mono text-sm transition-transform duration-300 ${
            open ? "rotate-45 text-[var(--accent)]" : "text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)]"
          }`}
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-8 lg:gap-14 pb-12 pt-2 pl-10 sm:pl-12">
              <div>
                <p className="text-[13px] md:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problem}
                </p>
                <p className="mt-3 text-[13px] md:text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.solution}
                </p>

                <ul className="mt-6 space-y-2">
                  {project.keyDecisions.map((d) => (
                    <li
                      key={d}
                      className="text-[12px] leading-relaxed text-[var(--text-secondary)] pl-4 border-l border-[var(--border)]"
                    >
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-baseline gap-x-7 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[var(--text-tertiary)]">{project.stack.join(" · ")}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ touchAction: "manipulation" }}
                      className="text-[var(--text-primary)] border-b border-[var(--accent)]/60 hover:border-[var(--accent)] pb-1 transition-colors"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ touchAction: "manipulation" }}
                      className="text-[var(--text-secondary)] border-b border-[var(--border)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] pb-1 transition-colors"
                    >
                      Source ↗
                    </a>
                  )}
                  {project.privateSource && !project.githubUrl && (
                    <span className="text-[var(--text-tertiary)]">Private source</span>
                  )}
                </div>
              </div>

              <div className="w-full max-w-md">
                {project.image && (
                  <figure className="mb-6 border border-[var(--border)] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      className="block w-full h-52 object-cover object-top"
                    />
                  </figure>
                )}
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-2">
                  Built from
                </span>
                <ul>
                  {project.stack.map((tech, i) => (
                    <li
                      key={tech}
                      className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5"
                    >
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)] tabular-nums">
                        L.{i + 1}
                      </span>
                      <span className="text-[12px] text-[var(--text-primary)]">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
