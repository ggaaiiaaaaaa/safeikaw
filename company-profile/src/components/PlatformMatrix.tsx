import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { LIVE_COMMAND_URL, LIVE_CITIZEN_URL } from '../config';

type SolutionKey = 'command' | 'citizen' | 'shelters';
type AlertTier = 'RED' | 'ORANGE' | 'YELLOW';

const ALERT_MESSAGES: Record<AlertTier, string> = {
  RED: 'CRITICAL: Forced evacuation ordered for low-lying coastal sectors.',
  ORANGE: 'HIGH WATCH: Heavy rainfall detected. Pre-position SAR units.',
  YELLOW: 'ADVISORY: Weather disturbance monitored. Stay alert for updates.',
};

const SOLUTIONS: Record<
  SolutionKey,
  {
    index: string;
    label: string;
    tag: string;
    title: string;
    summary: string;
    image: string;
    caption: string;
    points: string[];
    link: string;
    linkText: string;
  }
> = {
  command: {
    index: 'A',
    label: 'Command Console',
    tag: 'GIS & SAR Dispatch',
    title: 'CDRRMO Operations & Dispatch',
    summary:
      'Centralized Computer-Aided Dispatch console giving emergency commanders real-time visibility across every active sector.',
    image: './images/command-center.jpg',
    caption: 'LIVE GIS & DISPATCH CONSOLE',
    points: [
      'Interactive map with incident, shelter, and rescue unit pins',
      'One-click report verification and Search & Rescue assignment',
      'Official Red, Orange, and Yellow public alert broadcaster',
    ],
    link: LIVE_COMMAND_URL,
    linkText: LIVE_COMMAND_URL ? 'Open Command Console' : 'Request Console Demo',
  },
  citizen: {
    index: 'B',
    label: 'Citizen App',
    tag: '1-Tap SOS Mobile',
    title: 'Zero-Install Mobile Web App',
    summary:
      'Accessible on any smartphone browser so residents can send verified distress signals without downloading an app.',
    image: './images/hero-response.jpg',
    caption: '1-TAP SOS & PHOTO TELEMETRY',
    points: [
      '1-tap Emergency SOS Beacon with automatic GPS coordinates',
      'Structured incident reporting with water level and photo upload',
      'Live status tracker following response from report to rescue',
    ],
    link: LIVE_CITIZEN_URL,
    linkText: LIVE_CITIZEN_URL ? 'Open Citizen App' : 'Request Mobile App Demo',
  },
  shelters: {
    index: 'C',
    label: 'Shelters & Alerts',
    tag: 'Capacity & Bulletins',
    title: 'Evacuation & Barangay Network',
    summary:
      'Real-time shelter capacity monitoring and direct barangay DRRM committee coordination across the municipality.',
    image: './images/field-team.jpg',
    caption: 'SHELTER OCCUPANCY & BARANGAY SYNC',
    points: [
      'Live evacuation center occupancy meters and facility readiness',
      'Verified official advisories pushed directly to citizen devices',
      'Centralized barangay DRRM committee contact directory',
    ],
    link: LIVE_COMMAND_URL,
    linkText: LIVE_COMMAND_URL ? 'View Live Pilot' : 'Request LGU Pilot Demo',
  },
};

