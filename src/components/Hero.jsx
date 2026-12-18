import { useState } from "react";
import { ArrowRight, ImageIcon } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "../data";

function HeroPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-72 md:h-auto md:min-h-[640px] overflow-hidden">
      {!failed ? (
        <img
          src={profile.photo}
          alt={profile.name}
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-surface flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-muted/40">
            <ImageIcon size={40} strokeWidth={1} />
            <span className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-center px-6">
              drop a photo at public/banner-photo.jpg
            </span>
          </div>
        </div>
      )}

      {/* the photo's own background already matches the site's gradient, so only
          a light seam-safety fade is needed at the shared edge */}
      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-obsidian/40 via-transparent to-transparent" />
      {/* soft bottom fade so the meta-stack text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

      <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 font-mono text-[11px] tracking-[0.18em] uppercase text-muted text-right space-y-1.5">
        {profile.meta.map((m, i) => (
          <div key={m} className={i === profile.meta.length - 1 ? "text-ink" : undefined}>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden border-b border-hairline">
      <div className="grid md:grid-cols-[1.15fr_0.85fr]">
        <div className="relative engineering-grid">
          <div className="relative max-w-2xl px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-14 md:py-20 flex flex-col justify-center h-full">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-muted mb-7">
                <span className="text-accent font-semibold mr-2">//</span>
                {profile.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="font-display uppercase text-ink leading-[0.88] tracking-[0.01em] text-[clamp(2.6rem,7.5vw,5.5rem)] mb-8">
                <span className="block">{profile.firstName}</span>
                <span className="block">{profile.lastName}</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="max-w-xl text-muted text-base leading-relaxed mb-10">{profile.lead}</p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="font-mono text-xs tracking-[0.16em] uppercase bg-accent hover:bg-accentHover text-obsidian font-semibold px-6 py-3.5 rounded-sm transition-all duration-200 inline-flex items-center gap-2.5"
                >
                  VIEW PROJECTS <ArrowRight size={14} />
                </a>
                <a
                  href="#contact"
                  className="font-mono text-xs tracking-[0.16em] uppercase text-ink border border-hairline hover:border-ink/40 hover:bg-surface px-6 py-3.5 rounded-sm transition-all duration-200"
                >
                  GET IN TOUCH
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <a
                href="#projects"
                className="mt-14 font-mono text-[10px] tracking-[0.22em] uppercase text-muted/70 hover:text-accent transition-colors inline-flex items-center gap-2"
              >
                <span>SCROLL</span>
                <span className="w-6 h-px bg-muted/50 inline-block" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={150} className="h-full">
          <HeroPhoto />
        </Reveal>
      </div>
    </section>
  );
}
