import { useState, type FormEvent } from 'react';
import { CheckSquare, ArrowUpRight } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    index: '01',
    name: 'Matthew Payopelin',
    role: 'Backend, Database & CAD Architecture',
    org: 'BS Computer Science — WMSU',
  },
  {
    index: '02',
    name: 'Kitt Harley Sy',
    role: 'Command Console & Citizen Web App',
    org: 'BS Computer Science — WMSU',
  },
  {
    index: '03',
    name: 'Rhon James Barcelona',
    role: 'DRRM Coordination & Pilot Testing',
    org: 'BS Computer Science — WMSU',
  },
];

export function TeamInquiry() {
  const [activeMember, setActiveMember] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    inquiryType: 'LGU Pilot Deployment',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.organization.trim() || !form.email.includes('@')) {
      setError('Please enter your name, LGU/organization, and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="team" className="bg-obsidian text-ink min-h-[calc(100vh-4rem)] flex flex-col">
      <div className="mx-auto max-w-[1440px] w-full flex-1 flex flex-col">
        {/* 04 / Team Header */}
        <div className="p-6 md:p-10 border-b border-hairline">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            04 / LEADERSHIP &amp; TEAM
          </div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">
            ENGINEERED BY WMSU BUILDERS.
          </h2>
        </div>

        {/* Interactive Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-hairline divide-y md:divide-y-0 md:divide-x divide-hairline">
          {TEAM_MEMBERS.map((member, idx) => {
            const isSelected = activeMember === idx;
            return (
              <button
                key={member.index}
                type="button"
                onClick={() => setActiveMember(idx)}
                className={`p-6 md:p-8 text-left transition-colors ${
                  isSelected ? 'bg-charcoal' : 'bg-obsidian hover:bg-charcoal/60'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs text-signal uppercase tracking-widest mb-3">
                  <span>MEMBER // {member.index}</span>
                  <span
                    className={`h-2 w-2 ${isSelected ? 'bg-signal' : 'bg-hairline'}`}
                  />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-ink">
                  {member.name}
                </h3>
                <div className="mt-1 text-sm text-ink/90">{member.role}</div>
                <div className="mt-4 pt-3 border-t border-hairline font-mono text-[11px] uppercase tracking-wider text-muted">
                  {member.org}
                </div>
              </button>
            );
          })}
        </div>

        {/* 05 / Partner With Us */}
        <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 flex-1">
          <div className="lg:col-span-5 p-6 md:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-hairline bg-charcoal flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                05 / PARTNER WITH US
              </div>
              <h3 className="mt-3 font-display text-3xl md:text-4xl font-extrabold uppercase leading-tight">
                DEPLOY SAFEIKAW IN YOUR LGU.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Schedule a live walkthrough of the CDRRMO Command Console and Citizen
                Mobile Web App for your municipality.
              </p>
            </div>

            <div className="mt-8 space-y-2 border-t border-hairline pt-6 font-mono text-xs uppercase tracking-wider text-muted">
              <div>
                PILOT PARTNER: <span className="text-ink">ZAMBOANGA CITY CDRRMO</span>
              </div>
              <div>
                INSTITUTION: <span className="text-ink">WESTERN MINDANAO STATE UNIV.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-center">
            {submitted ? (
              <div className="border border-verified bg-charcoal p-8">
                <div className="flex items-center gap-3 text-verified font-mono text-xs uppercase tracking-widest">
                  <CheckSquare className="h-5 w-5" />
                  <span>INQUIRY LOGGED</span>
                </div>
                <h4 className="mt-4 font-display text-2xl font-bold uppercase text-ink">
                  Thank you, {form.name}.
                </h4>
                <p className="mt-2 text-sm text-muted">
                  Your request for <span className="text-ink">{form.organization}</span> ({form.inquiryType}) has been recorded. We will reach out via{' '}
                  <span className="text-ink">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      organization: '',
                      email: '',
                      inquiryType: 'LGU Pilot Deployment',
                      message: '',
                    });
                  }}
                  className="mt-6 border border-hairline bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink hover:bg-paper hover:text-obsidian transition-colors"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div className="border border-signal bg-signal/10 px-4 py-3 font-mono text-xs text-signal">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Juan Dela Cruz"
                      className="w-full border border-hairline bg-charcoal px-4 py-3 text-sm text-ink placeholder:text-neutral-600 focus:border-signal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="organization"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5"
                    >
                      LGU / Organization *
                    </label>
                    <input
                      id="organization"
                      type="text"
                      autoComplete="organization"
                      required
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="City DRRMO"
                      className="w-full border border-hairline bg-charcoal px-4 py-3 text-sm text-ink placeholder:text-neutral-600 focus:border-signal focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5"
                    >
                      Official Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ops@lgu.gov.ph"
                      className="w-full border border-hairline bg-charcoal px-4 py-3 text-sm text-ink placeholder:text-neutral-600 focus:border-signal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiryType"
                      className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="inquiryType"
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full border border-hairline bg-charcoal px-4 py-3 text-sm text-ink focus:border-signal focus:outline-none"
                    >
                      <option value="LGU Pilot Deployment">LGU Pilot Deployment</option>
                      <option value="CDRRMO System Demo">CDRRMO System Demo</option>
                      <option value="Research Partnership">Research Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-widest text-muted mb-1.5"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your municipality or deployment goals..."
                    className="w-full border border-hairline bg-charcoal px-4 py-3 text-sm text-ink placeholder:text-neutral-600 focus:border-signal focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-sharp inline-flex items-center gap-2 bg-signal px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian"
                >
                  <span>Request LGU Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
