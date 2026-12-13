import { ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL, LIVE_CITIZEN_URL } from '../config';

const OFFER_CARDS = [
  {
    num: '01',
    tag: 'CITIZENS',
    title: 'Free Mobile PWA & 1-Tap SOS',
    body: 'Zero-install browser access for residents to send GPS distress beacons, photo evidence, and receive localized alerts—even with SMS fallback.',
    tint: 'bg-paperAlt',
  },
  {
    num: '02',
    tag: 'BARANGAYS',
    title: 'Local BDRRMC Triage & Dispatch',
    body: 'Dedicated Barangay Dispatcher and Admin dashboards to verify local reports, mobilize barangay responders, and update shelter occupancy.',
    tint: 'bg-paper',
  },
  {
    num: '03',
    tag: 'CITY & AGENCIES',
    title: 'CDRRMO Command & Referrals',
    body: 'Citywide GIS map, fleet readiness, river gauging telemetry, and direct referral portal for PNP, BFP, Coast Guard, and Red Cross.',
    tint: 'bg-paperAlt',
  },
];

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Report with GPS & Photo',
    body: 'Residents trigger a 1-tap SOS beacon or submit a structured hazard report with live GPS coordinates, water level, stranded count, and photo proof.',
    meta: 'RESIDENT MOBILE PWA // OFFLINE + SMS READY',
    reverse: false,
  },
  {
    step: 'STEP 02',
    title: 'Verify & Dispatch Responders',
    body: 'Barangay and City dispatchers verify incoming reports on the live GIS map, assign the nearest rescue unit, and push real-time assignments to Responder PWAs.',
    meta: 'BARANGAY & CITY CAD // LIVE UNIT ROUTING',
    reverse: true,
  },
  {
    step: 'STEP 03',
    title: 'Coordinate & Track Resolution',
    body: 'Responders update En Route, On Scene, and Resolved status while External Agency Liaisons (PNP/BFP) handle referrals—keeping citizens informed at every step.',
    meta: 'RESPONDER PWA + EXTERNAL PORTAL // FULL AUDIT TRAIL',
    reverse: false,
  },
];

export function PlatformMatrix() {
  return (
    <section id="platform" className="bg-paper text-obsidian border-b border-hairlineLight">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24 space-y-16 md:space-y-24">
        {/* Part A: Intro + Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal-item">
          <div className="lg:col-span-6 space-y-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              03 / WHAT WE OFFER
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              A faster way to report, verify, and dispatch across barangays.
            </h2>
            <p className="text-base leading-relaxed text-neutral-700 max-w-xl">
              Built for Zamboanga City&apos;s barangays and CDRRMO, SafeIkaw unifies
              seven operational roles—from residents and field responders to external
              partner agencies—into one connected platform.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="border border-hairlineLight bg-obsidian text-ink p-8 grid-bg-dark min-h-[260px] flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>SAFEIKAW PLATFORM // 7 INTERFACES</span>
                <span className="text-verified">● ACTIVE</span>
              </div>
              <div className="my-6 space-y-2">
                <div className="font-display text-2xl font-bold uppercase">
                  Citizen Mobile PWA + LGU Command CAD
                </div>
                <p className="font-mono text-xs text-muted">
                  Free for every resident. ₱10,000/month SaaS for Philippine LGUs.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase">
                <span className="border border-hairline px-2.5 py-1">Resident PWA</span>
                <span className="border border-hairline px-2.5 py-1">Responder PWA</span>
                <span className="border border-hairline px-2.5 py-1">Barangay CAD</span>
                <span className="border border-hairline px-2.5 py-1">City CAD</span>
                <span className="border border-hairline px-2.5 py-1">PNP/BFP Portal</span>
              </div>
            </div>
            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:right-4 border border-hairlineLight bg-signal text-paper px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider">
              ₱0 Free Citizen Access
            </div>
          </div>
        </div>

        {/* Part B: 3-Column Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-item">
          {OFFER_CARDS.map((card) => (
            <div
              key={card.num}
              className={`${card.tint} border border-hairlineLight p-7 space-y-3`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                <span className="text-signal font-bold">{card.num}</span>
                <span>{card.tag}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-obsidian">{card.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-700">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Part C: HOW IT WORKS — THE 3-STEP FLOW */}
        <div className="space-y-10 reveal-item">
          <div className="text-center max-w-2xl mx-auto">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              HOW IT WORKS — THE 3-STEP FLOW
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-tight">
              Three clear steps from distress signal to verified rescue.
            </h3>
          </div>

          <div className="space-y-8">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border border-hairlineLight bg-paperAlt p-6 md:p-8"
              >
                <div
                  className={`lg:col-span-5 border border-hairline bg-obsidian text-ink p-6 grid-bg-dark min-h-[160px] flex flex-col justify-between ${
                    item.reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                    {item.step}
                  </div>
                  <div className="font-display text-xl font-bold uppercase">{item.title}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {item.meta}
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-3 ${item.reverse ? 'lg:order-1' : ''}`}>
                  <span className="inline-block border border-hairlineLight bg-paper px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-signal">
                    {item.step}
                  </span>
                  <h4 className="font-display text-2xl font-bold text-obsidian">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part D: Dual CTA Row */}
        <div className="text-center space-y-4 pt-4 reveal-item">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={LIVE_COMMAND_URL || '#contact'}
              target={LIVE_COMMAND_URL ? '_blank' : undefined}
              rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-obsidian px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-signal transition-colors"
            >
              <span>Launch Prototype</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={LIVE_CITIZEN_URL || '#contact'}
              target={LIVE_CITIZEN_URL ? '_blank' : undefined}
              rel={LIVE_CITIZEN_URL ? 'noreferrer' : undefined}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-obsidian px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
            >
              <span>Open Resident PWA</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="font-mono text-xs text-neutral-500">
            Test the live 7-role prototype and see how barangay-to-city dispatch works.
          </p>
        </div>
      </div>
    </section>
  );
}
