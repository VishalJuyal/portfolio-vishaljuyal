import { Reveal, SectionTitle } from "./common/Reveal";

const cards = [
  {
    title: "Experience",
    text: "3+ years of industry experience building scalable products at Dispatchino, BehtarZindagi, InsuranceDekho, and Assimilate.",
  },
  {
    title: "Problem-Solving",
    text: "I debug problems end-to-end, whether it’s scaling a RAG chatbot, tuning SQL/Python pipelines, or optimizing UX flows for better engagement.",
  },
  {
    title: "Education",
    text: "B.Tech in Computer Science from Maharshi Dayanand University, grounded in algorithms, software engineering, and data analytics.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1180px] scroll-mt-24 px-5 py-20 sm:py-28">
      <SectionTitle eyebrow="// about" title="About me" />
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.1}>
            <div className="h-full rounded-[22px] border border-white/10 bg-[#0b0b0e] p-7 transition-colors duration-300 hover:border-orange-400/45">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-orange-400">
                {String(i + 1).padStart(2, "0")} / {card.title}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/75">{card.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
