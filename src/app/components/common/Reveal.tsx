"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: string;
}) {
  return (
    <Reveal className="mb-10 flex items-end justify-between gap-4">
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-orange-400/90">
          {eyebrow}
        </p>
        <h2 className="text-4xl font-semibold tracking-[-0.045em] text-white sm:text-[54px]">
          {title}
        </h2>
      </div>
      {right && (
        <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-white/60">
          {right}
        </span>
      )}
    </Reveal>
  );
}
