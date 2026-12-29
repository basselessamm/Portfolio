"use client";

import { motion } from "framer-motion";
import { EDUCATION as DEFAULT_EDUCATION, Education } from "@/lib/data";

export default function EducationSection({ education = DEFAULT_EDUCATION }: { education?: Education[] }) {
  return (
    <section id="education" className="py-20 md:py-28 px-6 border-t border-[var(--border)] relative overflow-hidden bg-[var(--background)]">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[var(--accent)] block mb-4">
            Education & certifications
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            Education & Certifications
          </h2>
        </motion.div>

        {/* Education items */}
        <div className="space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="border-t border-[var(--border)] pt-6 grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 sm:gap-4 md:gap-8 items-start"
            >
              {/* Year */}
              <div className="font-mono text-[var(--accent)] text-sm tabular-nums">
                {edu.year}
              </div>

              {/* Details */}
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] mb-1">
                  {edu.institution}
                </h3>
                <p className="text-xs font-mono text-[var(--accent-cyan)] uppercase tracking-wider mb-3">
                  {edu.program}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
