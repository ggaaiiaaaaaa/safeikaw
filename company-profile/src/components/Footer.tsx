import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL, LIVE_COMMAND_URL } from '../config';

export function Footer({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [openRoles, setOpenRoles] = useState(false);
  const [openTech, setOpenTech] = useState(false);

  return (
    <>
      {/* Closing Marquee Band (Ka-on inspired) */}
      <div className="border-t border-hairlineLight bg-paperAlt text-obsidian overflow-hidden py-6">
        <div className="animate-marquee font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight">
          <span className="mx-6">
            Faster rescue. <span className="text-signal">&bull;</span> Verified truth.{' '}
            <span className="text-signal">&bull;</span> Zamboanga City.{' '}
            <span className="text-signal">&bull;</span>
          </span>
          <span className="mx-6">
            Faster rescue. <span className="text-signal">&bull;</span> Verified truth.{' '}
            <span className="text-signal">&bull;</span> Zamboanga City.{' '}
            <span className="text-signal">&bull;</span>
          </span>
        </div>
      </div>

      {/* Dark Navy 4-Column Footer with Expandable Disclosures (NextUp inspired) */}
      <footer className="bg-obsidian text-ink border-t border-hairline">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-14 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Col 1: Brand + Back to top */}
            <div className="space-y-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#top');
                }}
                className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight"
              >
                <img src="./images/logo.png" alt="SafeIkaw logo" className="h-8 w-8 object-contain" />
                <span>
                  Safe<span className="text-signal">Ikaw</span>
                </span>
              </a>
              <p className="text-xs leading-relaxed text-muted">
                Barangay-integrated disaster reporting, alerts, and verified rescue
                dispatch built for Philippine LGUs.
              </p>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#top');
                }}
                className="inline-block font-mono text-xs uppercase tracking-wider text-ink hover:text-signal transition-colors"
              >
                Back to top &#8593;
              </a>
            </div>

            {/* Col 2: Explore */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                EXPLORE
              </div>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Who We Are', href: '#story' },
                  { label: 'Map Story', href: '#map-story' },
                  { label: 'What We Offer', href: '#platform' },
                  { label: 'Deployment Plans', href: '#plans' },
                  { label: 'About Us', href: '#about' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="text-ink/85 hover:text-signal transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Expandable Product Details */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                PRODUCT DETAILS
              </div>
              <div className="divide-y divide-hairline border-y border-hairline">
                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setOpenRoles((v) => !v)}
                    className="w-full flex items-center justify-between text-left text-sm font-medium text-ink hover:text-signal"
                  >
                    <span>Supported Roles (7)</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${openRoles ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openRoles && (
                    <p className="mt-2 font-mono text-[11px] text-muted leading-relaxed">
                      Resident PWA, Responder PWA, Barangay Dispatcher, Barangay Admin,
                      City Dispatcher, City Admin, External Liaison.
                    </p>
                  )}
                </div>
                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setOpenTech((v) => !v)}
                    className="w-full flex items-center justify-between text-left text-sm font-medium text-ink hover:text-signal"
                  >
                    <span>Core Technology</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${openTech ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openTech && (
                    <p className="mt-2 font-mono text-[11px] text-muted leading-relaxed">
                      PHP PDO, MySQL, Leaflet GIS, Offline PWA Service Worker, SMS SOS
                      fallback, and React + Tailwind CSS.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Col 4: Get in touch */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                GET IN TOUCH
              </div>
              <div className="text-sm text-ink/90">Zamboanga City, Philippines</div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="block font-mono text-xs text-signal hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href={LIVE_COMMAND_URL || '#contact'}
                target={LIVE_COMMAND_URL ? '_blank' : undefined}
                rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 border border-hairline bg-charcoal px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink hover:bg-signal hover:text-paper transition-colors"
              >
                <span>Launch Prototype</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="border-t border-hairline pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>COMMUNITY FIRST. BUILT FOR RESILIENCE.</span>
            <span>&copy; {new Date().getFullYear()} SafeIkaw // WMSU &times; Zamboanga City</span>
          </div>
        </div>
      </footer>
    </>
  );
}
