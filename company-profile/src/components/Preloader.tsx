import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !barRef.current || !textRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        barRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.65, ease: 'power3.inOut' }
      )
        .to(textRef.current, {
          y: -16,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.7,
            ease: 'expo.inOut',
          },
          '-=0.1'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian border-b border-hairline p-6 md:p-12"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
        <span>SAFEIKAW // DRRM TELEMETRY</span>
        <span>ZAMBOANGA CITY PILOT</span>
      </div>

      <div ref={textRef} className="max-w-4xl">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-signal mb-3">
          INITIALIZING COMMAND PROFILE
        </div>
        <div className="font-display text-4xl md:text-7xl font-extrabold tracking-tight text-ink uppercase">
          SAFEIKAW
        </div>
        <div className="mt-6 h-[2px] w-full max-w-md bg-hairline overflow-hidden">
          <div ref={barRef} className="h-full w-full bg-signal" />
        </div>
      </div>

      <div className="font-mono text-xs uppercase tracking-widest text-muted">
        6.9214° N, 122.0790° E
      </div>
    </div>
  );
}
