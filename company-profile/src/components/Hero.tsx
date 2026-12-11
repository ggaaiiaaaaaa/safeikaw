import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ ready, onNavigate }: { ready: boolean; onNavigate: (href: string) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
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
      gsap.from('.hero-line', {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.1,
        ease: 'expo.out',
      });

      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power3.out',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[calc(100vh-4rem)] bg-obsidian text-ink border-b border-hairline overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Screen Background Photograph */}
      <img
        ref={bgRef}
        src="./images/hero-response.jpg"
        alt="SafeIkaw disaster rescue responders coordinating in the field"
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Directional Dark Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/65 to-[#0A0A0A]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex flex-col justify-between px-4 md:px-8 py-12 md:py-16">
        <div className="my-auto max-w-3xl">
          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 border border-hairline bg-obsidian/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink">
              <span className="h-2 w-2 bg-signal animate-pulse" />
              <span>ZAMBOANGA CITY CDRRMO PILOT</span>
            </div>
            <div className="border border-hairline bg-obsidian/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-muted">
              {clock || '--:--:--'} PHT
            </div>
          </div>

          <h1 className="mt-7 font-display text-4xl sm:text-6xl xl:text-[5rem] font-extrabold uppercase leading-[0.94] tracking-tight text-ink">
            <span className="block overflow-hidden">
              <span className="hero-line block">FASTER RESCUE.</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line block text-signal">VERIFIED TRUTH.</span>
            </span>
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-lg leading-relaxed text-ink/85 max-w-xl">
            Real-time disaster reporting, official emergency alerts, and coordinated
            rescue dispatch connecting Philippine LGUs and citizens.
          </p>

          <div className="hero-stagger mt-9 flex flex-col sm:flex-row gap-0 border border-hairline w-full sm:w-fit">
            <a
              href="#solutions"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#solutions');
              }}
              className="btn-sharp flex items-center justify-center gap-2 bg-signal px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian"
            >
              <span>Explore Platform</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            {LIVE_COMMAND_URL ? (
              <a
                href={LIVE_COMMAND_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-sharp flex items-center justify-center gap-2 border-t sm:border-t-0 sm:border-l border-hairline bg-obsidian/85 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-ink hover:bg-paper hover:text-obsidian"
              >
                <span>Launch Prototype</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                className="btn-sharp flex items-center justify-center gap-2 border-t sm:border-t-0 sm:border-l border-hairline bg-obsidian/85 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-ink hover:bg-paper hover:text-obsidian"
              >
                <span>Request Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="hero-stagger pt-6 border-t border-hairline/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-muted">
          <div className="flex flex-wrap gap-6 text-ink/80">
            <span>CITIZEN SOS</span>
            <span>CAD DISPATCH</span>
            <span>SHELTER TELEMETRY</span>
          </div>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#about');
            }}
            className="inline-flex items-center gap-2 text-ink hover:text-signal transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
