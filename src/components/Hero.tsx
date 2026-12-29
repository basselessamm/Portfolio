"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { IDENTITY as DEFAULT_IDENTITY, INTRO as DEFAULT_INTRO, IdentityData, IntroData } from "@/lib/data";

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

  const [activeStep, setActiveStep] = useState(0);

  // The room moves slower than the page: the screen the site is built on.
  const yShot = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scaleShot = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const opacityText = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const pipelineSteps = [
    { name: "HTTP Request", detail: "POST /api/v1/orders", tag: "GATEWAY" },
    { name: "RBAC & Validation", detail: "FormRequest & JWT Guard", tag: "SECURITY" },
    { name: "Application Service", detail: "CreateOrderUseCase", tag: "APPLICATION" },
    { name: "Domain Aggregate", detail: "OrderEntity::calculateTotal()", tag: "DOMAIN" },
    { name: "MySQL Persistence", detail: "PDO Prepared Transaction", tag: "INFRASTRUCTURE" },
  ];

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
          className="w-full h-full object-cover object-top opacity-[0.55]"
        />
      </motion.div>

      {/* Scrim: dark from the bottom, so the type sits on the room, not on a card. */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#07080A] via-[#07080A]/85 to-[#07080A]/25" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#07080A]/90 via-[#07080A]/30 to-transparent" />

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

        {/* One request, five layers: the artifact, not a diagram of one. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
          className="mt-14 sm:mt-16 border-t border-white/10 pt-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/70">
              Execution pipeline
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              One request, five layers · no framework in the domain
            </span>
          </div>

          <div className="mt-4 overflow-x-auto scrollbar-none -mx-6 px-6 sm:mx-0 sm:px-0">
            <div className="flex gap-6 sm:gap-8 min-w-[560px] sm:min-w-0">
              {pipelineSteps.map((step, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <button
                    key={step.name}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    style={{ touchAction: "manipulation" }}
                    className={`flex-1 min-w-[120px] text-left pb-3 border-b transition-colors duration-200 cursor-pointer ${
                      isSelected ? "border-white" : "border-white/15 hover:border-white/40"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9px] uppercase tracking-[0.2em] mb-2 ${
                        isSelected ? "text-white/70" : "text-white/30"
                      }`}
                    >
                      L.{idx + 1} {step.tag}
                    </span>
                    <span
                      className={`block text-[13px] font-semibold leading-tight ${
                        isSelected ? "text-white" : "text-white/55"
                      }`}
                    >
                      {step.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] text-white/45">
            <span className="text-white/75">{pipelineSteps[activeStep].tag}</span>
            <span className="text-white/20">/</span>
            <span className="text-white/70">{pipelineSteps[activeStep].detail}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
