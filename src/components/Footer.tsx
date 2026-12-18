import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 px-6 lg:px-8 py-14">
      <div className="max-w-6xl mx-auto grid md:grid-cols-6 gap-8 text-sm">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-medium mb-3">
            <span className="w-5 h-5 rounded-[5px] bg-gradient-to-br from-[#6bd1ff] to-[#3b82f6]" />
            Charlie Tonneslan
          </div>
          <p className="text-xs text-muted leading-relaxed max-w-xs">
            Software engineer in Philadelphia building LLM applications and
            civic data tools.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-3">
            Site
          </p>
          <ul className="space-y-2 text-foreground/85">
            <li><Link href="/#about" className="hover:text-accent transition-colors">About</Link></li>
            <li><Link href="/#work" className="hover:text-accent transition-colors">Work</Link></li>
            <li><Link href="/#contact" className="hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-3">
            Elsewhere
          </p>
          <ul className="space-y-2 text-foreground/85">
            <li><Link href="/writing" className="hover:text-accent transition-colors">Writing</Link></li>
            <li><Link href="/notes" className="hover:text-accent transition-colors">Notes</Link></li>
            <li><Link href="/lab" className="hover:text-accent transition-colors">Lab</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-3">
            Reach
          </p>
          <ul className="space-y-2 text-foreground/85">
            <li>
              <a href="mailto:cst0520@gmail.com" className="hover:text-accent transition-colors">
                cst0520@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/c-tonneslan"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                github.com/c-tonneslan
              </a>
            </li>
          </ul>
        </div>
        <div className="md:text-right">
          <p className="text-xs uppercase tracking-widest text-muted mb-3">
            Status
          </p>
          <p className="inline-flex items-center gap-2 text-foreground/85">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            Open for work
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <p>© {new Date().getFullYear()} Charlie Tonneslan</p>
        <p>Philadelphia, PA</p>
      </div>
    </footer>
  );
}
