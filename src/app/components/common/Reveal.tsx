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
  accent,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <Reveal className="mb-14 text-center sm:mb-20">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-orange-300/80">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-r from-orange-300 to-pink-400 bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h2>
    </Reveal>
  );
}
