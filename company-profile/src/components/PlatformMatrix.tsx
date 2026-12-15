import { useState } from 'react';
import { ArrowUpRight, RotateCcw, ChevronDown } from 'lucide-react';
import { LIVE_COMMAND_URL } from '../config';

const LGU_FEATURES = [
  {
    id: 'triage',
    title: 'Barangay & City Triage',
    desc: 'Every SOS and hazard report enters a shared triage queue with GPS coordinates, water-level tags, and photo proof—so barangay and city dispatchers verify ground truth in seconds.',
    previewLabel: 'DISPATCH DESK',
    previewTitle: 'Next ticket: SOS-2026-084',
    previewMeta: 'Tumaga • Chest Deep (1.4m) • Photo Verified',
  },
  {
    id: 'fleet',
    title: 'SAR Fleet Dispatch',
    desc: 'Track real-time availability of rescue boats, ambulances, and urban search trucks. Assign the nearest unit with one click and push assignments straight to Responder PWAs.',
    previewLabel: 'FLEET READINESS',
    previewTitle: 'SAR Team Alpha Assigned',
    previewMeta: 'Inflatable Boat #4 • ETA 6 mins • En Route',
  },
  {
    id: 'shelters',
    title: 'Evacuation Shelter Sync',
    desc: 'Monitor live headcounts against maximum capacity across designated Zamboanga City evacuation hubs, preventing overcrowding during flood or fire responses.',
    previewLabel: 'SHELTER TELEMETRY',
    previewTitle: 'WMSU Gymnasium Hub',
    previewMeta: '610 / 1,200 Pax • Open • First Aid Active',
  },
  {
    id: 'rivers',
    title: 'River Telemetry & Alerts',
    desc: 'Track river gauging stations along Tumaga, Manicahan, and Saaz basins and broadcast RED, ORANGE, or YELLOW advisories directly to citizen devices.',
    previewLabel: 'PUBLIC ADVISORY',
    previewTitle: 'RED: Tumaga Catchment',
    previewMeta: '4.2m Critical Threshold • Pushed to 3 Barangays',
  },
];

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
    body: 'Citywide GIS map, fleet readiness, river gauging telemetry, and unified multi-unit coordination across barangays.',
    tint: 'bg-paperAlt',
  },
];

const STEPS = [
  {
    step: 'STEP 01',
    title: 'Report with GPS & Photo',
    body: 'Residents trigger a 1-tap SOS beacon or submit a structured hazard report with live GPS coordinates, water level, stranded count, and photo proof.',
    image: './images/screens/step-01-report.jpg',
    alt: 'Resident using SafeIkaw mobile SOS and GPS pin reporting',
    reverse: false,
  },
  {
    step: 'STEP 02',
    title: 'Verify & Dispatch Responders',
    body: 'Barangay and City dispatchers verify incoming reports on the live GIS map, assign the nearest rescue unit, and push real-time assignments to Responder PWAs.',
    image: './images/screens/step-02-dispatch.jpg',
    alt: 'CDRRMO dispatchers verifying reports on live GIS map',
    reverse: true,
  },
  {
    step: 'STEP 03',
    title: 'Coordinate & Track Resolution',
    body: 'Responders update En Route, On Scene, and Resolved status while External Agency Liaisons coordinate referrals—keeping citizens informed at every step.',
    image: './images/screens/step-03-resolve.jpg',
    alt: 'Philippine emergency responders coordinating with tablet and radio',
    reverse: false,
  },
];

type SimStage = 'idle' | 'unverified' | 'verified' | 'dispatched' | 'resolved';
type AlertTier = 'RED' | 'ORANGE' | 'YELLOW';

const ALERT_COPY: Record<AlertTier, string> = {
  RED: 'CRITICAL: Tumaga River exceeded 4.2m. Mandatory evacuation for low-lying zones.',
  ORANGE: 'HIGH WATCH: Heavy rainfall detected. Pre-position barangay rescue boats.',
  YELLOW: 'ADVISORY: Weather disturbance monitored. Keep emergency grab bags ready.',
};

