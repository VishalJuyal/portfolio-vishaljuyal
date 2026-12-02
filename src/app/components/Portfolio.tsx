"use client";
import Image, { type StaticImageData } from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import glimAbc from "../assets/glimtalk-abc.webp";
import glimTutor from "../assets/glimtalk-tutor.webp";
import glimHindi from "../assets/glimtalk-hindi.webp";
import dispatchino from "../assets/dispatchino.jpg";
import agritech from "../assets/agritech.jpg";
import assimilate from "../assets/projectAssimilate.png";
import { Reveal, SectionTitle } from "./common/Reveal";

type Featured = {
  no: string;
  when: string;
  title: string;
  desc: string;
  points: string[];
  stats: [string, string][];
  tags: string[];
  link: string;
  phones?: StaticImageData[];
  shot?: StaticImageData;
};

const featured: Featured[] = [
  {
    no: "01 / GlimTalk",
    when: "Solo product · 2026",
    title: "AI English tutor",
    desc: "An English-learning SaaS I designed, built and launched on my own, taking learners from the alphabet to B1.",
    points: [
      "50+ lessons, explained in Hindi, French or Spanish",
      "Glim, an LLM tutor that role-plays real-life conversations and corrects grammar",
      "Speech recognition, text-to-speech and an AI voice chat after lessons",
      "Streaks, paid plans with Polar and Razorpay (UPI), and PostHog analytics",
      "LLM fallback across several providers, so the tutor stays up",
    ],
    stats: [
      ["50+", "lessons"],
      ["3", "helper languages"],
      ["Live", "glimtalk.com"],
    ],
    tags: ["React", "TypeScript", "Express", "Turso", "Clerk", "PostHog"],
    link: "https://glimtalk.com",
    phones: [glimAbc, glimTutor, glimHindi],
  },
  {
    no: "02 / Dispatchino",
    when: "Software Engineer (AI) · 2026",
    title: "Voice AI for freight dispatch",
    desc: "An AI-powered dispatch platform where dispatchers manage broker calls, rate negotiations and load booking, with AI on the phone and over SMS.",
    points: [
      "Low-latency voice AI for broker calls, with live handover to a dispatcher by call merging",
      "AI SMS orchestrator on the AI SDK: context-aware prompts plus tool calls for follow-ups",
      "Shared call memory that keeps transcripts and outcomes from AI and manual calls",
      "Human-in-the-loop controls to watch, guide, override or take over a live AI call",
      "Chrome extension that brings calling and load details into dispatchers' tools",
    ],
    stats: [
      ["420 ms", "p50 reply"],
      ["Live", "human takeover"],
      ["Voice + SMS", "AI agents"],
    ],
    tags: ["React", "TypeScript", "Convex", "AI SDK", "LiveKit", "Telnyx"],
    link: "https://www.dispatchino.com",
    shot: dispatchino,
  },
];

type More = {
  meta: string;
  title: string;
  desc: string;
  tags: string[];
  link?: string;
  image?: StaticImageData;
};

const more: More[] = [
  {
    meta: "BehtarZindagi · 2025",
    title: "AgriTech RAG chatbot",
    desc: "Agentic RAG chatbot for farming and tractor questions. Scraping and OCR pipelines feed its knowledge base, next to a tractor resale-price tool and an analytics dashboard.",
    tags: ["LangChain", "Next.js", "PostgreSQL", "AWS"],
    image: agritech,
  },
  {
    meta: "InsuranceDekho · 2023–24",
    title: "Hospicash insurance",
    desc: "Built the Hospicash product end to end, including claim management. Also moved the motor-policy journey from PHP to Next.js and led a platform revamp that helped lift web traffic 30%.",
    tags: ["React", "Node.js", "TypeScript", "MongoDB"],
    link: "https://www.insurancedekho.com/health-insurance/hospital-cash",
  },
  {
    meta: "Assimilate",
    title: "Crypto analytics + AI chatbot",
    desc: "Mindshare, market cap, holder distribution, sentiment and live prices, with an LLM chatbot that answers questions about the coin.",
    tags: ["Vue.js", "Node.js", "PostgreSQL", "AWS"],
    link: "https://assimilate.cc/",
    image: assimilate,
  },
];

const tag = "rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-xs text-white/75";

function Phones({ images, title }: { images: StaticImageData[]; title: string }) {
  const place = [
    "bottom-[-70px] w-[150px] sm:w-[180px] -translate-x-[140%] -rotate-[10deg] group-hover:-translate-x-[150%] group-hover:-rotate-[13deg]",
    "z-10 bottom-[-30px] w-[170px] sm:w-[200px] -translate-x-1/2 group-hover:-translate-y-2",
    "bottom-[-70px] w-[150px] sm:w-[180px] translate-x-[40%] rotate-[10deg] group-hover:translate-x-[50%] group-hover:rotate-[13deg]",
  ];
  return (
    <div className="relative h-[360px] overflow-hidden border-t border-white/10 bg-[#0a0812] bg-[radial-gradient(70%_70%_at_50%_100%,rgba(167,139,250,0.4),transparent)] md:h-auto md:border-l md:border-t-0">
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt={`${title} app screen ${i + 1}`}
          sizes="200px"
          className={`absolute left-1/2 h-auto rounded-3xl border-[6px] border-[#111] shadow-2xl shadow-black/60 transition-transform duration-700 ${place[i]}`}
        />
      ))}
    </div>
  );
}

