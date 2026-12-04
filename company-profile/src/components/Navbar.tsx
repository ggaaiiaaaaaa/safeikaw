import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { index: '01', label: 'About', href: '#about' },
  { index: '02', label: 'Solutions', href: '#solutions' },
  { index: '03', label: 'Workflow', href: '#workflow' },
  { index: '04', label: 'Team', href: '#team' },
];

export function Navbar({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      Boolean
    ) as Element[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <header id="top" className="sticky top-0 z-40 w-full bg-obsidian/95 border-b border-hairline">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="flex items-center gap-3 group"
        >
          <span className="inline-block h-3 w-3 bg-signal transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-lg font-extrabold tracking-tight text-ink uppercase">
            SafeIkaw
          </span>
          <span className="hidden sm:inline-block border-l border-hairline pl-3 font-mono text-[11px] uppercase tracking-widest text-muted">
            DRRM COMMAND
          </span>
        </a>

        <nav className="hidden lg:flex items-center h-full">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.index}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`flex h-full items-center gap-2 border-l border-hairline px-5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-paper text-obsidian font-semibold'
                    : 'text-muted hover:bg-paper hover:text-obsidian'
                }`}
              >
                <span className="text-signal font-semibold">{item.index}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-0 h-full">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:flex h-full items-center gap-2 border-l border-hairline bg-signal px-5 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian transition-colors"
          >
            <span>Partner / Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex lg:hidden h-full items-center justify-center border-l border-hairline px-4 text-ink hover:bg-paper hover:text-obsidian transition-colors"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sharp 2px Scroll Progress Rail */}
      <div className="h-[2px] w-full bg-hairline">
        <div
          className="h-full bg-signal transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-obsidian">
          <div className="grid grid-cols-1 divide-y divide-hairline">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.index}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex items-center justify-between px-6 py-4 font-mono text-sm uppercase tracking-wider text-ink hover:bg-paper hover:text-obsidian transition-colors"
              >
                <span>
                  <span className="text-signal mr-3">{item.index}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="flex items-center justify-between bg-signal px-6 py-4 font-mono text-sm font-semibold uppercase tracking-wider text-paper"
            >
              <span>Partner / Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
