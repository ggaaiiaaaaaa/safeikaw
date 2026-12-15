import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ROOTS_MODES = {
  safeikaw: [
    {
      num: '01',
      text: 'GPS-tagged incident reports with on-site photos replace verbal location guesswork.',
    },
    {
      num: '02',
      text: 'Barangay-level integration connects local BDRRMCs directly with CDRRMO dispatch.',
    },
    {
      num: '03',
      text: 'Scalable LGU SaaS model starting with 2–3 barangay pilots across Mindanao.',
    },
  ],
  legacy: [
    {
      num: '01',
      text: 'Verbal 911 calls and text messages require repeated location clarification under stress.',
    },
    {
      num: '02',
      text: 'Social media disaster posts often contain incomplete or unverified details.',
    },
    {
      num: '03',
      text: 'Residents have no live visibility into whether emergency requests were acknowledged.',
    },
  ],
};

const FOUNDERS = [
  {
    name: 'Mathew Payopelin',
    role: 'SUPPORT / FRONTEND',
    bio: 'Designs citizen and dispatcher user flows, wireframes, and accessible front-end components for rapid emergency reporting.',
    photo: './images/team/mathew.jpg',
  },
  {
    name: 'Kitt Harley Sy',
    role: 'UI/UX + FRONTEND DEV',
    bio: 'Builds the interactive prototypes, mobile PWA interfaces, and command console UI for clear situational awareness under pressure.',
    photo: './images/team/kitt.jpg',
  },
  {
    name: 'Rhon James Barcelona',
    role: 'PROJECT MANAGER',
    bio: 'Leads venture roadmap, LGU/barangay stakeholder validation, and DRRM pilot coordination in Zamboanga City.',
    photo: './images/team/rhon.jpg',
  },
];

export function ValidationImpact() {
  const [rootsMode, setRootsMode] = useState<'safeikaw' | 'legacy'>('safeikaw');
  const [activeFounder, setActiveFounder] = useState(0);
  const points = ROOTS_MODES[rootsMode];

  return (
    <>
      {/* 04 / OUR ROOTS AND INDUSTRY (Dark Band) */}
      <section id="roots" className="bg-obsidian text-ink border-b border-hairline">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center reveal-item">
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-charcoal p-8 grid-bg-dark min-h-[300px] flex flex-col justify-between">
                <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                  ZAMBOANGA CONTEXT // 2025–2026
                </div>
                <div className="my-6 space-y-3">
                  <div className="font-display text-4xl font-extrabold text-ink">1,200+</div>
                  <div className="text-xs text-muted">
                    Families displaced by recorded floods in Zamboanga City, alongside urban
                    fires affecting 130+ houses.
                  </div>
                </div>
                <div className="border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-widest text-ink/80">
                  OUR DISASTER RESILIENCE IS SOMETHING WE BUILD TOGETHER.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  04 / OUR ROOTS AND INDUSTRY
                </div>
                <div className="flex border border-hairline bg-charcoal">
                  <button
                    type="button"
                    onClick={() => setRootsMode('safeikaw')}
                    className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      rootsMode === 'safeikaw'
                        ? 'bg-signal text-paper font-semibold'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    With SafeIkaw
                  </button>
                  <button
                    type="button"
                    onClick={() => setRootsMode('legacy')}
                    className={`border-l border-hairline px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      rootsMode === 'legacy'
                        ? 'bg-paper text-obsidian font-semibold'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Legacy Gaps
                  </button>
                </div>
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                Rooted in Zamboanga. Rethinking emergency response.
              </h2>
              <p className="text-base leading-relaxed text-muted max-w-2xl">
                When signal is unstable and stress is high, residents struggle to relay
                exact locations. SafeIkaw turns fragmented calls and social posts into
                verified, dispatchable ground truth.
              </p>

              <div className="divide-y divide-hairline border-y border-hairline">
                {points.map((pt) => (
                  <div key={pt.num} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-signal pt-0.5">
                      {pt.num}
                    </span>
                    <span className="text-sm text-ink/90">{pt.text}</span>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="#impact"
                  className="inline-flex items-center gap-2 bg-paper px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-obsidian hover:bg-signal hover:text-paper transition-colors"
                >
                  <span>Our vision &amp; mission</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / ABOUT US (Founders Grid) */}
      <section id="about" className="bg-paper text-obsidian border-b border-hairlineLight">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-2xl reveal-item">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              05 / ABOUT US
            </div>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              Three founders. A shared mission.
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              BS Computer Science builders from Western Mindanao State University committed
              to safer, more resilient communities in Zamboanga City.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 reveal-item">
            {FOUNDERS.map((person, idx) => {
              const isSelected = activeFounder === idx;
              return (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => setActiveFounder(idx)}
                  className={`text-left border p-6 flex flex-col justify-between gap-5 transition-colors ${
                    isSelected
                      ? 'border-signal bg-paper shadow-sm'
                      : 'border-hairlineLight bg-paperAlt hover:border-obsidian'
                  }`}
                >
                  <div className="space-y-4 w-full">
                    <div className="aspect-[4/3] w-full overflow-hidden border border-hairlineLight bg-paper">
                      <img
                        src={person.photo}
                        alt={person.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-obsidian">
                        {person.name}
                      </h3>
                      <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-signal">
                        {person.role}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-700">{person.bio}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 / WHAT MOVES US (Vision & Mission Bento + ZC/PH Anchor) */}
      <section id="impact" className="bg-paperAlt text-obsidian border-b border-hairlineLight">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24 space-y-12">
          <div className="max-w-2xl reveal-item">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              06 / WHAT MOVES US
            </div>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-extrabold tracking-tight">
              A clear vision. A safer, more resilient community.
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Every feature we build is measured by how fast it turns citizen distress into
              verified rescue dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal-item">
            <div className="border border-hairlineLight bg-paper p-8 space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-verified">
                OUR VISION
              </div>
              <h3 className="font-display text-2xl font-bold text-obsidian">
                A leading Zamboanga-born DRRM technology platform.
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700">
                &ldquo;To connect every Philippine barangay, LGU command desk, and household
                with accessible, verified emergency coordination.&rdquo;
              </p>
            </div>

            <div className="border border-hairlineLight bg-paper p-8 space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-signal">
                OUR MISSION
              </div>
              <h3 className="font-display text-2xl font-bold text-obsidian">
                Technology in service of frontline responders.
              </h3>
              <p className="text-sm leading-relaxed text-neutral-700">
                &ldquo;To build a safer Zamboanga City through accurate GPS-tagged reporting,
                localized alerts, transparent status tracking, and barangay-to-city
                coordination.&rdquo;
              </p>
            </div>
          </div>

          {/* Bottom Anchor Row */}
          <div className="border-t border-hairlineLight pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center reveal-item">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                OUR STARTING POINT
              </div>
              <div className="mt-1 font-display text-xl font-bold text-obsidian">
                Locally rooted. Resilience-focused.
              </div>
            </div>
            <div className="border-l border-hairlineLight pl-6">
              <div className="font-display text-4xl font-extrabold text-obsidian">ZC</div>
              <div className="font-mono text-xs text-neutral-600 mt-1">
                Our roots — Zamboanga City
              </div>
            </div>
            <div className="border-l border-hairlineLight pl-6">
              <div className="font-display text-4xl font-extrabold text-signal">PH</div>
              <div className="font-mono text-xs text-neutral-600 mt-1">
                Our horizon — 91+ Peninsula &amp; Philippine LGUs
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