function FeaturedCard({
  project,
  index,
  cardRef,
}: {
  project: Featured;
  index: number;
  cardRef: (el: HTMLElement | null) => void;
}) {
  return (
    <article
      ref={cardRef}
      style={{ top: 90 + index * 24, transformOrigin: "top center" }}
      className="group relative mb-12 grid overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#0e0e12] to-[#060608] shadow-[0_-30px_80px_rgba(0,0,0,0.7)] md:sticky md:min-h-[620px] md:grid-cols-[1.05fr_1fr]"
    >
      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex justify-between gap-3 font-mono text-xs uppercase tracking-[0.12em]">
          <span className="text-orange-400">{project.no}</span>
          <span className="text-white/50">{project.when}</span>
        </div>
        <h3 className="mt-3.5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-[40px]">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-white/60">{project.desc}</p>
        <ul className="mt-4 grid gap-2.5">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-[14.5px] leading-relaxed text-white/80">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-sm bg-orange-400 shadow-[0_0_10px_#fb923c]" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {project.stats.map(([big, small]) => (
            <div key={small} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <b className="block text-lg tracking-tight text-white">{big}</b>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/50">
                {small}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className={tag}>
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-1 border-b border-white/30 pb-0.5 text-sm font-semibold text-white transition-colors hover:border-orange-400 hover:text-orange-400"
          >
            Visit <FiArrowUpRight />
          </a>
        </div>
      </div>
      {project.phones ? (
        <Phones images={project.phones} title={project.title} />
      ) : (
        project.shot && (
          <div className="relative overflow-hidden border-t border-white/10 bg-[#0e0907] bg-[radial-gradient(70%_70%_at_60%_100%,rgba(251,146,60,0.3),transparent)] pl-8 pt-8 sm:pl-11 sm:pt-11 md:border-l md:border-t-0">
            <Image
              src={project.shot}
              alt={`${project.title} website`}
              sizes="(max-width: 768px) 130vw, 700px"
              className="h-auto w-[130%] max-w-none rounded-tl-xl border border-white/10 transition-transform duration-700 group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
            />
          </div>
        )
      )}
    </article>
  );
}

function ClaimSteps() {
  const steps = ["Policy bought", "Claim filed", "Claim approved"];
  return (
    <div className="flex h-full flex-col justify-center gap-3 bg-[#070b10] bg-[radial-gradient(80%_90%_at_80%_100%,rgba(56,189,248,0.18),transparent)] p-6">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-3 text-sm text-white/80">
          <span
            className={`grid h-[22px] w-[22px] place-items-center rounded-full border border-sky-400/40 bg-sky-400/15 text-[11px] text-sky-300 ${
              i === steps.length - 1 ? "claim-ring" : ""
            }`}
          >
            {i === steps.length - 1 ? "●" : "✓"}
          </span>
          {step}
        </div>
      ))}
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className="claim-fill block h-full w-[8%] rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
      </div>
    </div>
  );
}

// Moves a soft orange light under the mouse.
function glow(e: MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}

function MoreCard({ project }: { project: More }) {
  const body: ReactNode = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, -20%), rgba(251, 146, 60, 0.14), transparent 45%)",
        }}
      />
      <div className="relative h-[210px] overflow-hidden border-b border-white/10">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <ClaimSteps />
        )}
      </div>
      <div className="p-6">
        <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-orange-400">{project.meta}</p>
        <h4 className="mt-2.5 flex items-center gap-1.5 text-[22px] font-semibold tracking-[-0.02em] text-white">
          {project.title}
          {project.link && <FiArrowUpRight className="text-white/40 transition-colors group-hover:text-orange-400" />}
        </h4>
        <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{project.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className={tag}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
  const card =
    "group relative block overflow-hidden rounded-[22px] border border-white/10 bg-[#0b0b0e] transition duration-500 hover:-translate-y-1.5 hover:border-orange-400/45";

  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" onMouseMove={glow} className={card}>
      {body}
    </a>
  ) : (
    <div onMouseMove={glow} className={card}>
      {body}
    </div>
  );
}

export default function Portfolio() {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();

  // Each card shrinks and dims as the next one slides over it (desktop only).
  useEffect(() => {
    if (reduce) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const update = () => {
      const list = cards.current.filter((c): c is HTMLElement => !!c);
      list.forEach((card, i) => {
        const next = list[i + 1];
        if (!next || !wide.matches) {
          card.style.transform = "";
          card.style.filter = "";
          return;
        }
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const p = Math.min(Math.max((a.bottom - b.top) / a.height, 0), 1);
        card.style.transform = `scale(${1 - p * 0.06})`;
        card.style.filter = `brightness(${1 - p * 0.45})`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduce]);

  return (
    <section id="work" className="relative mx-auto max-w-[1180px] scroll-mt-24 px-5 pb-16 pt-24 sm:pt-36">
      <SectionTitle eyebrow="// work" title="Featured work" right="scroll ↓" />
      {featured.map((project, i) => (
        <FeaturedCard
          key={project.title}
          project={project}
          index={i}
          cardRef={(el) => {
            cards.current[i] = el;
          }}
        />
      ))}

      <div className="mt-24">
        <SectionTitle eyebrow="// more" title="More projects" right={`(0${more.length})`} />
        <div className="grid gap-5 md:grid-cols-3">
          {more.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.1}>
              <MoreCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
