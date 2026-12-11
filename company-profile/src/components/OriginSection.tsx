export function OriginSection() {
  return (
    <section
      id="about"
      className="border-b border-hairlineLight bg-paper text-obsidian grid-bg-light min-h-[calc(100vh-4rem)] flex flex-col"
    >
      <div className="mx-auto max-w-[1440px] w-full flex-1 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
          {/* Left Narrative */}
          <div className="lg:col-span-6 p-6 md:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-hairlineLight">
            <div className="reveal-item">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                01 / ABOUT SAFEIKAW
              </div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-[0.95]">
                BUILT IN ZAMBOANGA.
                <br />
                FOR THE FRONTLINES.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-neutral-700 max-w-xl">
                Developed at Western Mindanao State University and piloted with the
                Zamboanga City CDRRMO, SafeIkaw connects citizens, barangays, and rescue
                units in one real-time operational loop.
              </p>

              {/* Mission & Vision Strip */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border border-hairlineLight divide-y sm:divide-y-0 sm:divide-x divide-hairlineLight bg-paperAlt">
                <div className="p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                    MISSION
                  </div>
                  <div className="mt-1.5 font-display text-sm font-bold uppercase text-obsidian">
                    Verified Rapid Dispatch
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">
                    Give commanders live ground truth before deploying SAR assets.
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-verified">
                    VISION
                  </div>
                  <div className="mt-1.5 font-display text-sm font-bold uppercase text-obsidian">
                    Resilient Philippine LGUs
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">
                    Connect every barangay and household to official emergency response.
                  </p>
                </div>
              </div>

              {/* Competitive Differentiation Strip */}
              <div className="mt-4 border border-hairlineLight bg-paperAlt p-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                  WHY SAFEIKAW // VS. LEGACY HOTLINES &amp; APPS
                </div>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-700">
                  <div>
                    <span className="font-bold text-obsidian">Barangay-to-City Sync:</span>{' '}
                    Unlike standalone city apps, BDRRMCs and CDRRMO share one live triage queue.
                  </div>
                  <div>
                    <span className="font-bold text-obsidian">GPS + Photo Proof:</span>{' '}
                    Eliminates verbal location guesswork on 911 calls and unverified social posts.
                  </div>
                  <div>
                    <span className="font-bold text-obsidian">Transparent Tracking:</span>{' '}
                    Citizens see real-time verification, unit dispatch, and resolution updates.
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-item mt-8 grid grid-cols-3 border border-hairlineLight bg-paperAlt divide-x divide-hairlineLight">
              <div className="p-4">
                <div className="font-display text-3xl font-extrabold text-obsidian">2</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  Platforms
                </div>
              </div>
              <div className="p-4">
                <div className="font-display text-3xl font-extrabold text-signal">4</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  Triage Stages
                </div>
              </div>
              <div className="p-4">
                <div className="font-display text-3xl font-extrabold text-verified">24/7</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  Telemetry
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photo */}
          <div className="lg:col-span-6 relative bg-paperAlt group">
            <div className="relative h-80 sm:h-96 lg:h-full min-h-[380px] overflow-hidden">
              <img
                src="./images/field-team.jpg"
                alt="Barangay emergency responders coordinating in the field"
                className="h-full w-full object-cover contrast-105 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute top-4 right-4 bg-obsidian/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink border border-hairline">
                6.9214° N, 122.0790° E
              </div>
              <div className="absolute bottom-0 left-0 right-0 border-t border-hairlineLight bg-paper/95 px-4 py-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-700">
                <span>BARANGAY COORDINATION</span>
                <span>ZAMBOANGA CITY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
