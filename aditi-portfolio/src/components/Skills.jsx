import { Braces, Database, Layout, Wrench } from "lucide-react";
import { skills } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const icons = { Layout, Braces, Database, Wrench };

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading id="skills-title" number="02" label="Skills" title="Tools I work with." />

        <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => {
            const Icon = icons[group.icon] || Layout;
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <div className="flex items-center gap-3 border-b border-ink pb-4">
                  <Icon size={18} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                  <h3 className="text-sm font-medium">{group.title}</h3>
                </div>
                <ul>
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-line py-3 text-mute transition-colors hover:text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
