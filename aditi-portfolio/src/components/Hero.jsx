import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../data/content.js";

const headline = "Building thoughtful digital experiences through clean code and purposeful design.";
const words = headline.split(" ");
// Words rendered in italic accent for typographic contrast.
const emphasis = new Set(["thoughtful", "purposeful"]);

const ease = [0.22, 1, 0.36, 1];

function Geometry() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 text-line md:block lg:-right-20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="300" cy="300" r="290" />
      <circle cx="300" cy="300" r="210" />
      <circle cx="300" cy="300" r="130" />
      <line x1="300" y1="0" x2="300" y2="600" />
      <line x1="0" y1="300" x2="600" y2="300" />
      <circle cx="300" cy="10" r="4" fill="#4F5D2F" stroke="none" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <Geometry />
      <div className="container-page relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-10 pt-16 md:pt-24">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow mb-8"
          >
            Hello, I'm {site.name}
          </motion.p>

          <h1
            id="hero-title"
            className="max-w-4xl font-display text-[2.75rem] leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className={`inline-block ${emphasis.has(word.replace(/[^a-z]/gi, "")) ? "italic text-accent" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.05 }}
                >
                  {word}
                </motion.span>
                {i < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.9 }}
            className="mt-10 max-w-xl text-base leading-relaxed text-mute md:text-lg"
          >
            I'm a frontend developer passionate about building responsive, accessible, and user-focused web
            experiences. I enjoy transforming ideas into elegant interfaces while continuously exploring modern web
            technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.05 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-[48px] items-center gap-2 bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              Explore My Work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-[48px] items-center gap-2 border border-ink px-7 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
            >
              Let's Connect
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-20 grid gap-8 border-t border-line pt-6 sm:grid-cols-3"
        >
          <dl className="contents">
            <div>
              <dt className="eyebrow mb-1">Location</dt>
              <dd className="text-sm">{site.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Current role</dt>
              <dd className="text-sm">{site.role}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Status</dt>
              <dd className="flex items-center gap-2 text-sm">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {site.availability}
              </dd>
            </div>
          </dl>
        </motion.div>

        <a
          href="#about"
          aria-label="Scroll to about section"
          className="absolute bottom-10 right-6 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors hover:text-ink md:flex md:right-10"
        >
          Scroll
          <span className="h-px w-10 bg-current" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