export function PlatformMatrix() {
  const [active, setActive] = useState<SolutionKey>('command');
  const [sosActive, setSosActive] = useState(false);
  const [alertTier, setAlertTier] = useState<AlertTier>('RED');
  const current = SOLUTIONS[active];

  return (
    <section
      id="solutions"
      className="border-b border-hairline bg-obsidian text-ink min-h-[calc(100vh-4rem)] flex flex-col"
    >
      <div className="mx-auto max-w-[1440px] w-full flex-1 flex flex-col">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-hairline">
          <div className="lg:col-span-6 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-hairline">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              02 / CORE SOLUTIONS
            </div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">
              ONE CONNECTED SYSTEM.
            </h2>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-hairline self-stretch">
            {(Object.keys(SOLUTIONS) as SolutionKey[]).map((key) => {
              const item = SOLUTIONS[key];
              const isSelected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  className={`p-6 flex flex-col justify-center gap-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-paper text-obsidian'
                      : 'bg-obsidian text-muted hover:bg-charcoal hover:text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-widest">
                    <span className={isSelected ? 'text-signal font-semibold' : 'text-muted'}>
                      [{item.index}]
                    </span>
                    <span className="text-[10px] opacity-75">
                      {isSelected ? 'ACTIVE' : 'VIEW'}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold uppercase tracking-tight">
                      {item.label}
                    </div>
                    <div
                      className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                        isSelected ? 'text-neutral-600' : 'text-muted/80'
                      }`}
                    >
                      {item.tag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Solution Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-hairline bg-charcoal grid-bg-dark">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] flex flex-col justify-between p-6 md:p-10">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span className="border border-hairline bg-obsidian px-3 py-1.5 text-signal">
                  MODULE [{current.index}] // {current.tag}
                </span>
                <span className="text-verified">● ACTIVE</span>
              </div>

              <div className="my-auto border border-hairline bg-obsidian/90 p-6 space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  SCREENSHOT / PHOTO SLOT
                </div>
                <div className="font-display text-2xl font-bold uppercase text-ink">
                  {current.caption}
                </div>
                <p className="font-mono text-xs text-muted leading-relaxed">
                  {current.summary}
                </p>
              </div>

              <div className="border-t border-hairline pt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink">
                <span>{current.caption}</span>
                <span className="text-verified">● LIVE READY</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 md:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight text-ink">
                {current.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {current.summary}
              </p>

              <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
                {current.points.map((point, idx) => (
                  <li key={point} className="py-3.5 flex items-start gap-4 text-sm text-ink/90">
                    <span className="font-mono text-xs text-signal pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Micro-Simulator per Tab */}
              {active === 'citizen' && (
                <div className="mt-6 border border-hairline bg-charcoal p-4 flex items-center justify-between gap-4 font-mono text-xs">
                  <span className={sosActive ? 'text-verified' : 'text-muted'}>
                    {sosActive
                      ? '● SOS BEACON LOGGED (6.9214° N, 122.0790° E)'
                      : 'TEST 1-TAP SOS TELEMETRY'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSosActive((prev) => !prev)}
                    className={`px-3.5 py-2 text-[10px] font-semibold uppercase tracking-widest ${
                      sosActive
                        ? 'bg-verified text-paper'
                        : 'bg-signal text-paper hover:bg-paper hover:text-obsidian'
                    }`}
                  >
                    {sosActive ? (
                      <span className="inline-flex items-center gap-1">
                        <RotateCcw className="h-3 w-3" /> Reset
                      </span>
                    ) : (
                      'Trigger Test SOS'
                    )}
                  </button>
                </div>
              )}

              {active === 'shelters' && (
                <div className="mt-6 border border-hairline bg-charcoal p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      ALERT TIER PREVIEW
                    </span>
                    <div className="flex border border-hairline">
                      {(['RED', 'ORANGE', 'YELLOW'] as AlertTier[]).map((t, idx) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setAlertTier(t)}
                          className={`px-2.5 py-1 font-mono text-[10px] uppercase ${
                            idx > 0 ? 'border-l border-hairline' : ''
                          } ${
                            alertTier === t
                              ? 'bg-signal text-paper font-semibold'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-ink">
                    {ALERT_MESSAGES[alertTier]}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
              <a
                href={current.link || '#contact'}
                target={current.link ? '_blank' : undefined}
                rel={current.link ? 'noreferrer' : undefined}
                className="btn-sharp inline-flex items-center gap-2 bg-signal px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian"
              >
                <span>{current.linkText}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
