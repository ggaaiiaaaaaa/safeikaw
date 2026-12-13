import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

const NAV_ITEMS = [
  { label: 'Overview', href: '#story' },
  { label: 'How It Works', href: '#how-we-work' },
  { label: 'Platform', href: '#platform' },
  { label: 'Team', href: '#about' },
  { label: 'Vision', href: '#impact' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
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
    <header
      id="top"
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-b border-hairlineLight shadow-sm'
          : 'bg-paper border-b border-hairlineLight'
      } text-obsidian`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-4 md:px-8 gap-6">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="flex items-center gap-3 shrink-0 group"
        >
          <img
            src="./images/logo.png"
            alt="SafeIkaw logo"
            className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-xl font-extrabold tracking-tight text-obsidian">
              Safe<span className="text-signal">Ikaw</span>
            </span>
            <span className="hidden xl:inline-block font-mono text-[10px] uppercase tracking-widest text-neutral-500">
              Zamboanga DRRM
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-obsidian font-semibold'
                    : 'text-neutral-600 hover:text-obsidian'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 -bottom-[1px] h-[2px] bg-signal transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={LIVE_COMMAND_URL || '#contact'}
            target={LIVE_COMMAND_URL ? '_blank' : undefined}
            rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
            className="hidden sm:inline-flex items-center gap-2 bg-obsidian px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-signal transition-colors"
          >
            <span>Launch Prototype</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex lg:hidden items-center justify-center border border-hairlineLight bg-paperAlt p-2.5 text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-hairlineLight bg-paper">
          <div className="divide-y divide-hairlineLight">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex items-center justify-between px-5 py-3.5 text-sm font-medium ${
                    isActive
                      ? 'bg-paperAlt text-signal font-semibold'
                      : 'text-obsidian hover:bg-paperAlt'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-neutral-400" />
                </a>
              );
            })}
            <div className="p-4 bg-paperAlt">
              <a
                href={LIVE_COMMAND_URL || '#contact'}
                target={LIVE_COMMAND_URL ? '_blank' : undefined}
                rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
                className="flex w-full items-center justify-center gap-2 bg-signal px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-obsidian transition-colors"
              >
                <span>Launch Prototype</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
