import { ArrowUpRight, ClipboardList, Ship, Handshake, Factory } from "lucide-react";
import Reveal from "./Reveal";
import { workHighlights } from "../data";

const icons = { ClipboardList, Ship, Handshake, Factory };

export default function Work({ onOpenProject }) {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-b border-hairline">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl leading-none tracking-[0.02em]">
            SELECTED PROJECTS
          </h2>
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
            {workHighlights.length} CASE STUDIES
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {workHighlights.map((w, i) => {
          const Icon = icons[w.icon];
          return (
            <Reveal key={w.num} delay={i * 100}>
              <article
                className="project-card group bg-surface border border-hairline hover:border-accent/50 rounded-sm overflow-hidden transition-all duration-300 cursor-pointer flex flex-col h-full"
                tabIndex={0}
                role="button"
                aria-label={`Open case study: ${w.title}`}
                onClick={() => onOpenProject(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenProject(i);
                  }
                }}
              >
                <div className="relative aspect-[16/10] w-full bg-obsidian border-b border-hairline flex items-center justify-center overflow-hidden">
                  {/* faint dot-grid texture */}
                  <div
                    className="absolute inset-0 opacity-50"
                    style={{
                      backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  {/* oversized watermark number, bleeding off the corner */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-6 -right-3 font-display text-ink/[0.05] leading-none select-none pointer-events-none"
                    style={{ fontSize: "9rem" }}
                  >
                    {w.num}
                  </span>
                  {/* icon in a ring badge */}
                  <div className="relative w-20 h-20 rounded-full border border-hairline flex items-center justify-center bg-surface/60 transition-colors duration-300 group-hover:border-accent/50">
                    <Icon size={32} strokeWidth={1.25} className="project-visual-icon text-muted" />
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
                        {w.num} — {w.tag}
                      </span>
                      <span className="font-mono text-sm text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                    <h3 className="font-condensed font-bold uppercase text-ink text-2xl tracking-[0.02em] leading-tight mb-3 group-hover:text-white">
                      {w.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-6">{w.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-hairline/70">
                    {w.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted bg-obsidian border border-hairline px-2.5 py-1 rounded-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
