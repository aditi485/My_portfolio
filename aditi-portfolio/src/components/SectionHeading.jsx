import Reveal from "./Reveal.jsx";

export default function SectionHeading({ number, label, title, id }) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span>{number}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
      >
        {title}
      </h2>
    </Reveal>
  );
}
