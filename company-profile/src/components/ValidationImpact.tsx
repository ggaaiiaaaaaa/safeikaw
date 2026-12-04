import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const STAGES = [
  {
    num: '01',
    title: 'Report',
    subtitle: 'Citizen SOS & Photo Telemetry',
    detail:
      'Residents in affected barangays trigger a 1-tap Emergency SOS Beacon or submit a structured hazard report directly from their mobile browser—automatically attaching live GPS coordinates, water-level estimates, stranded victim counts, and on-site photo evidence.',
    highlights: [
      'Zero-install mobile web access for rapid citizen reporting',
      'Automatic GPS location capture with manual barangay selection',
      'Direct photo evidence upload for immediate visual assessment',
    ],
    actor: 'CITIZEN DEVICE',
    status: 'GPS COORDINATES LOGGED',
    output: 'INCIDENT RECORD CREATED',
  },
  {
    num: '02',
    title: 'Verify',
    subtitle: 'Command Center Triage',
    detail:
      'CDRRMO duty officers receive incoming alerts in real time on the centralized Computer-Aided Dispatch console. Commanders inspect submitted photos, cross-reference nearby barangay reports on the GIS map, and confirm severity before committing rescue assets.',
    highlights: [
      'Real-time GIS pin clustering and severity classification',
      'Visual verification using citizen-uploaded ground photos',
      'Eliminates duplicate or unverified social media noise',
    ],
    actor: 'OPERATIONS DESK',
    status: 'REPORT VERIFIED BY COMMAND',
    output: 'PRIORITY SECTOR ASSIGNED',
  },
  {
    num: '03',
    title: 'Dispatch',
    subtitle: 'Targeted SAR Deployment',
    detail:
      'Once verified, dispatchers assign the nearest available Search & Rescue asset—whether a rescue boat, ambulance, or response truck—and route the team directly to the incident coordinates while updating live fleet availability.',
    highlights: [
      'Live availability tracking across boats, ambulances, and trucks',
      'Sector-based team assignment and route awareness',
      'Simultaneous public advisory broadcasting if evacuations are needed',
    ],
    actor: 'SAR UNIT',
    status: 'RESCUE TEAM EN ROUTE',
    output: 'FLEET ASSET DEPLOYED',
  },
  {
    num: '04',
    title: 'Resolve',
    subtitle: 'Closure & Shelter Sync',
    detail:
      'Upon completion of the rescue or evacuation operation, responders mark the incident resolved, evacuation center occupancy meters update in real time, and citizens can view confirmed resolution on their live incident tracker.',
    highlights: [
      'Real-time evacuation center capacity and occupancy updates',
      'Live status feedback visible to reporting citizens',
      'Complete timestamped audit trail for post-disaster review',
    ],
    actor: 'UNIFIED RECORD',
    status: 'OPERATION RESOLVED',
    output: 'AUDIT TRAIL ARCHIVED',
  },
];

export function ValidationImpact() {
  const [selected, setSelected] = useState(0);
  const current = STAGES[selected];

  return (
    <section
      id="workflow"
      className="border-b border-hairlineLight bg-paper text-obsidian grid-bg-light min-h-[calc(100vh-4rem)] flex flex-col"
    >
      <div className="mx-auto max-w-[1440px] w-full flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 md:p-10 border-b border-hairlineLight flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              03 / OPERATIONAL WORKFLOW
            </div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">
              FOUR STAGES FROM DISTRESS TO RESCUE.
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 whitespace-nowrap">
              STAGE 0{selected + 1} / 04
            </span>
            <div className="flex border border-hairlineLight bg-paperAlt">
              <button
                type="button"
                aria-label="Previous stage"
                onClick={() =>
                  setSelected((prev) => (prev === 0 ? STAGES.length - 1 : prev - 1))
                }
                className="p-2.5 hover:bg-obsidian hover:text-paper transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next stage"
                onClick={() => setSelected((prev) => (prev + 1) % STAGES.length)}
                className="p-2.5 border-l border-hairlineLight hover:bg-obsidian hover:text-paper transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Compact 4-Stage Selector Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-hairlineLight divide-y sm:divide-y-0 sm:divide-x divide-hairlineLight">
          {STAGES.map((stage, idx) => {
            const isSelected = selected === idx;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setSelected(idx)}
                className={`px-6 py-5 text-left flex flex-col justify-center gap-2 transition-colors ${
                  isSelected
                    ? 'bg-obsidian text-paper'
                    : 'bg-paper text-obsidian hover:bg-paperAlt'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className={isSelected ? 'text-signal font-semibold' : 'text-neutral-500'}>
                    STAGE {stage.num}
                  </span>
                  {isSelected && <span className="h-2 w-2 bg-signal" />}
                </div>
                <div className="font-display text-xl font-bold uppercase">
                  {stage.title}
                </div>
                <div
                  className={`text-xs ${
                    isSelected ? 'text-muted' : 'text-neutral-600'
                  }`}
                >
                  {stage.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Stage Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 bg-paperAlt">
          <div className="lg:col-span-8 p-6 md:p-10 lg:p-12 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-hairlineLight">
            <div className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
              STAGE {current.num} // {current.subtitle}
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold uppercase text-obsidian">
              {current.title}
            </h3>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-neutral-700 max-w-3xl">
              {current.detail}
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-hairlineLight pt-6">
              {current.highlights.map((item, i) => (
                <li key={item} className="text-xs leading-relaxed text-neutral-700">
                  <span className="block font-mono text-[10px] text-signal mb-1">
                    0{i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 p-6 md:p-10 bg-obsidian text-ink flex flex-col justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted border-b border-hairline pb-3">
                STAGE TELEMETRY
              </div>
              <div className="mt-6 space-y-5 font-mono text-xs">
                <div>
                  <div className="text-[10px] text-muted uppercase">PRIMARY ACTOR</div>
                  <div className="mt-1 text-sm font-semibold text-ink">
                    {current.actor}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-muted uppercase">SYSTEM STATUS</div>
                  <div className="mt-1 text-sm font-semibold text-verified">
                    ● {current.status}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-muted uppercase">OPERATIONAL OUTPUT</div>
                  <div className="mt-1 text-sm font-semibold text-signal">
                    {current.output}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-widest text-muted">
              STEP 0{selected + 1} OF 04 // SAFEIKAW DISPATCH LOOP
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
