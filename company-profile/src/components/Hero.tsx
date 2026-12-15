import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

type PreviewRole = 'resident' | 'barangay' | 'city';

const ROLE_PREVIEWS: Record<
  PreviewRole,
  { label: string; tag: string; status: string; detail: string }
> = {
  resident: {
    label: 'Resident PWA',
    tag: '1-TAP SOS + SMS',
    status: 'GPS LOCKED: 6.9398° N, 122.0775° E',
    detail: 'Zero-install mobile reporting with offline queue and SMS fallback.',
  },
  barangay: {
    label: 'Barangay CAD',
    tag: 'LOCAL TRIAGE',
    status: 'TUMAGA BDRRMC: 2 VERIFIED REPORTS',
    detail: 'Verify neighborhood reports and dispatch local barangay responders.',
  },
  city: {
    label: 'City CDRRMO',
    tag: 'CITYWIDE DISPATCH',
    status: 'SAR-1 SWIFTWATER: DISPATCHED',
    detail: 'Coordinate SAR assets, shelters, and river telemetry across barangays.',
  },
};

export function Hero({ ready, onNavigate }: { ready: boolean; onNavigate: (href: string) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const [role, setRole] = useState<PreviewRole>('city');
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () => {
      setClock(
        new Date().toLocaleTimeString('en-PH', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const activePreview = ROLE_PREVIEWS[role];

  return (
    <section ref={heroRef} className="bg-paper text-obsidian border-b border-hairlineLight">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="hero-stagger flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                DISASTER RESPONSE, COMMUNITY, AND COORDINATION
              </span>
              <span className="border border-hairlineLight bg-paperAlt px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-600">
                {clock || '--:--:--'} PHT
              </span>
            </div>

            <h1 className="hero-stagger mt-5 font-display text-4xl sm:text-5xl xl:text-[4rem] font-extrabold leading-[1.02] tracking-tight text-obsidian">
              Faster rescue.
              <br />
              Verified ground truth.
              <br />
              <span className="italic text-signal">Safer communities.</span>
            </h1>

            <p className="hero-stagger mt-6 text-base sm:text-lg leading-relaxed text-neutral-700 max-w-xl">
              Real-time disaster reporting, localized DRRM advisories, and barangay-to-city
              rescue dispatch built for Zamboanga City and Philippine LGUs.
            </p>

            <div className="hero-stagger mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#story"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#story');
                }}
                className="inline-flex items-center justify-center gap-2 bg-obsidian px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-signal transition-colors"
              >
                <span>Get to know us</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={LIVE_COMMAND_URL || '#contact'}
                target={LIVE_COMMAND_URL ? '_blank' : undefined}
                rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 border border-obsidian px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
              >
                <span>Launch Prototype</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <p className="hero-stagger mt-5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Rooted in Zamboanga. Reimagining emergency response.
            </p>
          </div>

          {/* Right Column: Visual + Interactive Role Telemetry Switcher */}
          <div className="lg:col-span-5 space-y-3">
            <div>
              <img
                src="./images/screens/step-02-dispatch.jpg"
                alt="SafeIkaw CDRRMO command center dispatchers monitoring city GIS map"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>

            <div className="border border-hairlineLight bg-paperAlt p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-signal">
                  LIVE LOOP PREVIEW // {activePreview.tag}
                </span>
                <div className="flex border border-hairlineLight bg-paper">
                  {(Object.keys(ROLE_PREVIEWS) as PreviewRole[]).map((key, idx) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRole(key)}
                      className={`px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                        idx > 0 ? 'border-l border-hairlineLight' : ''
                      } ${
                        role === key
                          ? 'bg-obsidian text-paper font-semibold'
                          : 'text-neutral-600 hover:text-obsidian'
                      }`}
                    >
                      {ROLE_PREVIEWS[key].label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="font-mono text-xs font-semibold text-verified">
                ● {activePreview.status}
              </div>
              <p className="text-xs text-neutral-700">{activePreview.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
