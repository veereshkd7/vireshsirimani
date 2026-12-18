import { ArrowUpRight, Dumbbell } from "lucide-react";
import Reveal from "./Reveal";
import { certifications, education, experience, sideVenture } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-b border-hairline">
      <Reveal>
        <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl leading-none tracking-[0.02em] mb-12">
          EXPERIENCE
        </h2>
      </Reveal>

      <div className="border-t border-hairline divide-y divide-hairline">
        {experience.map((e, i) => (
          <Reveal key={e.window} delay={i * 100}>
            <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
              <div className="md:col-span-3 font-mono text-xs tracking-[0.14em] uppercase text-muted space-y-1.5">
                <div className="text-ink/90">{e.window}</div>
                <div>{e.location}</div>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-condensed font-bold uppercase text-ink text-2xl tracking-[0.02em] leading-tight">
                  {e.role}
                </h3>
                <p className="font-mono text-xs tracking-[0.08em] text-accent mt-1.5 mb-5">
                  {e.org} — {e.orgSuffix}
                </p>
                <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted/60 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal delay={150}>
        <div className="mt-8 bg-surface border border-hairline rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <div className="md:col-span-3 font-mono text-xs tracking-[0.18em] uppercase text-accent pt-1">
            EDUCATION
          </div>
          <div className="md:col-span-9">
            <h3 className="font-condensed font-bold uppercase text-ink text-xl tracking-[0.02em]">
              {education.degree}
            </h3>
            <p className="font-mono text-xs text-muted mt-1.5">
              {education.school} · {education.window}
            </p>
            <p className="text-sm text-muted/85 mt-3">{education.detail}</p>
          </div>
        </div>
      </Reveal>

      {/* Certifications */}
      <Reveal delay={200}>
        <div className="mt-5 bg-surface border border-hairline rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <div className="md:col-span-3 font-mono text-xs tracking-[0.18em] uppercase text-accent pt-1">
            CERTIFICATIONS
          </div>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {certifications.map((c) => (
              <div key={c.title} className="border-l border-accent/40 pl-3.5">
                <div className="text-sm font-medium text-ink">{c.title}</div>
                <div className="font-mono text-[11px] text-muted mt-0.5">{c.org}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Side venture */}
      <Reveal delay={250}>
        <a
          href={sideVenture.url}
          target="_blank"
          rel="noreferrer"
          className="mt-5 group bg-surface hover:bg-surfaceHover border border-hairline hover:border-accent/50 rounded-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-all duration-200"
        >
          <div className="md:col-span-3 font-mono text-xs tracking-[0.18em] uppercase text-accent flex items-center gap-2">
            <Dumbbell size={14} /> SIDE VENTURE
          </div>
          <div className="md:col-span-9 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-condensed font-bold uppercase text-ink text-xl tracking-[0.02em] group-hover:text-white">
                {sideVenture.name}
              </h3>
              <p className="font-mono text-xs text-muted mt-1">{sideVenture.blurb}</p>
            </div>
            <span className="font-mono text-lg text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </a>
      </Reveal>
    </section>
  );
}
