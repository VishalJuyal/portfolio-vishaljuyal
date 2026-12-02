import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vishal-juyal-b1328a208", icon: <FaLinkedin size={20} /> },
  { label: "GitHub", href: "https://github.com/VishalJuyal", icon: <FaGithub size={20} /> },
  { label: "X", href: "https://x.com/VishalJuyal9", icon: <FaXTwitter size={20} /> },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 text-white/60">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row">
        <p className="font-mono text-sm text-white">
          ~/vishal<span className="text-orange-400">_</span>
        </p>
        <div className="flex items-center gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition duration-300 hover:-translate-y-0.5 hover:text-white"
            >
              {s.icon}
            </a>
          ))}
          <a href="#top" className="font-mono text-xs transition-colors hover:text-white">
            back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
