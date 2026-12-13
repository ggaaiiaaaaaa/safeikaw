import { ArrowUpRight, ArrowRight } from 'lucide-react';

const PRINCIPLES = [
  {
    num: '01',
    tag: 'REPORTING',
    title: 'Accurate GPS & photo proof.',
    body: 'Replace verbal location guesswork on 911 calls and unverified social media posts with structured GPS-tagged incident reports.',
    linkText: 'Our industry',
    href: '#roots',
    bg: 'bg-paperAlt',
  },
  {
    num: '02',
    tag: 'COORDINATION',
    title: 'Barangay-to-city sync.',
    body: 'Unlike standalone city apps, Barangay Dispatchers and CDRRMO share one live triage queue, responder fleet, and shelter board.',
    linkText: 'Our platform',
    href: '#platform',
    bg: 'bg-paper',
  },
  {
    num: '03',
    tag: 'RELIABILITY',
    title: 'Offline-ready & SMS fallback.',
    body: 'Built for unstable disaster connectivity with PWA caching, offline report queuing, and one-tap SMS SOS coordinates.',
    linkText: 'Our direction',
    href: '#impact',
    bg: 'bg-paperAlt',
  },
];

export function OriginSection() {
  return (
    <>
      {/* 01 / WHO WE ARE */}
      <section id="story" className="bg-paper text-obsidian border-b border-hairlineLight">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start reveal-item">
            <div className="lg:col-span-5">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                01 / WHO WE ARE
              </div>
              <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold tracking-tight">
                SafeIkaw
              </h2>
              <div className="mt-2 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Zamboanga City, Philippines
              </div>
              <p className="mt-3 text-sm text-neutral-600 max-w-sm">
                A disaster risk reduction and management (DRRM) technology venture focused on
                faster, verified emergency coordination.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display text-2xl md:text-3xl font-bold leading-snug text-obsidian">
                Public safety is our mission. Communities are at its heart.
              </h3>
              <p className="text-base leading-relaxed text-neutral-700 max-w-2xl">
                Developed at Western Mindanao State University and piloted with Zamboanga City
                DRRM stakeholders, SafeIkaw connects residents, barangay response teams, city
                dispatchers, and partner agencies (PNP, BFP, Coast Guard) in one real-time loop.
              </p>
              <div>
                <a
                  href="#how-we-work"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian underline underline-offset-4 hover:text-signal transition-colors"
                >
                  <span>What guides our work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / HOW WE WORK */}
      <section id="how-we-work" className="bg-paperAlt text-obsidian border-b border-hairlineLight">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-2xl reveal-item">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              02 / HOW WE WORK
            </div>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Technology is our tool. Community safety is our compass.
            </h2>
            <p className="mt-3 text-base text-neutral-600">
              Three core principles shape how SafeIkaw bridges everyday emergencies and
              typhoon-scale disasters.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 reveal-item">
            {PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className={`${item.bg} border border-hairlineLight p-7 flex flex-col justify-between gap-6`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    <span className="text-signal font-bold">{item.num}</span>
                    <span>{item.tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-obsidian">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {item.body}
                  </p>
                </div>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian hover:text-signal transition-colors"
                >
                  <span>{item.linkText}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
