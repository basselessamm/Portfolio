"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS as DEFAULT_SKILLS, PROJECTS as DEFAULT_PROJECTS, SkillsData, Project } from "@/lib/data";

export default function SkillsSection({
  skills = DEFAULT_SKILLS,
  projects = DEFAULT_PROJECTS,
}: {
  skills?: SkillsData;
  projects?: Project[];
}) {
  const [active, setActive] = useState<string | null>(null);

  const categories = [
    { label: "Back-end & architecture", items: skills.backend },
    { label: "Languages", items: skills.languages },
    { label: "Databases & storage", items: skills.databases },
    { label: "DevOps & infrastructure", items: skills.devops },
    { label: "Front-end", items: skills.frontend },
    { label: "Architecture & security", items: skills.other },
  ];

  const uses = (stack: readonly string[]) => {
    if (!active) return false;
    return stack.some(
      (tech) =>
        tech.toLowerCase() === active.toLowerCase() ||
        (active === "PHP" && tech === "Native PHP") ||
        (active === "SQL" && tech.includes("SQL")),
    );
  };

  const matches = active ? projects.filter((p) => uses(p.stack)).length : 0;

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[var(--background)] border-t border-[var(--border)] py-24 md:py-32 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[var(--accent)] block mb-4">
              Skills
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
              Where each tool has actually run
            </h2>
            <p className="mt-4 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
              {active
                ? `${active} — in ${matches} of ${projects.length} systems`
                : "Pick a technology to see the systems that use it"}
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
              >
                <h3 className="flex items-baseline justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  <span>{cat.label}</span>
                  <span className="text-[var(--text-tertiary)] tabular-nums">{cat.items.length}</span>
                </h3>
                <ul className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  {cat.items.map((skill) => {
                    const on = active === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setActive(on ? null : skill)}
                          onMouseEnter={() => setActive(skill)}
                          onMouseLeave={() => setActive(null)}
                          onFocus={() => setActive(skill)}
                          onBlur={() => setActive(null)}
                          style={{ touchAction: "manipulation" }}
                          className={`text-[12px] leading-none pb-1 border-b transition-colors duration-150 cursor-pointer ${
                            on
                              ? "text-[var(--accent)] border-[var(--accent)]"
                              : active
                                ? "text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-primary)]"
                                : "text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:border-[var(--border)]"
                          }`}
                        >
                          {skill}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2 font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className="text-[var(--text-secondary)]">Used in</span>
              <span className={active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"}>
                {active ? active : `${projects.length} systems`}
              </span>
            </div>

            <ul className="max-h-[26rem] overflow-y-auto">
              {projects.map((project) => {
                const on = uses(project.stack);
                return (
                  <li
                    key={project.title}
                    className={`flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3 transition-opacity duration-200 ${
                      active && !on ? "opacity-30" : "opacity-100"
                    }`}
                  >
                    <span
                      className={`text-[12px] truncate transition-colors ${
                        on ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {project.title}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                      {project.category === "secondary" ? "Mobile / front-end" : "Core back-end"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
