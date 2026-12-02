"use client";
import Image, { type StaticImageData } from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import glimAbc from "../assets/glimtalk-abc.webp";
import glimTutor from "../assets/glimtalk-tutor.webp";
import glimHindi from "../assets/glimtalk-hindi.webp";
import dispatchino from "../assets/dispatchino.jpg";
import assimilate from "../assets/projectAssimilate.png";
import simCore from "../assets/simCore.png";
import chatbot from "../assets/chatbot.png";
import sentiment from "../assets/sentiment.png";
import simGraphs from "../assets/simGraphs.png";
import asmNews from "../assets/asmNews.png";
import asmNews2 from "../assets/asmNews2.png";
import { SectionTitle, ease } from "./common/Reveal";

type Project = {
  title: string;
  role: string;
  desc: string;
  points: string[];
  stack: string[];
  link: string;
  phones?: StaticImageData[];
  shots?: StaticImageData[];
};

const projects: Project[] = [
  {
    title: "GlimTalk",
    role: "AI English tutor · built and launched solo",
    desc: "An English-learning app that teaches from the alphabet to B1, with help in Hindi, French or Spanish, and Glim, an AI tutor that role-plays real-life conversations and corrects your grammar.",
    points: [
      "Speech recognition, natural text-to-speech and an AI voice chat after lessons",
      "Paid plans with Polar and Razorpay (UPI), streaks and PostHog analytics",
      "LLM fallback across several providers, so the tutor stays up",
    ],
    stack: ["React", "TypeScript", "Express", "Turso", "Clerk", "Polar", "Razorpay", "PostHog"],
    link: "https://glimtalk.com",
    phones: [glimAbc, glimTutor, glimHindi],
  },
  {
    title: "Dispatchino",
    role: "Voice AI for freight dispatch · Software Engineer (AI)",
    desc: "Voice AI that answers 420 ms after the caller stops talking (p50). Freight dispatchers use it for broker calls, rate negotiation and load booking.",
    points: [
      "Low-latency AI voice calls with live handover to a human dispatcher",
      "AI SMS agent with tool calls, and shared memory across AI and manual calls",
      "Chrome extension that brings calling and load details into dispatchers' workflow",
    ],
    stack: ["React", "TypeScript", "TanStack", "Convex", "AI SDK", "LiveKit", "Telnyx"],
    link: "https://www.dispatchino.com",
    shots: [dispatchino],
  },
  {
    title: "Assimilate Crypto Platform",
    role: "Analytics and AI chatbot for the Assimilate coin",
    desc: "A full-stack platform showing mindshare, market cap, holder distribution, sentiment ratings and real-time prices, with an LLM chatbot that answers questions about the coin.",
    points: [
      "Node.js, PostgreSQL and Prisma backend with Ethers.js blockchain data",
      "Vue.js frontend with real-time charts",
      "Deployed on AWS for scale and reliability",
    ],
    stack: ["Vue.js", "TailwindCSS", "Node.js", "PostgreSQL", "Prisma", "Web3", "AWS"],
    link: "https://assimilate.cc/",
    shots: [assimilate, simCore, chatbot, sentiment, simGraphs],
  },
  {
    title: "Assimilate News",
    role: "Real-time news for the Assimilate ecosystem",
    desc: "A news platform with real-time updates, articles and community insights about the coin's ecosystem.",
    points: [
      "Minimal, readable React UI with dynamic content",
      "Node.js and PostgreSQL backend for fast content delivery",
      "PostHog analytics on visits and engagement; deployed on AWS",
    ],
    stack: ["React", "TailwindCSS", "Redux", "Node.js", "PostgreSQL", "LLM", "AWS"],
    link: "https://assimilate.news/",
    shots: [asmNews, asmNews2],
  },
];

const fan = [
  { x: "-58%", rotate: -9, y: 18, z: 0 },
  { x: "0%", rotate: 0, y: -12, z: 10 },
  { x: "58%", rotate: 9, y: 18, z: 0 },
];

function PhoneStack({ images, title }: { images: StaticImageData[]; title: string }) {
  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-[560px] items-center justify-center sm:h-[520px]">
      <div aria-hidden className="absolute inset-12 rounded-full bg-purple-600/30 blur-3xl" />
      {images.map((img, i) => (
        <motion.div
          key={i}
          className="absolute w-[40%] max-w-[210px]"
          style={{ zIndex: fan[i].z }}
          initial={{ x: "0%", rotate: 0, y: 60, opacity: 0 }}
          whileInView={{ x: fan[i].x, rotate: fan[i].rotate, y: fan[i].y, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.15 + i * 0.1, ease }}
        >
          <motion.div
            animate={{ y: [0, i === 1 ? -12 : -6, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
            className="overflow-hidden rounded-[1.8rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-2xl shadow-black/60 ring-1 ring-white/10"
          >
            <Image
              src={img}
              alt={`${title} app screen ${i + 1}`}
              sizes="210px"
              className="h-auto w-full"
            />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

function BrowserFrame({
  images,
  title,
  link,
}: {
  images: StaticImageData[];
  title: string;
  link: string;
}) {
  const [index, setIndex] = useState(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 150, damping: 18 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 3200);
    return () => clearInterval(id);
  }, [images.length]);

  function tilt(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const box = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 10);
    tiltX.set(-((e.clientY - box.top) / box.height - 0.5) * 10);
  }

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        onMouseMove={tilt}
        onMouseLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
        style={{ rotateX, rotateY }}
        className="overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl shadow-purple-950/60"
      >
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
          <span className="ml-3 truncate rounded-md bg-black/40 px-3 py-1 font-mono text-xs text-white/50">
            {new URL(link).host}
          </span>
        </div>
        <div className="relative aspect-video">
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <Image
                src={images[index]}
                alt={`${title} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 580px"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      {images.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show ${title} screenshot ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-orange-400" : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const flip = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center gap-12 md:gap-16 ${
        flip ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <motion.div
        className="w-full md:w-1/2"
        initial={{ opacity: 0, x: flip ? 60 : -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease }}
      >
        <p className="font-mono text-sm text-orange-300/80">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{project.title}</h3>
        <p className="mt-1 text-white/60">{project.role}</p>
        <p className="mt-5 text-white/80 sm:text-lg">{project.desc}</p>
        <ul className="mt-5 space-y-2">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-white/70">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
              {point}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech, i) => (
            <motion.li
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.04, ease }}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-orange-200"
            >
              {tech}
            </motion.li>
          ))}
        </ul>
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-black"
        >
          Visit site
          <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>
      </motion.div>

      <motion.div style={{ y: reduce ? 0 : y }} className="w-full md:w-1/2">
        {project.phones ? (
          <PhoneStack images={project.phones} title={project.title} />
        ) : (
          <BrowserFrame images={project.shots ?? []} title={project.title} link={project.link} />
        )}
      </motion.div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 overflow-x-clip bg-gradient-to-b from-black via-[#140a24] to-[#381a5f] px-5 py-24 text-white sm:py-32"
    >
      <SectionTitle eyebrow="Selected work" title="Things I've" accent="built" />
      <div className="mx-auto max-w-6xl space-y-28 sm:space-y-36">
        {projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
