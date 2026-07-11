"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { hero } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";

function useTypewriter(text: string, speed = 32, startDelay = 500) {
  const [output, setOutput] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setOutput(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { output, done };
}

export default function Hero() {
  const { output, done } = useTypewriter(hero.command);
  const termRef = useRef<HTMLDivElement>(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18, mass: 0.7 };
  const rotateX = useSpring(useTransform(ty, [-0.5, 0.5], [8, -8]), spring);
  const rotateY = useSpring(useTransform(tx, [-0.5, 0.5], [-8, 8]), spring);

  function handleTermMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = termRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    tx.set((e.clientX - rect.left) / rect.width - 0.5);
    ty.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleTermLeave() {
    tx.set(0);
    ty.set(0);
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6"
    >
      <div className="absolute inset-0 bg-grid bg-[length:28px_28px] sm:bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative max-w-5xl mx-auto w-full grid md:grid-cols-[1.1fr_0.9fr] gap-8 sm:gap-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { duration: 0.5 },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              },
            }}
            className="mb-6"
          >
            <TiltCard maxTilt={14} className="inline-block rounded-full">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[2px] bg-gradient-to-br from-indigo via-amber to-indigo shadow-lg shadow-indigo/20">
                <div className="w-full h-full rounded-full overflow-hidden bg-surface">
                  <Image
                    src={profile.avatarUrl}
                    alt={`${profile.name} headshot`}
                    width={192}
                    height={192}
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-good border-2 border-base" />
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs text-good border border-good/30 bg-good/5 rounded-full px-3 py-1 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-good animate-pulse" />
            {hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono font-bold text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-6xl sm:leading-[1.05] text-balance"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-xl text-indigo font-medium"
          >
            {profile.role}{" "}
            <span className="text-muted font-normal">
              · {hero.experienceNote}
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 text-sm sm:text-base text-muted max-w-lg leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href={`mailto:${profile.email}`}
              className="inline-block px-5 py-2.5 rounded-lg bg-indigo text-base font-semibold text-sm hover:bg-white transition-colors"
            >
              {hero.ctaPrimary}
            </MagneticButton>
            <MagneticButton
              href={profile.linkedinUrl}
              target="_blank"
              className="inline-block px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-ink hover:border-indigo/60 hover:text-indigo transition-colors"
            >
              {hero.ctaSecondary}
            </MagneticButton>
            <MagneticButton
              href={profile.resumeUrl}
              target="_blank"
              strength={0.25}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium text-muted hover:text-amber transition-colors"
            >
              <Download className="w-4 h-4" />
              {hero.ctaResume}
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          style={{ perspective: 1000 }}
        >
          <motion.div
            ref={termRef}
            onMouseMove={handleTermMove}
            onMouseLeave={handleTermLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="rounded-xl border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden"
          >
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface2">
              <span className="w-2.5 h-2.5 rounded-full bg-bad/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-good/70" />
              <span className="ml-3 text-xs font-mono text-dim truncate">
                {hero.terminalUser}
              </span>
            </div>
            <div className="p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[220px]">
              <p className="text-muted break-words">
                <span className="text-good">➜</span>{" "}
                <span className="text-indigo">~</span>{" "}
                <span className="text-ink">{output}</span>
                {!done && <span className="animate-blink">▍</span>}
              </p>
              {done && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="mt-4 space-y-1.5 text-muted"
                >
                  <p>
                    <span className="text-amber">✓</span> location:{" "}
                    {profile.location}
                  </p>
                  <p>
                    <span className="text-amber">✓</span>{" "}
                    {hero.outputLines[1].label}
                  </p>
                  <p>
                    <span className="text-amber">✓</span>{" "}
                    {hero.outputLines[2].label}
                  </p>
                  <p className="pt-2 text-good">{hero.outputClosing}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
