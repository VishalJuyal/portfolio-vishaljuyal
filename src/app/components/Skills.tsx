import type { ReactNode } from "react";
import {
  FaAws,
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJsSquare,
  FaMicrophone,
  FaReact,
} from "react-icons/fa";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiLangchain,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";
import { SectionTitle } from "./common/Reveal";

type Skill = { icon: ReactNode; label: string };

const build: Skill[] = [
  { icon: <FaReact />, label: "React" },
  { icon: <SiNextdotjs />, label: "Next.js" },
  { icon: <SiTypescript />, label: "TypeScript" },
  { icon: <FaJsSquare />, label: "JavaScript" },
  { icon: <SiTailwindcss />, label: "Tailwind CSS" },
  { icon: <SiRedux />, label: "Redux" },
  { icon: <FaHtml5 />, label: "HTML" },
  { icon: <FaCss3Alt />, label: "CSS" },
  { icon: <SiNodedotjs />, label: "Node.js" },
  { icon: <SiExpress />, label: "Express.js" },
  { icon: <SiNestjs />, label: "NestJS" },
];

const dataAndAi: Skill[] = [
  { icon: <GiArtificialIntelligence />, label: "LLM agents" },
  { icon: <FaMicrophone />, label: "Voice AI" },
  { icon: <SiLangchain />, label: "LangChain" },
  { icon: <SiPython />, label: "Python" },
  { icon: <SiFastapi />, label: "FastAPI" },
  { icon: <SiPostgresql />, label: "PostgreSQL" },
  { icon: <SiMongodb />, label: "MongoDB" },
  { icon: <FaDatabase />, label: "SQL" },
  { icon: <SiPrisma />, label: "Prisma ORM" },
  { icon: <FaAws />, label: "AWS" },
  { icon: <SiDocker />, label: "Docker" },
];

// Two identical lists slide left together, so the row loops without a seam.
function Marquee({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
            reverse ? "[animation-direction:reverse]" : ""
          } ${
            copy === 1
              ? "motion-reduce:hidden"
              : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"
          }`}
        >
          {items.map((skill) => (
            <li
              key={skill.label}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-sm text-white/80 transition-colors hover:border-orange-400/60 hover:text-white"
            >
              <span className="text-lg text-orange-400">{skill.icon}</span>
              <span className="whitespace-nowrap">{skill.label}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-5">
        <SectionTitle eyebrow="// skills" title="Toolbox" />
      </div>
      <div className="space-y-4">
        <Marquee items={build} />
        <Marquee items={dataAndAi} reverse />
      </div>
    </section>
  );
}
