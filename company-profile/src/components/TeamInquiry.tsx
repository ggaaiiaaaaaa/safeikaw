import { useState, type FormEvent } from 'react';
import { CheckSquare, ArrowUpRight, Mail } from 'lucide-react';
import { FORM_ENDPOINT, CONTACT_EMAIL } from '../config';

const TEAM_MEMBERS = [
  {
    index: '01',
    name: 'Mathew Payopelin',
    role: 'Support / Frontend (Wireframing & User Flows)',
    org: 'BS Computer Science — WMSU',
    photo: './images/team/mathew.jpg',
  },
  {
    index: '02',
    name: 'Kitt Harley Sy',
    role: 'UI/UX + Frontend Dev (Prototyping & Front-End)',
    org: 'BS Computer Science — WMSU',
    photo: './images/team/kitt.jpg',
  },
  {
    index: '03',
    name: 'Rhon James Barcelona',
    role: 'Project Manager (Project Management)',
    org: 'BS Computer Science — WMSU',
    photo: './images/team/rhon.jpg',
  },
];

export function TeamInquiry() {
  const [activeMember, setActiveMember] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredRemotely, setDeliveredRemotely] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    inquiryType: 'LGU Pilot Deployment',
    message: '',
  });

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[SafeIkaw ${form.inquiryType}] ${form.organization} — ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nLGU / Organization: ${form.organization}\nEmail: ${form.email}\nInquiry Type: ${form.inquiryType}\n\nNotes:\n${form.message || '(None)'}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.organization.trim() || !form.email.includes('@')) {
      setError('Please enter your name, LGU/organization, and a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    let remoteOk = false;

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        remoteOk = res.ok;
      } catch {
        remoteOk = false;
      }
    }

    setDeliveredRemotely(remoteOk);
    setSubmitting(false);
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
                <div className="flex items-center justify-between font-mono text-xs text-signal uppercase tracking-widest mb-4">
                  <span>MEMBER // {member.index}</span>
                  <span
                    className={`h-2 w-2 ${isSelected ? 'bg-signal' : 'bg-hairline'}`}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-20 w-20 shrink-0 object-cover object-top border border-hairline bg-obsidian"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase text-ink">
                      {member.name}
                    </h3>
                    <div className="mt-1 text-sm text-ink/90">{member.role}</div>
                  </div>
                </div>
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
                Mobile Web App for your municipality. Start with a focused 2–3 barangay
                pilot before city-wide rollout.
              </p>

              <div className="mt-6 border border-hairline bg-obsidian/70 p-4 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-signal">
                  LGU SAAS MODEL // CITIZEN ACCESS FREE
                </div>
                <div className="font-display text-lg font-bold text-ink">
                  &#8369;10,000 / month per LGU
                </div>
                <p className="text-xs text-muted">
                  Includes CDRRMO dispatch console, barangay dashboards, localized alerts,
                  and onboarding support. Free mobile web access for all residents.
                </p>
              </div>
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
                  Your request for <span className="text-ink">{form.organization}</span> ({form.inquiryType}) has been{' '}
                  {deliveredRemotely
                    ? 'sent to the SafeIkaw team.'
                    : 'prepared. Click below to send directly via your email client if not yet submitted.'}{' '}
                  We will reply to <span className="text-ink">{form.email}</span>.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {!deliveredRemotely && (
                    <a
                      href={buildMailtoHref()}
                      className="btn-sharp inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDeliveredRemotely(false);
                      setForm({
                        name: '',
                        organization: '',
                        email: '',
                        inquiryType: 'LGU Pilot Deployment',
                        message: '',
                      });
                    }}
                    className="border border-hairline bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink hover:bg-paper hover:text-obsidian transition-colors"
                  >
                    Submit Another
                  </button>
                </div>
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
                  disabled={submitting}
                  className="btn-sharp inline-flex items-center gap-2 bg-signal px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-paper hover:text-obsidian disabled:opacity-60"
                >
                  <span>{submitting ? 'Submitting...' : 'Request LGU Demo'}</span>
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
