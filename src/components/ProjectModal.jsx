import { useEffect } from "react";
import { X } from "lucide-react";
import { workHighlights } from "../data";

export default function ProjectModal({ index, onClose }) {
  const data = index != null ? workHighlights[index] : null;

  useEffect(() => {
    if (data == null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-hairline rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-hairline sticky top-0 bg-surface z-10">
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-accent">
            {data.num} — {data.tag}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink border border-hairline px-2.5 py-1 rounded-sm flex items-center gap-1.5"
          >
            <X size={13} /> ESC
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <h3 className="font-condensed font-bold uppercase text-ink text-3xl tracking-[0.02em] leading-tight">
            {data.title}
          </h3>
          <p className="text-muted text-sm sm:text-[15px] leading-relaxed">{data.overview}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {data.metrics.map((m) => (
              <div key={m.label} className="bg-obsidian border border-hairline rounded-sm p-3.5">
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">{m.label}</div>
                <div className="font-condensed font-bold text-lg uppercase text-ink mt-1">{m.value}</div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent mb-3">
              KEY DELIVERABLES
            </h4>
            <ul className="space-y-2.5 text-sm text-ink/90">
              {data.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="text-accent text-[10px] mt-1.5 shrink-0">▪</span>
                  <span className="text-muted leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-hairline">
            {data.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted bg-obsidian border border-hairline px-2.5 py-1 rounded-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
