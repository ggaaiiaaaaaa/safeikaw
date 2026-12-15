import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

const NAV_ITEMS = [
  { num: '01', label: 'Overview', href: '#story' },
  { num: '02', label: 'Map Story', href: '#map-story' },
  { num: '03', label: 'Platform', href: '#platform' },
  { num: '04', label: 'Plans', href: '#plans' },
  { num: '05', label: 'Team', href: '#about' },
  { num: '06', label: 'Contact', href: '#contact' },
];

export function Navbar({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <>
      <header
        id="top"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian/95 backdrop-blur-md text-ink border-b border-hairline shadow-md'
            : 'bg-paper text-obsidian border-b border-hairlineLight'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between px-4 md:px-8 gap-4">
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
              <span className="font-display text-xl font-extrabold tracking-tight">
                Safe<span className="text-signal">Ikaw</span>
              </span>
              <span
                className={`hidden xl:inline-block font-mono text-[10px] uppercase tracking-widest ${
                  scrolled ? 'text-muted' : 'text-neutral-500'
                }`}
              >
                Zamboanga DRRM
              </span>
            </div>
          </a>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-signal text-paper font-semibold'
                      : scrolled
                      ? 'text-ink/80 hover:text-ink hover:bg-charcoal'
                      : 'text-neutral-600 hover:text-obsidian hover:bg-paperAlt'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={LIVE_COMMAND_URL || '#contact'}
              target={LIVE_COMMAND_URL ? '_blank' : undefined}
              rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                scrolled
                  ? 'bg-signal text-paper hover:bg-paper hover:text-obsidian'
                  : 'bg-obsidian text-paper hover:bg-signal'
              }`}
            >
              <span>Launch Prototype</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className={`flex items-center gap-2 border px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                scrolled
                  ? 'border-hairline bg-charcoal text-ink hover:bg-paper hover:text-obsidian'
                  : 'border-hairlineLight bg-paperAlt text-obsidian hover:bg-obsidian hover:text-paper'
              }`}
            >
              <Menu className="h-4 w-4" />
              <span className="hidden md:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Menu Overlay (NextUp-inspired) */}
      {open && (
        <div className="fixed inset-0 z-50 bg-obsidian text-ink flex flex-col justify-between p-6 md:p-12 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1440px] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="./images/logo.png" alt="SafeIkaw logo" className="h-9 w-9 object-contain" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                Safe<span className="text-signal">Ikaw</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 border border-hairline bg-charcoal px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink hover:bg-signal hover:text-paper transition-colors"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-[1440px] my-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group border border-hairline bg-charcoal/70 p-6 flex items-center justify-between hover:border-signal transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold text-signal">{item.num}</span>
                  <span className="font-display text-2xl md:text-3xl font-bold uppercase group-hover:text-signal transition-colors">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted group-hover:text-signal transition-colors" />
              </a>
            ))}
          </div>

          <div className="mx-auto w-full max-w-[1440px] border-t border-hairline pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Zamboanga City DRRM Platform // 7 Operational Roles
            </span>
            <a
              href={LIVE_COMMAND_URL || '#contact'}
              target={LIVE_COMMAND_URL ? '_blank' : undefined}
              rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
              className="inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-paper hover:text-obsidian transition-colors"
            >
              <span>Launch Live Prototype</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
