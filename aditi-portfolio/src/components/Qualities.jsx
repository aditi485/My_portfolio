import { qualities } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Qualities() {
  return (
    <section id="qualities" aria-labelledby="qualities-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading id="qualities-title" number="06" label="What I bring" title="Beyond writing code." />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {qualities.map((q, i) => (
            <Reveal key={q} as="li" delay={(i % 4) * 0.06} className="flex min-h-[7rem] flex-col justify-between border-t border-line py-5 pr-6">
              <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-6 font-display text-2xl leading-tight">{q}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
