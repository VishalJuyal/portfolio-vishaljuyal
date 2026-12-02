"use client";
import Image, { type StaticImageData } from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import cursor from "../assets/icon1.png";
import lightning from "../assets/icon2.png";
import profilePic from "../assets/profilepic.png";
import { ease } from "./common/Reveal";

const roles = ["voice AI", "LLM agents", "RAG chatbots", "full-stack products"];

function Line({
  text,
  className,
  delay,
}: {
  text: string;
  className: string;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden pb-2">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  );
}

function Floating({
  src,
  alt,
  className,
  delay,
}: {
  src: StaticImageData;
  alt: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      whileDrag={{ scale: 1.15, rotate: 8 }}
      className={`absolute z-10 hidden cursor-grab active:cursor-grabbing sm:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <Image src={src} alt={alt} width={110} height={110} draggable={false} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const picY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const [role, setRole] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-clip bg-[linear-gradient(to_bottom,#000,#2B1942_35%,#8F5C55_60%,#DBAF6E_80%)] pt-32 sm:pt-40"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, 50, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-[640px] h-[1300px] w-[3000px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#000_80%,#2B1942)] sm:top-[700px]"
      />

      <motion.div
        style={{ y: reduce ? 0 : textY }}
        className="relative px-4 text-center"
      >
        <motion.p
          {...fadeUp(0)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to full-stack &amp; AI roles
        </motion.p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-8xl">
          <Line text="Hi, I am" className="text-[#98B4CE]" delay={0.1} />
          <Line text="Vishal Juyal" className="text-[#E48A57]" delay={0.25} />
        </h1>

        <motion.p {...fadeUp(0.55)} className="mt-6 text-xl text-white sm:text-2xl">
          Full Stack AI Engineer building{" "}
          <span className="inline-block overflow-hidden align-top">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={roles[role]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.35, ease }}
                className="font-semibold text-orange-300"
              >
                {roles[role]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.p>

        <motion.p
          {...fadeUp(0.7)}
          className="mx-auto mt-4 max-w-xl text-base text-white/70 sm:text-lg"
        >
          3+ years shipping AI agents, voice AI and web apps, from the first
          commit to production.
        </motion.p>

        <motion.div {...fadeUp(0.85)} className="mt-9 flex justify-center gap-4">
          <motion.a
            href="#portfolio"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-white px-6 py-3 font-semibold text-black shadow-lg shadow-white/10"
          >
            See my work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
          >
            Contact me
          </motion.a>
        </motion.div>

        <Floating
          src={cursor}
          alt="cursor"
          className="left-[8%] top-[110px] lg:left-[14%]"
          delay={0}
        />
        <Floating
          src={lightning}
          alt="lightning"
          className="right-[8%] top-[110px] lg:right-[14%]"
          delay={1.2}
        />
      </motion.div>

      <motion.div
        style={{ y: reduce ? 0 : picY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease }}
        className="relative mx-auto mt-10 w-fit"
      >
        <Image src={profilePic} alt="Vishal Juyal" priority className="h-auto w-auto" />
      </motion.div>
    </section>
  );
}
