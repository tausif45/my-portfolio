"use client";

import { motion } from "framer-motion";
import { Package } from "lucide-react";
import { projects, education } from "@/lib/data";
import { sections } from "@/lib/constants";
import { SectionHeading } from "./Skills";
import TiltCard from "./TiltCard";

export default function Projects() {
  const copy = sections.projects;

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltCard
                maxTilt={8}
                className="group rounded-xl border border-border bg-surface p-5 hover:border-indigo/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-indigo" strokeWidth={2} />
                    <span className="font-mono text-sm font-medium text-ink">
                      {project.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-dim">
                    v{project.version}
                  </span>
                </div>

                <p className="text-sm text-muted leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface2 border border-border text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-6 rounded-xl border border-dashed border-border p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <div>
            <span className="font-mono text-xs text-amber">
              {copy.educationEyebrow}
            </span>
            <p className="font-mono text-sm text-ink mt-1">
              {education.degree}
            </p>
            <p className="text-sm text-muted">{education.school}</p>
          </div>
          <span className="font-mono text-xs text-dim shrink-0">
            {education.period}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
