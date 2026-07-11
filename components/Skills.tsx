"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { sections } from "@/lib/constants";
import TiltCard from "./TiltCard";

export default function Skills() {
  const copy = sections.skills;

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.scope}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.06 }}
            >
              <TiltCard
                maxTilt={6}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-mono text-sm text-indigo font-medium">
                    {group.scope}
                  </span>
                  <span className="font-mono text-xs text-dim">
                    ^{group.version}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.packages.map((pkg) => (
                    <span
                      key={pkg}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface2 border border-border text-muted hover:text-ink hover:border-indigo/50 hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-8 sm:mb-10"
    >
      <span className="font-mono text-xs text-amber tracking-wide">
        {`// ${eyebrow}`}
      </span>
      <h2 className="font-mono text-2xl sm:text-3xl font-bold mt-2 text-ink">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-muted mt-2">{subtitle}</p>
      )}
    </motion.div>
  );
}
