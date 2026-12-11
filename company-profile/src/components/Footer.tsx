import { ArrowUpRight } from 'lucide-react';
import { LIVE_COMMAND_URL, LIVE_CITIZEN_URL } from '../config';

export function Footer({ onNavigate }: { onNavigate: (href: string) => void }) {
  return (
    <footer className="border-t border-hairline bg-obsidian text-ink">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-hairline">
          <div className="md:col-span-6 p-6 md:p-10 border-b md:border-b-0 md:border-r border-hairline">
            <div className="flex items-center gap-3">
              <span className="inline-block h-3 w-3 bg-signal" />
              <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
                SafeIkaw
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Disaster Telemetry &amp; Rescue Command System built at Western Mindanao
              State University for Philippine Local Government Units.
            </p>
          </div>

          <div className="md:col-span-3 p-6 md:p-10 border-b md:border-b-0 md:border-r border-hairline">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
              LIVE SYSTEM LINKS
            </div>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <li>
                <a
                  href={LIVE_COMMAND_URL || '#contact'}
                  target={LIVE_COMMAND_URL ? '_blank' : undefined}
                  rel={LIVE_COMMAND_URL ? 'noreferrer' : undefined}
                  onClick={
                    LIVE_COMMAND_URL
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                          onNavigate('#contact');
                        }
                  }
                  className="inline-flex items-center gap-1.5 text-ink hover:text-signal transition-colors"
                >
                  <span>Command Console</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LIVE_CITIZEN_URL || '#contact'}
                  target={LIVE_CITIZEN_URL ? '_blank' : undefined}
                  rel={LIVE_CITIZEN_URL ? 'noreferrer' : undefined}
                  onClick={
                    LIVE_CITIZEN_URL
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                          onNavigate('#contact');
                        }
                  }
                  className="inline-flex items-center gap-1.5 text-ink hover:text-signal transition-colors"
                >
                  <span>Citizen Mobile App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 p-6 md:p-10">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
              HEADQUARTERS
            </div>
            <div className="font-mono text-xs uppercase tracking-wider space-y-2 text-ink">
              <div>Zamboanga City, 7000</div>
              <div>Mindanao, Philippines</div>
              <div className="text-muted pt-2">6.9214° N, 122.0790° E</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 md:px-10 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span>
            &copy; {new Date().getFullYear()} SAFEIKAW // WMSU &times; ZAMBOANGA CDRRMO
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#top');
            }}
            className="text-ink hover:text-signal transition-colors"
          >
            BACK TO TOP &#8593;
          </a>
        </div>
      </div>
    </footer>
  );
}
