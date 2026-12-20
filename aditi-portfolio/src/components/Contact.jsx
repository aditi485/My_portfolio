import { useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/content.js";
import Reveal from "./Reveal.jsx";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];

function ContactLink({ href, icon: Icon, children, external = true }) {
  if (!href) return null;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex min-h-[52px] items-center justify-between border-b border-line text-base transition-colors hover:border-ink"
    >
      <span className="flex items-center gap-3">
        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        {children}
      </span>
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
      />
    </a>
  );
}

export default function Contact() {
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");
  const configured = Boolean(site.formEndpoint);

  async function onSubmit(e) {
    e.preventDefault();
    if (!configured) return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line bg-sand">
      <div className="container-page grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span>07</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h2 id="contact-title" className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Have an idea? Let's build something <span className="italic text-accent">meaningful.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              I'm always interested in connecting with people, discussing ideas, exploring opportunities, and
              collaborating on interesting projects.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 border-t border-ink">
            <ContactLink href={site.email && `mailto:${site.email}`} icon={Mail} external={false}>
              {site.email}
            </ContactLink>
            <ContactLink href={site.linkedin} icon={Linkedin}>
              LinkedIn
            </ContactLink>
            <ContactLink href={site.github} icon={Github}>
              GitHub
            </ContactLink>
          </Reveal>

          {site.resume && (
            <Reveal delay={0.15} className="mt-8">
              <a
                href={site.resume}
                download
                className="inline-flex min-h-[48px] items-center gap-2 border border-ink px-7 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                <Download size={16} aria-hidden="true" />
                Download resume
              </a>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pl-10">
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="eyebrow">
                    {f.label}
                  </label>
                  <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} required className="field" />
                </div>
              ))}
            </div>
            <div>
              <label htmlFor="subject" className="eyebrow">
                Subject
              </label>
              <input id="subject" name="subject" type="text" autoComplete="off" required className="field" />
            </div>
            <div>
              <label htmlFor="message" className="eyebrow">
                Message
              </label>
              <textarea id="message" name="message" rows={5} required className="field resize-none" />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={!configured || status === "sending"}
                className="inline-flex min-h-[48px] items-center gap-2 bg-ink px-8 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-ink"
              >
                {status === "sending" ? "Sending…" : "Send Message"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              <p role="status" aria-live="polite" className="text-sm text-mute">
                {!configured && "The form isn't connected to a service yet. "}
                {!configured && site.email && (
                  <>
                    Please email{" "}
                    <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
                      {site.email}
                    </a>{" "}
                    directly.
                  </>
                )}
                {status === "sent" && "Thank you — your message has been sent."}
                {status === "error" && "Something went wrong while sending. Please try again."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
