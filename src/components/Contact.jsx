import { Mail, Linkedin, Phone, Globe2, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { contactLinks } from "../data";

const icons = { Mail, Linkedin, Phone, Globe2 };

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        <Reveal className="lg:col-span-5">
          <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl leading-[0.9] tracking-[0.02em] mb-6">
            <span className="block">LET'S WORK</span>
            <span className="block">TOGETHER</span>
          </h2>
          <p className="text-muted text-sm leading-relaxed max-w-sm">
            Open to procurement, sourcing and supply-chain opportunities — reach out directly or
            find me on LinkedIn.
          </p>
        </Reveal>

        <div className="lg:col-span-7 space-y-3">
          {contactLinks.map((c, i) => {
            const Icon = icons[c.icon];
            return (
              <Reveal key={c.label} delay={i * 80}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 bg-surface hover:bg-surfaceHover border border-hairline hover:border-accent/50 rounded-sm px-5 py-4 transition-all duration-200"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <Icon size={16} className="text-muted group-hover:text-accent transition-colors shrink-0" />
                    <span className="font-mono text-xs sm:text-sm text-ink/90 group-hover:text-white truncate">
                      {c.label}
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
