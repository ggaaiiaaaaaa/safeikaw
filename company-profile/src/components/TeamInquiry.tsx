import { useState, type FormEvent } from 'react';
import { CheckSquare, ArrowUpRight, Mail, Copy, Check } from 'lucide-react';
import { FORM_ENDPOINT, CONTACT_EMAIL } from '../config';

export function TeamInquiry() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredRemotely, setDeliveredRemotely] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    inquiryType: '2–3 Barangay Pilot',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const selectPilotScope = (scope: string, note: string) => {
    setForm((prev) => ({
      ...prev,
      inquiryType: scope,
      message: note,
    }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[SafeIkaw ${form.inquiryType}] ${form.organization} — ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nLGU / Organization: ${form.organization}\nEmail: ${form.email}\nInquiry: ${form.inquiryType}\n\nMessage:\n${form.message || '(None)'}`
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
    <>
      {/* 07 / CONTACT */}
      <section id="contact" className="bg-paper text-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6 reveal-item">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  08 / CONTACT
                </div>
                <h2 className="mt-3 font-display text-4xl md:text-5xl font-extrabold tracking-tight">
                  Let&apos;s talk.
                </h2>
                <p className="mt-3 text-base text-neutral-700">
                  Book a walkthrough of the 7-role CDRRMO Command Console, Barangay Dashboard,
                  and Citizen Mobile PWA for your municipality.
                </p>
              </div>

              <div className="divide-y divide-hairlineLight border-y border-hairlineLight">
                <div className="py-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm font-semibold text-obsidian hover:text-signal underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-hairlineLight bg-paperAlt px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="py-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    INSTITUTION
                  </div>
                  <div className="text-sm text-neutral-800 mt-0.5">
                    Western Mindanao State University, Zamboanga City, Philippines
                  </div>
                </div>

                <div className="py-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    PILOT MODEL
                  </div>
                  <div className="text-sm text-neutral-800 mt-0.5">
                    2–3 Barangay Pilot &bull; ₱10,000/month LGU SaaS (Free for residents)
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Card */}
            <div className="lg:col-span-7 border border-hairlineLight bg-paperAlt p-6 md:p-10 reveal-item">
              {submitted ? (
                <div className="space-y-4" aria-live="polite">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-verified">
                    <CheckSquare className="h-5 w-5" />
                    <span>INQUIRY READY</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-obsidian">
                    Thank you, {form.name}.
                  </h3>
                  <p className="text-sm text-neutral-700">
                    Your request for <strong>{form.organization}</strong> ({form.inquiryType})
                    has been{' '}
                    {deliveredRemotely
                      ? 'delivered to the SafeIkaw team.'
                      : 'prepared. Click below to send directly via your email client.'}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {!deliveredRemotely && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-obsidian transition-colors"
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
                      }}
                      className="border border-hairlineLight bg-paper px-5 py-3 font-mono text-xs uppercase tracking-widest text-obsidian hover:bg-obsidian hover:text-paper transition-colors"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-live="polite">
                  {error && (
                    <div className="border border-signal bg-signal/10 px-4 py-3 font-mono text-xs text-signal">
                      {error}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                      QUICK PILOT SCOPE
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        {
                          label: '2–3 Barangays',
                          type: '2–3 Barangay Pilot',
                          note: 'Interested in piloting SafeIkaw across 2–3 flood-prone barangays.',
                        },
                        {
                          label: 'CDRRMO Demo',
                          type: 'CDRRMO System Demo',
                          note: 'Would like to schedule a live walkthrough of the CDRRMO Command Console.',
                        },
                        {
                          label: 'Citywide LGU',
                          type: '2–3 Barangay Pilot',
                          note: 'Interested in full LGU SaaS deployment (₱10,000/month).',
                        },
                      ].map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => selectPilotScope(chip.type, chip.note)}
                          className="border border-hairlineLight bg-paper px-3 py-1.5 font-mono text-[11px] text-obsidian hover:border-signal hover:text-signal transition-colors"
                        >
                          + {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-mono text-[11px] uppercase tracking-widest text-neutral-600 mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Juan Dela Cruz"
                        className="w-full border border-hairlineLight bg-paper px-4 py-3 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block font-mono text-[11px] uppercase tracking-widest text-neutral-600 mb-1.5"
                      >
                        LGU / Organization *
                      </label>
                      <input
                        id="organization"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Zamboanga CDRRMO"
                        className="w-full border border-hairlineLight bg-paper px-4 py-3 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-mono text-[11px] uppercase tracking-widest text-neutral-600 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="ops@lgu.gov.ph"
                        className="w-full border border-hairlineLight bg-paper px-4 py-3 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiryType"
                        className="block font-mono text-[11px] uppercase tracking-widest text-neutral-600 mb-1.5"
                      >
                        Inquiry
                      </label>
                      <select
                        id="inquiryType"
                        value={form.inquiryType}
                        onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                        className="w-full border border-hairlineLight bg-paper px-4 py-3 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                      >
                        <option value="2–3 Barangay Pilot">2–3 Barangay Pilot</option>
                        <option value="CDRRMO System Demo">CDRRMO System Demo</option>
                        <option value="External Agency Integration">External Agency Integration</option>
                        <option value="Research Partnership">Research Partnership</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] uppercase tracking-widest text-neutral-600 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your municipality, barangays, or deployment timeline..."
                      className="w-full border border-hairlineLight bg-paper px-4 py-3 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-obsidian px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-paper hover:bg-signal transition-colors disabled:opacity-60"
                  >
                    <span>{submitting ? 'Sending...' : 'Send message'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
