"use client";

import { motion } from "framer-motion";
import { IDENTITY as DEFAULT_IDENTITY, IdentityData } from "@/lib/data";

export default function ContactSection({ identity = DEFAULT_IDENTITY }: { identity?: IdentityData }) {
  const mailto = `mailto:${identity.email}?subject=${encodeURIComponent("Work with you")}`;

  const channels = [
    { label: "Direct mail", value: identity.email, href: `mailto:${identity.email}` },
    { label: "LinkedIn", value: "bassel-essam", href: identity.linkedin },
    { label: "GitHub", value: identity.github.replace(/^https?:\/\/(www\.)?github\.com\//, ""), href: identity.github },
    { label: "Phone", value: identity.phone, href: `tel:${identity.phone.replace(/\s/g, "")}` },
  ].filter((c) => c.href);

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--background)] border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14 lg:gap-20"
        >
          <div>
            <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[var(--accent)] block mb-5">
              Contact
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[0.95] text-[var(--text-primary)]">
              Tell me what
              <br />
              has to work.
            </h2>
            <p className="mt-6 text-sm md:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-md">
              Open to full-time backend roles and freelance work. Write a few lines about the
              business and what the system has to keep correct, and I will reply with what it takes
              and what it costs.
            </p>

            <a
              href={mailto}
              style={{ touchAction: "manipulation" }}
              className="group mt-9 inline-flex items-baseline gap-3 border-b border-[var(--accent)]/50 hover:border-[var(--accent)] pb-2 transition-colors"
            >
              <span className="text-lg md:text-2xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors break-all">
                {identity.email}
              </span>
              <span className="font-mono text-[11px] text-[var(--accent)]">↗</span>
            </a>
            <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              Opens your mail app · replies within a day
            </span>
          </div>

          <div className="lg:pt-14">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{ touchAction: "manipulation" }}
                className="group flex items-baseline justify-between gap-4 border-t border-[var(--border)] py-4 last:border-b transition-colors hover:border-[var(--text-primary)]/40"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
                  {c.label}
                </span>
                <span className="text-xs md:text-sm text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {c.value}
                </span>
              </a>
            ))}

            <p className="mt-8 text-xs leading-relaxed text-[var(--text-tertiary)] max-w-sm">
              Based in Egypt, working with teams anywhere. Arabic and English.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
