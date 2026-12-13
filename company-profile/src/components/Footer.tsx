export function Footer({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <footer className="border-t border-hairlineLight bg-paperAlt text-obsidian">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#top');
            }}
            className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight lowercase hover:text-signal transition-colors"
          >
            <img
              src="./images/logo.jpg"
              alt="SafeIkaw logo"
              className="h-8 w-8 object-contain"
            />
            <span>safeikaw.</span>
          </a>
          <p className="font-display text-base italic text-neutral-700">
            A safer, more coordinated future for communities.
          </p>
        </div>

        <div className="border-t border-hairlineLight pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          <span>COMMUNITY FIRST. BUILT FOR RESILIENCE.</span>
          <span>&copy; {new Date().getFullYear()} SafeIkaw. A Zamboanga-born DRRM venture.</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#top');
            }}
            className="text-obsidian hover:text-signal transition-colors font-semibold"
          >
            Back to top &#8593;
          </a>
        </div>
      </div>
    </footer>
  );
}
