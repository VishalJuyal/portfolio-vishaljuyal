"use client";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { ease } from "./common/Reveal";

const links = [
  { title: "Work", href: "#work" },
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          solid || open
            ? "border-white/10 bg-black/70 backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:h-20">
          <a href="#top" className="font-mono text-sm font-medium text-white">
            ~/vishal<span className="text-orange-400">_</span>
          </a>
          <ul className="hidden items-center gap-8 text-sm md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="border-beam hidden rounded-lg px-4 py-2 text-sm font-semibold text-white md:inline-block"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-lg border border-white/15 p-2 text-white/80 md:hidden"
          >
            {open ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex h-full flex-col items-center justify-center gap-8">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.08, ease }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-semibold tracking-tight text-white"
                  >
                    {link.title}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
