"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Forminit } from "forminit";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";
import { Reveal, SectionTitle } from "./common/Reveal";

const EMAIL = "vishaljuyal237@gmail.com";

// Forminit form: inputs are named fi-{type}-{name}. Rules: https://forminit.com/setup.md
const FORM_ID = "s89qhkbdwzk";
// Keys are Forminit's field names: sender.<name> for fi-sender-*, else the {name} of fi-{type}-{name}.
const FIELD_ERRORS: Record<string, string> = {
  "sender.firstName": "Please use only letters, spaces, hyphens, apostrophes and periods.",
  "sender.lastName": "Please use only letters, spaces, hyphens, apostrophes and periods.",
  "sender.email": "Please enter a valid email address.",
};
// Forminit names the failing field in error.fieldName or, today, as the first quoted word of error.message
function errorText(error?: { error?: string; fieldName?: string; message?: string }): string {
  const field = error?.fieldName ?? /['"]([^'"]+)['"]/.exec(error?.message ?? "")?.[1];
  if (field && FIELD_ERRORS[field]) return FIELD_ERRORS[field];
  if (error?.error === "TOO_MANY_REQUESTS") return "Please wait a few seconds and try again.";
  return "Something went wrong. Please try again.";
}
const forminit = new Forminit();

const channels: { icon: ReactNode; label: string; href: string }[] = [
  { icon: <FiMail />, label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <FiPhone />, label: "+91 9871560356", href: "tel:+919871560356" },
  { icon: <FaLinkedin />, label: "LinkedIn", href: "https://www.linkedin.com/in/vishal-juyal-b1328a208" },
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/VishalJuyal" },
];

const field =
  "w-full rounded-xl border border-white/10 bg-black/60 p-3 text-white placeholder-white/40 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30";

type Status = { state: "idle" | "sent" | "error"; note?: string };

export default function Contact() {
  const [preference, setPreference] = useState("");
  const sendingRef = useRef(false); // synchronous guard against double submits
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget; // capture before any await
    const fd = new FormData(form);
    // curly apostrophes in sender names reject the submission
    for (const k of ["fi-sender-firstName", "fi-sender-lastName"]) {
      const v = fd.get(k);
      if (typeof v === "string") fd.set(k, v.replace(/[‘’]/g, "'"));
    }
    sendingRef.current = true;
    setSending(true);
    setStatus({ state: "idle" });
    try {
      const { data, error } = await forminit.submit(FORM_ID, fd);
      if (error || typeof data?.hashId !== "string") {
        console.error("Forminit:", error ?? data);
        setStatus({ state: "error", note: errorText(error) });
        return;
      }
      form.reset();
      setPreference("");
      setStatus({ state: "sent" });
    } catch (err) {
      console.error("Forminit:", err);
      setStatus({ state: "error", note: "Something went wrong. Please try again." });
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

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
          <form onSubmit={send} className="space-y-4 rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={field} placeholder="First Name" aria-label="First name" name="fi-sender-firstName" required />
              <input className={field} placeholder="Last Name" aria-label="Last name" name="fi-sender-lastName" required />
              <input className={field} placeholder="Email" aria-label="Email" name="fi-sender-email" type="email" required />
              <select
                className={field}
                aria-label="Preference"
                name="fi-select-preference"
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
              name="fi-text-message"
              rows={5}
              required
            />
            {/* Forminit's honeypot: people never see it, bots fill it. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-xl bg-white py-3 text-lg font-semibold text-black transition-colors hover:bg-white/90 disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send Message"}
            </button>
            <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
              {status.state === "sent" && (
                <span className="text-emerald-400">Thanks! Your message was sent. I&apos;ll reply soon.</span>
              )}
              {status.state === "error" && (
                <span className="text-red-400">
                  {status.note} You can also email me at {EMAIL}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
