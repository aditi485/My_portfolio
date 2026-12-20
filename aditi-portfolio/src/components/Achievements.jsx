import { achievements } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section border-t border-line bg-sand">
      <div className="container-page">
        <SectionHeading id="achievements-title" number="05" label="Highlights" title="Small milestones." />

        <dl className="grid gap-px border-y border-line sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={i * 0.08} className="border-line py-10 sm:px-6 sm:first:pl-0 lg:border-l lg:first:border-l-0">
              <dd className="font-display text-6xl leading-none tracking-tight md:text-7xl">{a.value}</dd>
              <dt className="mt-4 text-sm text-mute">{a.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
