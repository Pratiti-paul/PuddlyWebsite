import { Github, Linkedin, Sparkles } from 'lucide-react';
import { PuddlyMark, repoUrl } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-puddly-border/80 bg-white/52 py-10 backdrop-blur">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <PuddlyMark className="h-10 w-10" />
            <span className="text-xl font-extrabold text-puddly-text">Puddly</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-puddly-muted">
            Your adorable desktop hydration companion for macOS and Windows.
          </p>
          <p className="mt-3 text-sm font-bold text-puddly-text">Made with 🩷 by Pratiti Paul.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={repoUrl} className="grid h-11 w-11 place-items-center rounded-full border border-puddly-border bg-white text-puddly-text shadow-soft transition hover:border-puddly-pink" aria-label="GitHub">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/" className="grid h-11 w-11 place-items-center rounded-full border border-puddly-border bg-white text-puddly-text shadow-soft transition hover:border-puddly-pink" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5" />
          </a>
          {/* <a href="https://github.com/Pratiti-paul" className="grid h-11 w-11 place-items-center rounded-full border border-puddly-border bg-white text-puddly-text shadow-soft transition hover:border-puddly-pink" aria-label="Portfolio">
            <Sparkles className="h-5 w-5" />
          </a> */}
        </div>
      </div>
      <div className="section-shell mt-8 text-sm text-puddly-muted">© 2026 Puddly. All rights reserved.</div>
    </footer>
  );
}
