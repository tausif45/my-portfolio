"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { sections } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

const links = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
  { icon: Linkedin, label: profile.linkedin, href: profile.linkedinUrl },
];

export default function Footer() {
  const copy = sections.contact;

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-amber"
        >
          {copy.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-2xl sm:text-4xl font-bold mt-3 mb-4 text-balance"
        >
          {copy.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base text-muted max-w-lg mx-auto mb-10"
        >
          {copy.subtitleTemplate(profile.location)}
        </motion.p>

        <div className="grid sm:grid-cols-3 gap-3 mb-10">
          {links.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
            >
              <MagneticButton
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                strength={0.2}
                className="flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-muted hover:text-indigo hover:border-indigo/50 transition-colors"
              >
                <link.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{link.label}</span>
              </MagneticButton>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center justify-center gap-1.5 text-xs text-dim font-mono mb-8"
        >
          <MapPin className="w-3.5 h-3.5" />
          {profile.location}
        </motion.div>

        <p className="font-mono text-[11px] text-dim">
          © {new Date().getFullYear()} {profile.name} — {copy.copyrightSuffix}
        </p>
      </div>
    </section>
  );
}
