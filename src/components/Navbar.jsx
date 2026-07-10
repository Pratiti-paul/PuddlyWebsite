import { useEffect, useState } from 'react';
import { Download, Github } from 'lucide-react';
import { PuddlyMark, releasesUrl, repoUrl } from './ui.jsx';

const links = [
  ['Features', '#features'],
  ['Screenshots', '#screenshots'],
  ['Download', '#download'],
  ['GitHub', repoUrl],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-puddly-border/80 bg-white/78 shadow-soft backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 w-[min(1120px,calc(100%-32px))] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 font-extrabold text-puddly-text">
          <PuddlyMark className="h-10 w-10" />
          <span className="text-xl">Puddly</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-semibold text-puddly-muted md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition-colors hover:text-puddly-button">
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={repoUrl}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-puddly-border bg-white/75 text-puddly-text shadow-soft transition hover:border-puddly-pink sm:inline-flex"
            aria-label="View Puddly on GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={releasesUrl}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-puddly-button px-4 text-sm font-bold text-white shadow-soft transition hover:bg-puddly-buttonHover"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
