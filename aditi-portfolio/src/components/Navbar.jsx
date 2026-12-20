import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "../data/content.js";
import useActiveSection from "../hooks/useActiveSection.js";

const ids = nav.map((n) => n.id);

function Availability({ className = "" }) {
  return (
    <span className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute ${className}`}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-30" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      {site.availability}
    </span>
  );
}

export default function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-2xl tracking-tight" aria-label={`${site.name} — home`}>
          {site.logo.replace(".", "")}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-8">
          <Availability className="hidden xl:flex" />
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`py-2 text-sm transition-colors hover:text-ink ${isActive ? "text-ink" : "text-mute"}`}
                    >
                      {item.label}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-[1px] left-0 right-0 h-px bg-ink"
                        transition={{ type: "spring", stiffness: 400, damping: 36 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
          >
            <nav aria-label="Mobile" className="container-page py-6">
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                    className="border-b border-line last:border-0"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[52px] items-center justify-between font-display text-3xl ${active === item.id ? "text-accent" : "text-ink"}`}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-mute">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <Availability className="mt-6" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
