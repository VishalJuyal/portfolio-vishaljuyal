"use client";
import { useState, type ReactNode } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";
import { Reveal, SectionTitle } from "./common/Reveal";

const channels: { icon: ReactNode; label: string; href: string }[] = [
  { icon: <FiMail />, label: "vishaljuyal237@gmail.com", href: "mailto:vishaljuyal237@gmail.com" },
  { icon: <FiPhone />, label: "+91 9871560356", href: "tel:+919871560356" },
  { icon: <FaLinkedin />, label: "LinkedIn", href: "https://www.linkedin.com/in/vishal-juyal-b1328a208" },
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/VishalJuyal" },
];

const field =
  "w-full rounded-xl border border-white/10 bg-black/60 p-3 text-white placeholder-white/40 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30";

export default function Contact() {
  const [preference, setPreference] = useState("");

  return (
    <section id="contact" className="relative mx-auto max-w-[1180px] scroll-mt-24 px-5 pb-28 pt-20 sm:pt-28">
      <SectionTitle eyebrow="// contact" title="Let's build something" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-white/65">
            Open to full-stack and AI engineering roles. Send me a message and
            let&apos;s schedule a call, or reach me directly:
          </p>
          <ul className="mt-7 space-y-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0b0b0e] p-4 transition-colors hover:border-orange-400/45"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-500/10 text-xl text-orange-400">
                    {c.icon}
                  </span>
                  <span className="flex-1 break-all font-mono text-sm text-white/85">{c.label}</span>
                  <FiArrowUpRight className="text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-400" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            action="https://getform.io/f/bmddxera"
            method="POST"
            className="space-y-4 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={field} placeholder="First Name" aria-label="First name" name="first_name" required />
              <input className={field} placeholder="Last Name" aria-label="Last name" name="last_name" required />
              <input className={field} placeholder="Email" aria-label="Email" name="email" type="email" required />
              <select
                className={field}
                aria-label="Preference"
                name="preference"
                value={preference}
                onChange={(e) => setPreference(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select a preference
                </option>
                <option value="call">Schedule a Call</option>
                <option value="email">Email</option>
              </select>
            </div>
            <textarea
              className={field}
              placeholder="Your Message"
              aria-label="Message"
              name="message"
              rows={5}
              required
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-white py-3 text-lg font-semibold text-black transition-colors hover:bg-white/90"
            >
              Send Message
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
