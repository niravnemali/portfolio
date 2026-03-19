"use client";

import { motion, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { QUICK_FACTS } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6 max-w-4xl mx-auto"
      aria-labelledby="about-heading"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Section label */}
        <motion.p
          variants={fadeUp}
          className="font-mono text-[#38bdf8] text-sm tracking-widest uppercase mb-3"
        >
          01. About
        </motion.p>

        <motion.h2
          id="about-heading"
          variants={fadeUp}
          className="font-mono text-3xl sm:text-4xl font-bold text-slate-50 mb-8"
        >
          Who I Am
        </motion.h2>

        <div className="grid md:grid-cols-[1fr_auto] gap-12">
          {/* Text */}
          <motion.div variants={fadeUp} className="space-y-5 text-slate-400 leading-relaxed text-base max-w-prose">
            <p>
              I&apos;m{" "}
              <span className="text-slate-200 font-medium">Nirav Nemali</span>, a first-year
              Computer Science student at the{" "}
              <span className="text-slate-200 font-medium">University of Washington</span>.
              I&apos;m learning CS because I want to understand how machines learn, and create
              intelligent systems that solve the problems humans can&apos;t crack.
            </p>
            <p>
              Right now I&apos;m exploring machine learning through{" "}
              <span className="text-slate-200 font-medium">CNNs</span>,{" "}
              <span className="text-slate-200 font-medium">reinforcement learning</span>, and{" "}
              <span className="text-slate-200 font-medium">NLP</span>, building in Python and
              PyTorch to develop real intuition for how these systems behave. I&apos;m actively
              looking for research opportunities where I can contribute to work that pushes the
              boundaries of what AI can do and where it should go.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m usually thinking about math, hiking, or keeping
              up with the latest tech trends.
            </p>
          </motion.div>

          {/* Quick facts */}
          <motion.aside
            variants={fadeUp}
            aria-label="Quick facts"
            className="flex flex-row md:flex-col flex-wrap md:flex-nowrap gap-3 md:min-w-[180px]"
          >
            {QUICK_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="px-4 py-3 rounded-lg border border-slate-800 bg-slate-900/50 text-center md:text-left min-w-[130px]"
              >
                <p className="font-mono text-xs text-[#38bdf8] uppercase tracking-wider mb-0.5">
                  {fact.label}
                </p>
                <p className="text-slate-200 text-sm font-medium">{fact.value}</p>
              </div>
            ))}
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
