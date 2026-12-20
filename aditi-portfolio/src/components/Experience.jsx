import { timeline } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading id="experience-title" number="04" label="Experience" title="My journey so far." />

        <ol className="relative max-w-3xl">
          <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line" aria-hidden="true" />
          {timeline.map((item, i) => (
            <Reveal key={`${item.period}-${item.title}`} as="li" delay={i * 0.08} className="relative grid gap-2 pb-12 pl-10 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <span
                className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-ink bg-paper"
                aria-hidden="true"
              />
              <p className="eyebrow pt-1">{item.period}</p>
              <div>
                <h3 className="font-display text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-mute">{item.place}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
