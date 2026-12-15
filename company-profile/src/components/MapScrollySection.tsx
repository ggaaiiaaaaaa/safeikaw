import { useState } from 'react';

const MAP_STAGES = [
  {
    num: '01',
    title: 'Pinpoint nearby.',
    subtitle: 'Resident 1-Tap SOS in Tumaga',
    desc: 'A resident triggers an SOS beacon or hazard report from their mobile browser. Live GPS coordinates lock onto Tumaga River Basin without verbal address guesswork.',
    barangay: 'Tumaga',
    ticketId: 'SOS-2026-084',
    status: 'UNVERIFIED',
    unit: 'Awaiting Triage',
    updated: 'Just now',
    coords: { x: 430, y: 155 },
    showRoute: false,
  },
  {
    num: '02',
    title: 'Verify ground truth.',
    subtitle: 'Barangay & City Triage Sync',
    desc: 'Tumaga BDRRMC and CDRRMO inspect the uploaded photo and water-level estimate on the shared GIS map, eliminating duplicate or false social media rumors.',
    barangay: 'Sta. Maria',
    ticketId: 'INC-2026-082',
    status: 'VERIFIED',
    unit: 'Priority High',
    updated: '2 min ago',
    coords: { x: 310, y: 225 },
    showRoute: false,
  },
  {
    num: '03',
    title: 'Route nearest SAR.',
    subtitle: 'Automated Unit Dispatch',
    desc: 'Dispatchers assign SAR Team Alpha (Swiftwater) from Baliwasan. The Responder Mobile PWA receives turn-by-turn coordinates and updates status to En Route.',
    barangay: 'Tetuan',
    ticketId: 'INC-2026-081',
    status: 'DISPATCHED',
    unit: 'SAR-1 En Route',
    updated: '4 min ago',
    coords: { x: 520, y: 245 },
    showRoute: true,
  },
  {
    num: '04',
    title: 'Sync & resolve.',
    subtitle: 'Shelter & Citizen Feedback',
    desc: 'Evacuees are logged at Joaquin F. Enriquez Sports Complex, shelter occupancy updates live, and the resident sees confirmed rescue resolution on their tracker.',
    barangay: 'Baliwasan',
    ticketId: 'EC-01 // RESOLVED',
    status: 'RESOLVED',
    unit: '840 / 2,500 Pax',
    updated: '6 min ago',
    coords: { x: 250, y: 285 },
    showRoute: true,
  },
];

export function MapScrollySection() {
  const [stageIdx, setStageIdx] = useState(0);
  const current = MAP_STAGES[stageIdx];

  return (
    <section id="map-story" className="bg-obsidian text-ink border-b border-hairline">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive 01-04 Stepper (Ka-on inspired) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                LIVE ZAMBOANGA DISPATCH STORY
              </div>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                {current.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                {current.desc}
              </p>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline">
              {MAP_STAGES.map((st, idx) => {
                const active = idx === stageIdx;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`w-full py-3.5 px-3 text-left flex items-center justify-between transition-colors ${
                      active ? 'bg-charcoal text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          active ? 'text-signal' : 'text-muted'
                        }`}
                      >
                        {st.num}
                      </span>
                      <span className="font-display text-sm font-bold uppercase tracking-wide">
                        {st.subtitle}
                      </span>
                    </div>
                    {active && <span className="h-2 w-2 bg-signal" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Zamboanga GIS Map + Floating Ticket */}
          <div className="lg:col-span-7 relative">
            <div className="border border-hairline bg-charcoal p-4 md:p-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted mb-3">
                <span>ZAMBOANGA CITY // BASILAN STRAIT GIS</span>
                <span className="text-verified">● CLICK PINS OR STAGES</span>
              </div>

              <svg
                viewBox="0 0 720 380"
                className="w-full h-auto bg-[#071324] border border-hairline"
                role="img"
                aria-label="Interactive Zamboanga City GIS hazard map"
              >
                {/* Grid lines */}
                <path
                  d="M0 76H720M0 152H720M0 228H720M0 304H720M144 0V380M288 0V380M432 0V380M576 0V380"
                  stroke="#132A4A"
                  strokeWidth="1"
                />
                {/* Stylized Zamboanga Peninsula coastline & Tumaga River */}
                <path
                  d="M40 330 C 120 300, 190 295, 260 290 C 330 285, 420 270, 520 250 C 600 235, 650 205, 690 165 L 690 20 L 40 20 Z"
                  fill="#0D213B"
                  stroke="#1E3A5F"
                  strokeWidth="2"
                />
                <path
                  d="M460 35 C 445 95, 435 140, 420 190 C 405 235, 395 260, 390 282"
                  stroke="#1D4ED8"
                  strokeWidth="3"
                  strokeDasharray="5 5"
                  fill="none"
                />

                {/* Animated SAR Dispatch Route when stage >= 2 */}
                {current.showRoute && (
                  <path
                    d={`M 250 285 Q 350 200 ${current.coords.x} ${current.coords.y}`}
                    stroke="#F05414"
                    strokeWidth="3"
                    strokeDasharray="7 5"
                    fill="none"
                  />
                )}

                {/* CDRRMO Base Marker */}
                <g>
                  <circle cx="250" cy="285" r="9" fill="#0D7A5F" stroke="#F8FAFC" strokeWidth="2" />
                  <text x="264" y="289" fill="#CBD5E1" fontSize="11" fontFamily="monospace">
                    CDRRMO / Baliwasan
                  </text>
                </g>

                {/* Interactive Stage Pins */}
                {MAP_STAGES.map((st, idx) => {
                  const isActive = idx === stageIdx;
                  return (
                    <g
                      key={st.num}
                      onClick={() => setStageIdx(idx)}
                      style={{ cursor: 'pointer' }}
                    >
                      {isActive && (
                        <circle
                          cx={st.coords.x}
                          cy={st.coords.y}
                          r="20"
                          fill="#F05414"
                          fillOpacity="0.25"
                        />
                      )}
                      <circle
                        cx={st.coords.x}
                        cy={st.coords.y}
                        r={isActive ? 9 : 6}
                        fill={isActive ? '#F05414' : '#64748B'}
                        stroke="#F8FAFC"
                        strokeWidth="2"
                      />
                      <text
                        x={st.coords.x + 13}
                        y={st.coords.y + 4}
                        fill={isActive ? '#F8FAFC' : '#94A3B8'}
                        fontSize="11"
                        fontWeight={isActive ? '700' : '400'}
                        fontFamily="monospace"
                      >
                        {st.barangay}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Ticket Card (Ka-on SAMPLE LISTING inspired) */}
              <div className="mt-4 border border-hairline bg-obsidian p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                    LIVE TICKET // {current.ticketId}
                  </div>
                  <div className="font-display text-base font-bold text-ink mt-0.5">
                    {current.barangay} Sector — {current.subtitle}
                  </div>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="border border-hairline bg-charcoal px-2.5 py-1 text-verified">
                    ● {current.status}
                  </span>
                  <span className="text-muted">{current.unit}</span>
                  <span className="text-muted/70">{current.updated}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
