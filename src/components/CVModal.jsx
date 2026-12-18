import { useEffect } from "react";
import { Download, Printer, X } from "lucide-react";
import { certifications, education, experience, profile } from "../data";

export default function CVModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-hairline rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="no-print flex items-center justify-between px-6 py-4 border-b border-hairline sticky top-0 bg-surface z-10">
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-muted">
            CURRICULUM VITAE // {profile.name.toUpperCase()}
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href={profile.cvFile}
              download
              className="font-mono text-xs tracking-[0.14em] uppercase text-ink border border-hairline hover:border-ink/40 px-3 py-1.5 rounded-sm flex items-center gap-1.5"
            >
              <Download size={13} /> PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="font-mono text-xs tracking-[0.14em] uppercase bg-accent hover:bg-accentHover text-obsidian font-semibold px-3.5 py-1.5 rounded-sm transition-colors flex items-center gap-1.5"
            >
              <Printer size={13} /> PRINT
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-ink border border-hairline px-2.5 py-1.5 rounded-sm"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        <div id="cv-print-area" className="p-6 sm:p-10 space-y-6">
          <div className="border-b border-hairline print-border pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display uppercase text-3xl tracking-[0.02em] text-ink print-dark-text">
                {profile.name}
              </h2>
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent print-accent mt-1">
                {profile.eyebrow}
              </p>
            </div>
            <div className="font-mono text-[11px] text-muted print-muted-text sm:text-right space-y-0.5">
              <div>{profile.location}</div>
              <div>{profile.email} · +91 {profile.phone}</div>
              <div>linkedin.com/in/viresh-sirimani-79b087183</div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-accent print-accent mb-2">PROFILE</h3>
            <p className="text-sm text-muted print-muted-text leading-relaxed">{profile.lead}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-accent print-accent mb-3">EXPERIENCE</h3>
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.window}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="text-sm text-ink print-dark-text">
                      {e.role} — {e.org} ({e.orgSuffix})
                    </strong>
                    <span className="font-mono text-xs text-muted print-muted-text">
                      {e.window} · {e.location}
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-muted print-muted-text mt-1.5 space-y-1">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-hairline print-border">
            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-accent print-accent mb-2">EDUCATION</h3>
              <div className="text-sm font-medium text-ink print-dark-text">{education.degree}</div>
              <div className="text-xs text-muted print-muted-text mt-0.5">
                {education.school} · {education.window}
              </div>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-accent print-accent mb-2">
                CERTIFICATIONS
              </h3>
              <ul className="text-xs text-muted print-muted-text space-y-1">
                {certifications.map((c) => (
                  <li key={c.title}>
                    • {c.title} ({c.org})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
