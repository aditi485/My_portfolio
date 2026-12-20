import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

function Preview({ project, index }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="group relative aspect-[4/3] overflow-hidden border border-line bg-sand">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        // No screenshot yet: a typographic tile keeps the layout intact without faking a UI.
        <div className="flex h-full w-full flex-col justify-between p-8 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          <span className="eyebrow">Preview</span>
          <span className="font-display text-[8rem] leading-none text-line md:text-[10rem]" aria-hidden="true">
            {number}
          </span>
          <span className="font-mono text-xs text-mute">
            {project.status === "live" ? "Screenshot to be added" : "In progress"}
          </span>
        </div>
      )}
    </div>
  );
}

function LinkItem({ href, children }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex min-h-[44px] items-center gap-1 border-b border-ink text-sm font-medium transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <ArrowUpRight
        size={14}
        aria-hidden="true"
        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </a>
  );
}

function Project({ project, index }) {
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");
  const hasLinks = project.github || project.demo;

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <Preview project={project} index={index} />
      </Reveal>

      <Reveal delay={0.1} className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <p className="eyebrow mb-4">
          Project {number}
          {project.role && <span> — {project.role}</span>}
        </p>
        <h3 className="font-display text-4xl leading-tight md:text-5xl">{project.title}</h3>
        <p className="mt-5 leading-relaxed text-mute">{project.description}</p>

        {project.tech.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-ink" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="border-b border-line pb-0.5">
                {t}
              </li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className="mt-8 flex flex-wrap gap-x-8">
            <LinkItem href={project.github}>GitHub</LinkItem>
            <LinkItem href={project.demo}>Live demo</LinkItem>
          </div>
        )}
      </Reveal>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-line bg-sand">
      <div className="container-page">
        <SectionHeading id="projects-title" number="03" label="Projects" title="Selected Work." />
        <div className="space-y-24 md:space-y-32">
          {projects.map((p, i) => (
            <Project key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