const SIM_META: Record<SimStage, { badge: string; text: string; nextLabel?: string }> = {
  idle: {
    badge: 'STANDBY',
    text: 'Click "1. Send Test SOS" to simulate a live citizen distress signal.',
    nextLabel: '1. Send Test SOS',
  },
  unverified: {
    badge: 'UNVERIFIED // SOS-2026-084',
    text: 'GPS locked (6.9398° N, 122.0775° E — Tumaga). Waiting for dispatcher verification.',
    nextLabel: '2. Verify Report',
  },
  verified: {
    badge: 'VERIFIED // PRIORITY HIGH',
    text: 'Photo & barangay confirmed by Tumaga BDRRMC. Ready for SAR unit assignment.',
    nextLabel: '3. Dispatch SAR-1',
  },
  dispatched: {
    badge: 'DISPATCHED // SAR-1 EN ROUTE',
    text: 'SAR Team Alpha (Swiftwater) assigned and en route. Resident tracker updated live.',
    nextLabel: '4. Mark Resolved',
  },
  resolved: {
    badge: 'RESOLVED // AUDIT ARCHIVED',
    text: 'Rescue completed and shelter occupancy synced. Full timestamped log saved.',
  },
};

export function PlatformMatrix() {
  const [simStage, setSimStage] = useState<SimStage>('idle');
  const [alertTier, setAlertTier] = useState<AlertTier>('RED');
  const [openFeature, setOpenFeature] = useState<number>(0);

  const advanceSim = () => {
    setSimStage((prev) => {
      if (prev === 'idle') return 'unverified';
      if (prev === 'unverified') return 'verified';
      if (prev === 'verified') return 'dispatched';
      if (prev === 'dispatched') return 'resolved';
      return 'idle';
    });
  };

  const sim = SIM_META[simStage];

  return (
    <section id="platform" className="bg-paper text-obsidian border-b border-hairlineLight">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24 space-y-16 md:space-y-24">
        {/* Part A: Intro */}
        <div className="max-w-3xl space-y-4 reveal-item">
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

        {/* Part B: 3-Column Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-item">
          {OFFER_CARDS.map((card) => (
            <div
              key={card.num}
              className={`${card.tint} border border-hairlineLight p-7 space-y-3 hover:border-obsidian transition-colors`}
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

        {/* Interactive Dispatch & Alert Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border border-hairlineLight bg-paperAlt p-6 md:p-8 reveal-item">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-signal">
                INTERACTIVE DISPATCH SIMULATOR
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border border-hairlineLight bg-paper text-obsidian">
                {sim.badge}
              </span>
            </div>
            <p className="text-sm text-neutral-700">{sim.text}</p>
            <div className="flex flex-wrap items-center gap-3">
              {sim.nextLabel && (
                <button
                  type="button"
                  onClick={advanceSim}
                  className="bg-signal px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-obsidian transition-colors"
                >
                  {sim.nextLabel}
                </button>
              )}
              {simStage !== 'idle' && (
                <button
                  type="button"
                  onClick={() => setSimStage('idle')}
                  className="inline-flex items-center gap-1.5 border border-hairlineLight bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-hairlineLight pt-4 lg:pt-0 lg:pl-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                ALERT BROADCAST PREVIEW
              </span>
              <div className="flex border border-hairlineLight bg-paper">
                {(['RED', 'ORANGE', 'YELLOW'] as AlertTier[]).map((tier, idx) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setAlertTier(tier)}
                    className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                      idx > 0 ? 'border-l border-hairlineLight' : ''
                    } ${
                      alertTier === tier
                        ? 'bg-signal text-paper'
                        : 'text-neutral-600 hover:text-obsidian'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
            <div className="border border-hairlineLight bg-paper p-3.5 font-mono text-xs text-obsidian leading-relaxed">
              {ALERT_COPY[alertTier]}
            </div>
          </div>
        </div>

        {/* LGU Feature Accordion + Floating Preview (NextUp-inspired) */}
        <div className="border border-hairlineLight bg-paperAlt p-6 md:p-10 reveal-item">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-signal">
                  FOR BARANGAYS &amp; LGUS
                </div>
                <h3 className="mt-2 font-display text-2xl md:text-3xl font-extrabold text-obsidian">
                  Run your emergency operations with SafeIkaw.
                </h3>
              </div>

              <div className="divide-y divide-hairlineLight border-y border-hairlineLight">
                {LGU_FEATURES.map((feat, idx) => {
                  const isOpen = openFeature === idx;
                  return (
                    <div key={feat.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFeature(idx)}
                        className="w-full flex items-center justify-between text-left gap-4"
                      >
                        <span
                          className={`font-display text-lg font-bold transition-colors ${
                            isOpen ? 'text-signal' : 'text-obsidian hover:text-signal'
                          }`}
                        >
                          {feat.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-signal' : 'text-neutral-500'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-sm leading-relaxed text-neutral-700 pr-6">
                          {feat.desc}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="border border-hairline bg-obsidian text-ink p-6 space-y-4 shadow-md">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-signal">
                  <span>{LGU_FEATURES[openFeature].previewLabel}</span>
                  <span className="text-verified">● LIVE SYNC</span>
                </div>
                <div className="font-display text-2xl font-bold">
                  {LGU_FEATURES[openFeature].previewTitle}
                </div>
                <div className="border-t border-hairline pt-3 font-mono text-xs text-muted">
                  {LGU_FEATURES[openFeature].previewMeta}
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-signal transition-colors"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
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

          <div className="space-y-12">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    item.reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full aspect-[16/10] object-cover block"
                  />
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

        {/* Part D: Primary CTA Row */}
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
          </div>
          <p className="font-mono text-xs text-neutral-500">
            Test the live 7-role prototype and see how barangay-to-city dispatch works.
          </p>
        </div>

        {/* Deployment Plans Section (NextUp-inspired) */}
        <div id="plans" className="bg-obsidian text-ink border border-hairline p-6 md:p-12 space-y-8 reveal-item">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              04 / DEPLOYMENT PLANS
            </div>
            <h3 className="mt-2 font-display text-3xl md:text-4xl font-extrabold tracking-tight">
              Start with a 2–3 barangay pilot. Scale citywide.
            </h3>
            <p className="mt-2 text-sm text-muted">
              Always free for citizens and households. Transparent SaaS pricing for Philippine
              Local Government Units.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Citizen Plan */}
            <div className="border border-hairline bg-charcoal p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-verified font-bold">CITIZEN ACCESS</span>
                  <span className="border border-hairline px-2.5 py-0.5 text-ink">FREE</span>
                </div>
                <div className="font-display text-3xl font-extrabold">&#8369;0 / Forever</div>
                <p className="text-sm text-muted">
                  Zero-install Mobile PWA for residents to send 1-tap SOS beacons, upload
                  photos, check shelter occupancy, and track rescue status.
                </p>
                <div className="border-t border-hairline pt-3 font-mono text-xs text-ink/80 space-y-1.5">
                  <div>✓ 1-Tap Emergency SOS + SMS Fallback</div>
                  <div>✓ Offline Report Queue &amp; Live Tracker</div>
                  <div>✓ Localized RED / ORANGE / YELLOW Alerts</div>
                </div>
              </div>
              <a
                href={LIVE_COMMAND_URL || '#contact'}
                target={LIVE_COMMAND_URL ? '_blank' : undefined}
                rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 border border-hairline bg-obsidian px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink hover:bg-paper hover:text-obsidian transition-colors"
              >
                <span>Open Prototype</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* LGU SaaS Plan */}
            <div className="border-2 border-signal bg-paper text-obsidian p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-signal font-bold">LGU COMMAND SAAS</span>
                  <span className="bg-signal text-paper px-2.5 py-0.5 font-bold">PILOT READY</span>
                </div>
                <div className="font-display text-3xl font-extrabold">&#8369;10,000 / month</div>
                <p className="text-sm text-neutral-700">
                  Full CDRRMO &amp; Barangay CAD dashboards, responder mobile dispatch,
                  evacuation telemetry, and official SitRep exports.
                </p>
                <div className="border-t border-hairlineLight pt-3 font-mono text-xs text-obsidian space-y-1.5">
                  <div>✓ Dedicated Barangay &amp; City Dispatchers</div>
                  <div>✓ Role-Based Access &amp; Audit Trail</div>
                  <div>✓ LGU Onboarding &amp; Technical Support</div>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-signal px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-obsidian transition-colors"
              >
                <span>Ask about LGU Pilot</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
