import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-hairline py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-muted/70">
        <div>© {new Date().getFullYear()} {profile.name.toUpperCase()}</div>
        <div>PROCUREMENT ENGINEER · {profile.location.toUpperCase()}</div>
      </div>
    </footer>
  );
}
