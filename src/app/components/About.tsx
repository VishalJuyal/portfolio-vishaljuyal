"use client";
import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import book from "../assets/book.png";
import pc from "../assets/pc.png";
import card from "../assets/card.png";
import { SectionTitle, ease } from "./common/Reveal";

const cards: { title: string; text: string; img: StaticImageData; wide: boolean }[] = [
  {
    title: "Education",
    img: book,
    wide: true,
    text: "B.Tech in Computer Science from Maharshi Dayanand University, grounded in algorithms, software engineering, and data analytics, fueling a blend of solid fundamentals and modern product thinking.",
  },
  {
    title: "Problem-Solving",
    img: pc,
    wide: false,
    text: "I debug problems end-to-end, whether it’s scaling a RAG chatbot, tuning SQL/Python pipelines, or optimizing UX flows for better engagement.",
  },
  {
    title: "Experience",
    img: card,
    wide: false,
    text: "3+ years of industry experience building scalable products at Dispatchino, BehtarZindagi, InsuranceDekho, and Assimilate.",
  },
  {
    title: "Technical Skills",
    img: pc,
    wide: true,
    text: "Full-stack + AI toolkit: LLM agents, voice AI, React, Next.js, TypeScript, Tailwind, Node.js, Express, NestJS, Python/FastAPI, LangChain, SQL, MongoDB, PostgreSQL, Prisma, AWS, Docker, and vector DBs such as FAISS.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-black px-5 py-24 sm:py-32">
      <SectionTitle eyebrow="Who I am" title="About" accent="me" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-8">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease }}
            whileHover={{ y: -6 }}
            className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-lg ${
              c.wide ? "sm:col-span-5" : "sm:col-span-3"
            }`}
          >
            <div className="animate-gradient-xy absolute inset-0 bg-gradient-to-r from-orange-400 via-purple-700 to-orange-800 opacity-20 transition-opacity duration-500 group-hover:opacity-40" />
            <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <Image
                src={c.img}
                alt=""
                className="h-24 w-24 shrink-0 object-contain transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-28 sm:w-28"
              />
              <div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">{c.title}</h3>
                <p className="mt-2 text-white/75 sm:text-lg">{c.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
