"use client";

import { useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 px-6"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-[#38bdf8] text-sm tracking-widest uppercase mb-3"
          >
            04. Contact
          </motion.p>

          <motion.h2
            id="contact-heading"
            variants={fadeUp}
            className="font-mono text-3xl sm:text-4xl font-bold text-slate-50 mb-4"
          >
            Get In Touch
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-slate-400 mb-12 max-w-xl leading-relaxed"
          >
            Open to research opportunities, internships, and collaborations. Whether
            you have a question or just want to say hi — my inbox is always open.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Social links */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-[#38bdf8]/40 hover:bg-slate-800/60 transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-xl"
              >
                <Github
                  size={20}
                  className="text-slate-500 group-hover:text-slate-200 transition-colors duration-200"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-slate-200 text-sm font-medium">GitHub</p>
                  <p className="text-slate-500 text-xs font-mono">@niravnemali</p>
                </div>
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-[#38bdf8]/40 hover:bg-slate-800/60 transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <Linkedin
                  size={20}
                  className="text-slate-500 group-hover:text-[#38bdf8] transition-colors duration-200"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-slate-200 text-sm font-medium">LinkedIn</p>
                  <p className="text-slate-500 text-xs font-mono">nirav-nemali</p>
                </div>
              </a>

              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-4 px-5 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-[#2dd4bf]/40 hover:bg-slate-800/60 transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
              >
                <Mail
                  size={20}
                  className="text-slate-500 group-hover:text-[#2dd4bf] transition-colors duration-200"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-slate-200 text-sm font-medium">Email</p>
                  <p className="text-slate-500 text-xs font-mono">{SOCIAL_LINKS.email}</p>
                </div>
              </a>
            </motion.div>

            {/* Contact form (UI-complete, non-functional) */}
            <motion.form
              variants={fadeUp}
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-4"
              aria-label="Contact form"
              noValidate
            >
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs text-slate-400 uppercase tracking-wider mb-1.5"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/30 transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs text-slate-400 uppercase tracking-wider mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/30 transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs text-slate-400 uppercase tracking-wider mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hey! I'd love to chat about..."
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-200 text-sm placeholder:text-slate-600 focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/30 transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#38bdf8] text-[#0a0f1a] font-semibold text-sm hover:bg-[#7dd3fc] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f1a] shadow-lg shadow-[#38bdf8]/20"
              >
                <Send size={15} aria-hidden="true" />
                Send Message
              </button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
