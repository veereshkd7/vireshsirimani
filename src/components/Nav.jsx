import { useState } from "react";
import { FileText, Menu, X } from "lucide-react";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export default function Nav({ onOpenCv }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#about"
          className="font-mono text-xs tracking-[0.18em] uppercase text-ink hover:text-accent transition-colors flex items-center gap-2"
        >
          <span className="font-medium">VIRESH SIRIMANI</span>
          <span className="text-muted/50">/</span>
          <span className="text-muted">BANGALORE</span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link font-mono text-[11px] tracking-[0.16em] uppercase text-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCv}
            className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent border border-accent/60 hover:border-accent hover:bg-accent hover:text-obsidian px-3.5 py-1.5 rounded-sm transition-all duration-200 flex items-center gap-1.5"
          >
            <FileText size={13} /> CV
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={onOpenCv}
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent border border-accent/60 px-3 py-1.5 rounded-sm flex items-center gap-1.5"
          >
            <FileText size={12} /> CV
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="p-2 text-muted hover:text-ink border border-hairline rounded-sm"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-surface border-b border-hairline px-5 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-mono text-xs tracking-[0.16em] uppercase text-muted hover:text-ink py-1.5"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
