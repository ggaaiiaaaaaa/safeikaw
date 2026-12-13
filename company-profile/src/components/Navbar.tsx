import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

const NAV_ITEMS = [
  { label: 'Our company', href: '#story' },
  { label: 'How we work', href: '#how-we-work' },
  { label: 'What we offer', href: '#platform' },
  { label: 'About us', href: '#about' },
  { label: 'Vision & mission', href: '#impact' },
  { label: 'Contact', href: '#contact' },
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
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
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
    <header id="top" className="sticky top-0 z-40 w-full bg-paper/95 backdrop-blur-sm border-b border-hairlineLight text-obsidian">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8 gap-4">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="flex items-center gap-3 shrink-0 group"
        >
          <span className="flex h-7 w-7 items-center justify-center bg-signal font-display text-sm font-extrabold text-paper">
            S
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight uppercase">
            safeikaw
          </span>
          <span className="hidden xl:inline-block border-l border-hairlineLight pl-3 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            REPORT. VERIFY. RESCUE.
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`font-mono text-xs tracking-wide transition-colors ${
                  isActive
                    ? 'text-signal font-semibold'
                    : 'text-neutral-600 hover:text-obsidian'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={LIVE_COMMAND_URL || '#contact'}
            target={LIVE_COMMAND_URL ? '_blank' : undefined}
            rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
            className="hidden sm:inline-flex items-center gap-1.5 border border-obsidian px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
          >
            <span>Launch Prototype</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex lg:hidden items-center justify-center border border-hairlineLight p-2 text-obsidian hover:bg-paperAlt transition-colors"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-hairlineLight">
        <div
          className="h-full bg-signal transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {open && (
        <div className="lg:hidden border-t border-hairlineLight bg-paper">
          <div className="grid grid-cols-1 divide-y divide-hairlineLight">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex items-center justify-between px-6 py-3.5 font-mono text-xs uppercase tracking-wider text-obsidian hover:bg-paperAlt"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-neutral-500" />
              </a>
            ))}
            <a
              href={LIVE_COMMAND_URL || '#contact'}
              target={LIVE_COMMAND_URL ? '_blank' : undefined}
              rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
              className="flex items-center justify-between bg-signal px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-paper"
            >
              <span>Launch Prototype</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
