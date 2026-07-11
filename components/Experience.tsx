"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { sections } from "@/lib/constants";
import { SectionHeading } from "./Skills";
import TiltCard from "./TiltCard";

export default function Experience() {
  const copy = sections.experience;

  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 bg-surface/40">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="relative pl-6 sm:pl-8">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border" />

          {experience.map((job, i) => (
            <motion.div
              key={job.hash}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative mb-8 sm:mb-10 last:mb-0"
            >
              <span
                className={`absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                  job.current
                    ? "bg-good border-good shadow-[0_0_0_4px_rgba(95,217,138,0.15)]"
                    : "bg-base border-indigo"
                }`}
              />

              <TiltCard
                maxTilt={3}
                className="rounded-xl border border-border bg-surface p-4 sm:p-5 hover:border-indigo/40 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                  <span className="font-mono text-xs text-amber">
                    #{job.hash}
                  </span>
                  <span className="font-mono text-xs text-dim">
                    {job.period}
                  </span>
                  {job.current && (
                    <span className="font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-good/10 text-good border border-good/30">
                      {copy.headTag}
                    </span>
                  )}
                </div>

                <h3 className="font-mono font-bold text-base sm:text-lg text-ink">
                  {job.role}
                </h3>
                <p className="text-muted text-sm mb-4">
                  {job.company} · {job.location}
                </p>

                <ul className="space-y-2">
                  {job.additions.map((line, li) => (
                    <li
                      key={li}
                      className="flex gap-2 text-sm text-muted leading-relaxed"
                    >
                      <span className="text-good font-mono shrink-0 select-none">
                        +
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
