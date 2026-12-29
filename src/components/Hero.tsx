"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IDENTITY as DEFAULT_IDENTITY, INTRO as DEFAULT_INTRO, IdentityData, IntroData } from "@/lib/data";
import RequestPath from "./RequestPath";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero({
  identity = DEFAULT_IDENTITY,
  intro = DEFAULT_INTRO,
}: {
  identity?: IdentityData;
  intro?: IntroData;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // The room moves slower than the page: the screen the site is built on.
  const yShot = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scaleShot = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const opacityText = useTransform(scrollYProgress, [0, 0.75], [1, 0]);


  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#07080A]"
    >
      {/* The actual system, full bleed: his gym dashboard, the one he sells. */}
      <motion.div style={{ y: yShot, scale: scaleShot }} className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/shots/biggym.webp"
          alt="Big GYM dashboard, the system Bassel sells to gyms"
          className="w-full h-full object-cover object-top opacity-[0.34] sm:opacity-[0.6]"
        />
      </motion.div>

      {/* Scrim: dark from the bottom, so the type sits on the room, not on a card. */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#07080A] via-[#07080A]/78 to-[#07080A]/94" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#07080A]/92 via-[#07080A]/40 to-transparent" />
      {/* Phone: the type runs the full width, so the room behind it goes quieter than on a desktop. */}
      <div className="absolute inset-0 z-[1] sm:hidden bg-gradient-to-t from-[#07080A] via-[#07080A]/95 to-[#07080A]/70" />

      <motion.div
        style={{ y: yText, opacity: opacityText }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 pb-16 sm:pb-24 pt-40"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55"
        >
          <span className="text-white/85">{identity.name}</span>
          <span className="h-px w-8 bg-white/25" />
          <span>{identity.focus}</span>
          <span className="h-px w-8 bg-white/25" />
          <span>Egypt</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="mt-7 font-extrabold tracking-[-0.03em] leading-[0.94] text-white text-[clamp(2.5rem,7vw,5.4rem)]"
        >
          I build the systems
          <br />
          behind the interface.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-white/65"
        >
          {intro.subline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.2em]"
        >
          <a
            href="#projects"
            style={{ touchAction: "manipulation" }}
            className="text-white/85 border-b border-white/30 hover:border-white hover:text-white pb-1.5 transition-colors"
          >
            The work
          </a>
          <a
            href="#architecture-live"
            style={{ touchAction: "manipulation" }}
            className="text-white/60 border-b border-white/15 hover:border-white/60 hover:text-white pb-1.5 transition-colors"
          >
            How it is built
          </a>
          <a
            href="#contact"
            style={{ touchAction: "manipulation" }}
            className="text-white/60 border-b border-white/15 hover:border-white/60 hover:text-white pb-1.5 transition-colors"
          >
            Get in touch
          </a>
        </motion.div>

        {/* One request, five layers: the signature move, live. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
          className="mt-14 sm:mt-16 border-t border-white/10 pt-6"
        >
          <RequestPath />
        </motion.div>
      </motion.div>
    </section>
  );
}
