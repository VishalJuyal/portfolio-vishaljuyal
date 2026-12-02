"use client";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Visitors whose device asks for less motion get instant transitions instead.
export default function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
