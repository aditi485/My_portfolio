import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/content.js";

function FooterLink({ href, label, icon: Icon, external = true }) {
  if (!href) return null;
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-11 w-11 items-center justify-center text-mute transition-colors hover:text-ink"
    >
      <Icon size={18} strokeWidth={1.5} />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-3xl">
            {site.logo.replace(".", "")}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-sm text-mute">Designed and developed with care.</p>
        </div>

        <div className="flex items-center gap-1">
          <FooterLink href={site.github} label="GitHub" icon={Github} />
          <FooterLink href={site.linkedin} label="LinkedIn" icon={Linkedin} />
          <FooterLink href={site.email && `mailto:${site.email}`} label="Email" icon={Mail} external={false} />
        </div>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="font-mono text-xs text-mute">
            © {new Date().getFullYear()} {site.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex min-h-[44px] items-center gap-2 text-sm transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
