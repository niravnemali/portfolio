"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { SKILLS } from "@/lib/constants";
import {
  Code2,
  Layers,
  Wrench,
  Terminal,
  Globe,
  Database,
  GitBranch,
  Box,
  Cpu,
  Zap,
  Monitor,
  BarChart2,
  Wind,
  Server,
  PackageOpen,
  FlaskConical,
  Cloud,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  python: <Code2 size={16} aria-hidden="true" />,
  typescript: <Zap size={16} aria-hidden="true" />,
  java: <Cpu size={16} aria-hidden="true" />,
  javascript: <Zap size={16} aria-hidden="true" />,
  sql: <Database size={16} aria-hidden="true" />,
  html: <Globe size={16} aria-hidden="true" />,
  react: <Layers size={16} aria-hidden="true" />,
  nextjs: <Server size={16} aria-hidden="true" />,
  pytorch: <FlaskConical size={16} aria-hidden="true" />,
  fastapi: <Zap size={16} aria-hidden="true" />,
  tailwind: <Wind size={16} aria-hidden="true" />,
  framer: <Box size={16} aria-hidden="true" />,
  git: <GitBranch size={16} aria-hidden="true" />,
  vscode: <Monitor size={16} aria-hidden="true" />,
  docker: <PackageOpen size={16} aria-hidden="true" />,
  linux: <Terminal size={16} aria-hidden="true" />,
  jupyter: <BarChart2 size={16} aria-hidden="true" />,
  vercel: <Cloud size={16} aria-hidden="true" />,
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-6 bg-slate-900/30"
      aria-labelledby="skills-heading"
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
            03. Skills
          </motion.p>

          <motion.h2
            id="skills-heading"
            variants={fadeUp}
            className="font-mono text-3xl sm:text-4xl font-bold text-slate-50 mb-12"
          >
            Tools of the Trade
          </motion.h2>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            {Object.entries(SKILLS).map(([category, items]) => (
              <motion.div key={category} variants={fadeUp}>
                <div className="flex items-center gap-2 mb-4">
                  <Wrench size={14} className="text-[#38bdf8]" aria-hidden="true" />
                  <h3 className="font-mono text-sm font-semibold text-[#38bdf8] uppercase tracking-wider">
                    {category}
                  </h3>
                </div>

                <ul className="flex flex-col gap-2" role="list">
                  {items.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/60 transition-colors duration-200 group">
                        <span className="text-slate-500 group-hover:text-[#38bdf8] transition-colors duration-200">
                          {ICON_MAP[skill.icon] ?? <Code2 size={16} aria-hidden="true" />}
                        </span>
                        <span className="text-slate-300 text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
