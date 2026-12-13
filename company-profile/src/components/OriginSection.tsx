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

          {/* Right Visual Frame (Ready for Real Field Photo) */}
          <div className="lg:col-span-6 relative bg-obsidian text-ink grid-bg-dark">
            <div className="relative h-80 sm:h-96 lg:h-full min-h-[380px] flex flex-col justify-between p-6 md:p-10">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span className="border border-hairline bg-charcoal px-3 py-1.5 text-ink">
                  FIELD PHOTO SLOT // ZCDRRMO PILOT
                </span>
                <span className="bg-obsidian/90 px-3 py-1.5 text-ink border border-hairline">
                  6.9214° N, 122.0790° E
                </span>
              </div>

              <div className="my-auto border border-hairline bg-charcoal/80 p-6 font-mono text-xs space-y-2">
                <div className="text-signal uppercase tracking-widest text-[10px]">
                  WMSU &times; ZAMBOANGA CITY
                </div>
                <div className="font-display text-xl font-bold uppercase text-ink">
                  Barangay-to-City Response Loop
                </div>
                <p className="text-muted leading-relaxed">
                  Replace this frame with an authentic Zamboanga City CDRRMO / BDRRMC
                  disaster drill or community pilot photograph.
                </p>
              </div>

              <div className="border-t border-hairline pt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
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
