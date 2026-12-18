import Reveal from "./Reveal";
import { skillColumns } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-b border-hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl leading-[0.92] tracking-[0.02em] mb-6">
            <span className="block">TECHNICAL</span>
            <span className="block">EXPERTISE</span>
          </h2>
          <p className="text-muted text-sm leading-relaxed max-w-xs">
            Tools and disciplines applied across vendor sourcing, import logistics and production
            coordination at DOPAG India.
          </p>
        </Reveal>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
          {skillColumns.map((col, i) => (
            <Reveal key={col.heading} delay={i * 100}>
              <h3 className="font-mono text-xs tracking-[0.18em] uppercase text-accent pb-3 mb-5 border-b border-hairline">
                {col.heading}
              </h3>
              <ul className="space-y-3 text-sm text-ink/90">
                {col.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-accent text-[10px]">▪</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
