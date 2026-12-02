import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vishal-juyal-b1328a208", icon: <FaLinkedin size={22} /> },
  { label: "GitHub", href: "https://github.com/VishalJuyal", icon: <FaGithub size={22} /> },
  { label: "X", href: "https://x.com/VishalJuyal9", icon: <FaXTwitter size={22} /> },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row">
        <p className="text-lg font-bold text-white">
          Vishal Juyal<span className="text-orange-400">.</span>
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
          <a href="#top" className="text-sm transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
