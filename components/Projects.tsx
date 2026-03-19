"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { PROJECTS } from "@/lib/constants";
import ProjectCard from "./ProjectCard";
import { Clock } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-6"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-[#38bdf8] text-sm tracking-widest uppercase mb-3"
          >
            02. Projects
          </motion.p>

          <motion.h2
            id="projects-heading"
            variants={fadeUp}
            className="font-mono text-3xl sm:text-4xl font-bold text-slate-50 mb-4"
          >
            Things I&apos;ve Built
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-slate-400 mb-12 max-w-xl leading-relaxed"
          >
            A selection of projects I&apos;ve built to learn, explore, and solve problems.
          </motion.p>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {PROJECTS.map((project) => (
              <motion.div key={project.id} variants={fadeUp}>
                <ProjectCard project={project} />
              </motion.div>
            ))}

            {/* Coming soon card */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-700 bg-slate-900/30 p-10 text-center min-h-[220px]"
              aria-label="More projects coming soon"
            >
              <Clock size={22} className="text-slate-600" aria-hidden="true" />
              <p className="font-mono text-sm text-slate-500">More projects coming soon</p>
              <p className="text-xs text-slate-600 max-w-[180px]">Currently building — check back later.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
