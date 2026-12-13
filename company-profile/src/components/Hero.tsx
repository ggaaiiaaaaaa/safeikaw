import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

export function Hero({ ready, onNavigate }: { ready: boolean; onNavigate: (href: string) => void }) {
  const heroRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={heroRef} className="bg-paper text-obsidian border-b border-hairlineLight">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="hero-stagger font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              DISASTER RESPONSE, COMMUNITY, AND COORDINATION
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

          {/* Right Column: Editorial Frame + Overlapping Note */}
          <div className="lg:col-span-5 relative">
            <div className="border border-hairlineLight bg-obsidian text-ink p-8 md:p-10 min-h-[340px] flex flex-col justify-between grid-bg-dark">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>ZAMBOANGA CITY PILOT</span>
                <span className="text-verified">● LIVE CAD + PWA</span>
              </div>

              <div className="my-8 space-y-3">
                <div className="font-mono text-[11px] text-signal uppercase tracking-widest">
                  01 // UNIFIED RESPONSE LOOP
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight">
                  7 Roles. One Connected System.
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  From a resident&apos;s 1-tap SOS to barangay triage, citywide SAR
                  dispatch, and PNP/BFP agency referrals.
                </p>
              </div>

              <div className="border-t border-hairline pt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>6.9214° N, 122.0790° E</span>
                <span>WMSU &times; CDRRMO</span>
              </div>
            </div>

            {/* Overlapping Note Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 border border-hairlineLight bg-paperAlt px-4 py-3 shadow-sm max-w-xs">
              <div className="font-mono text-[10px] uppercase tracking-widest text-signal font-semibold">
                LOCAL ROOTS
              </div>
              <div className="text-xs font-medium text-obsidian mt-0.5">
                Built for Zamboanga&apos;s flood-prone barangays and responders.
              </div>
            </div>

            <p className="mt-4 sm:mt-8 text-right font-display text-xs italic text-neutral-600">
              Every minute matters when communities coordinate together.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Value Strip */}
      <div className="bg-obsidian text-ink border-t border-hairline px-4 md:px-8 py-4">
        <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-display text-sm italic tracking-wide text-ink/90">
          <span>Verified ground truth.</span>
          <span className="text-signal not-italic">&bull;</span>
          <span>Barangay-to-city sync.</span>
          <span className="text-signal not-italic">&bull;</span>
          <span>Zero-install citizen access.</span>
        </div>
      </div>
    </section>
  );
}
