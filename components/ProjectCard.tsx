"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo: string | null;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" as const }}
      className="group relative flex flex-col h-full rounded-xl border border-slate-800 bg-slate-900/50 p-6 cursor-default
        hover:border-[#38bdf8]/40 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)] transition-all duration-250"
      aria-label={`Project: ${project.title}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-2">
        <h3 className="font-mono text-lg font-semibold text-slate-100 group-hover:text-[#38bdf8] transition-colors duration-200">
          {project.title}
        </h3>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="text-slate-500 hover:text-slate-200 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded"
          >
            <Github size={18} />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-slate-500 hover:text-[#38bdf8] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
        {project.tags.map((tag) => (
          <span
            key={tag}
            role="listitem"
            className="font-mono text-xs px-2.5 py-1 rounded-full border border-slate-700 text-slate-400 bg-slate-800/50"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
