import { about } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line bg-sand">
      <div className="container-page">
        <SectionHeading id="about-title" number="01" label="About" title="A little about me." />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06} as="p" className={i === 0 ? "font-display text-2xl leading-snug md:text-3xl" : "text-mute"}>
                {p}
              </Reveal>
            ))}
          </div>

          <dl className="lg:col-span-5">
            {about.facts.map((f, i) => (
              <Reveal key={f.label} delay={0.1 + i * 0.08} className="border-t border-line py-6 first:border-t-ink">
                <dt className="eyebrow mb-2">{f.label}</dt>
                <dd className="text-base leading-relaxed">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
