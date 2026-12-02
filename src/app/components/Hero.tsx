"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import profilePic from "../assets/profilepic.png";
import { ease } from "./common/Reveal";

const roles = ["voice AI", "LLM agents", "RAG chatbots", "full-stack apps"];
const heading = "Full Stack AI Engineer who ships from".split(" ");

// Types a role, waits, deletes it, then types the next one.
function useTyping(reduce: boolean | null) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduce) {
      setText(roles[0]);
      return;
    }
    let word = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = roles[word];
      setText(current.slice(0, chars));
      if (!deleting && chars < current.length) {
        chars++;
        timer = setTimeout(tick, 70);
      } else if (!deleting) {
        deleting = true;
        timer = setTimeout(tick, 1300);
      } else if (chars > 0) {
        chars--;
        timer = setTimeout(tick, 35);
      } else {
        deleting = false;
        word = (word + 1) % roles.length;
        timer = setTimeout(tick, 250);
      }
    };
    tick();
    return () => clearTimeout(timer);
  }, [reduce]);

  return text;
}

const code: [string, string][][] = [
  [["text-purple-400", "const"], ["", " "], ["text-sky-300", "vishal"], ["", " = {"]],
  [["", "  "], ["text-sky-300", "role"], ["", ": "], ["text-orange-300", '"Full Stack AI Engineer"'], ["", ","]],
  [["", "  "], ["text-sky-300", "experience"], ["", ": "], ["text-orange-300", '"3+ years"'], ["", ","]],
  [["", "  "], ["text-sky-300", "shipping"], ["", ": ["], ["text-orange-300", '"GlimTalk"'], ["", ", "], ["text-orange-300", '"Dispatchino"'], ["", "],"]],
  [["", "  "], ["text-sky-300", "openTo"], ["", ": ["], ["text-orange-300", '"full-stack"'], ["", ", "], ["text-orange-300", '"AI"'], ["", "], "], ["text-zinc-600", "// say hi"]],
  [["", "};"]],
];

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTyping(reduce);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });
  const word = (i: number) => ({
    initial: { opacity: 0, filter: "blur(14px)", y: 14 },
    animate: { opacity: 1, filter: "blur(0px)", y: 0 },
    transition: { duration: 0.9, delay: 0.1 + i * 0.07, ease },
  });

  return (
    <section id="top" className="relative px-5 pb-10 pt-28 text-center sm:pt-36">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease }}
        className="relative mx-auto mb-7 h-28 w-28 sm:h-32 sm:w-32"
      >
        <div
          aria-hidden
          className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-orange-400 via-pink-400 to-violet-400 opacity-70 blur-lg"
        />
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/25 bg-[#140c24] bg-[radial-gradient(circle_at_50%_30%,#3b1d6e,#140c24)]"
        >
          <Image
            src={profilePic}
            alt="Vishal Juyal"
            priority
            sizes="128px"
            className="h-full w-full object-cover object-top"
          />
        </motion.div>
        <span
          aria-hidden
          className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full border-2 border-black bg-emerald-400"
        />
      </motion.div>

      <motion.div
        {...fade(0.1)}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-sm text-white/60 backdrop-blur"
      >
        &gt; building <span className="text-orange-400">{typed}</span>
        <span aria-hidden className="caret inline-block h-4 w-2 bg-orange-400" />
      </motion.div>

      <h1 className="mx-auto mt-8 max-w-5xl text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.05em] text-white sm:text-7xl lg:text-[78px]">
        {heading.map((w, i) => (
          <motion.span key={i} {...word(i)} className="mr-[0.22em] inline-block">
            {w}
          </motion.span>
        ))}
        <motion.span
          {...word(heading.length)}
          className="inline-block bg-gradient-to-r from-orange-400 via-pink-400 to-violet-400 bg-clip-text text-transparent"
        >
          first commit to production.
        </motion.span>
      </h1>

      <motion.p
        {...fade(1.1)}
        className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
      >
        3+ years building voice AI, LLM agents and web apps at Dispatchino,
        BehtarZindagi and InsuranceDekho, plus my own product, GlimTalk.
      </motion.p>

      <motion.div {...fade(1.3)} className="mt-9 flex flex-wrap justify-center gap-3.5">
        <a href="#work" className="border-beam rounded-xl px-6 py-3.5 font-semibold text-white">
          View my work →
        </a>
        <a
          href="#contact"
          className="rounded-xl bg-white px-6 py-3.5 font-semibold text-black transition-colors hover:bg-white/90"
        >
          Get in touch
        </a>
      </motion.div>

      <motion.div
        {...fade(1.5)}
        className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0e]/85 text-left shadow-2xl shadow-black/60 backdrop-blur"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 font-mono text-xs text-white/50">
          <i className="h-2.5 w-2.5 rounded-full bg-[#2a2a2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#2a2a2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#2a2a2e]" />
          <span className="ml-2">about.ts</span>
        </div>
        <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 text-zinc-300 sm:px-6 sm:text-[15px] sm:leading-8">
          {code.map((line, i) => (
            <div key={i}>
              {line.map(([cls, text], j) => (
                <span key={j} className={cls || undefined}>
                  {text}
                </span>
              ))}
              {i === code.length - 1 && (
                <span aria-hidden className="caret ml-0.5 inline-block h-[17px] w-2 translate-y-[3px] bg-zinc-300" />
              )}
            </div>
          ))}
        </pre>
      </motion.div>
    </section>
  );
}
