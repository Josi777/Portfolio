import { Mail, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

function extractErrorText(value, fallback = 'Could not send inquiry. Please email directly.') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  if (value instanceof Error) return value.message || fallback;
  if (typeof value === 'object') {
    if (typeof value.message === 'string') return value.message;
    if (typeof value.error === 'string') return value.error;
    try {
      return JSON.stringify(value);
    } catch {
      return fallback;
    }
  }
  return String(value);
}

export default function ContactSection() {
  const { profile } = portfolioData;
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Full-Stack PHP Development',
    message: '',
    website: '', // Honeypot field
  });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', text: 'Encrypting & transmitting payload...' });

    try {
      let sent = false;

      // Try PHP backend first (local dev / Docker / PHP hosting)
      try {
        const res = await fetch('/api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.status !== 404 && contentType.includes('application/json')) {
          const data = await res.json();
          if (!res.ok || !data.ok) {
            throw new Error(data.error || 'Failed to submit inquiry.');
          }
          setStatus({
            state: 'ok',
            text: data.message || '[200 OK] Message received. I will respond shortly.',
          });
          sent = true;
        }
      } catch (phpErr) {
        if (phpErr.message && !phpErr.message.includes('Failed to fetch')) {
          throw phpErr;
        }
      }

      // Fallback for static hosting (e.g., Vercel): send via FormSubmit to your email
      if (!sent) {
        const fsRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            service: form.service,
            message: form.message,
            _subject: `Portfolio Inquiry: ${form.service} from ${form.name}`,
            _honey: form.website,
          }),
        });
        const fsContentType = fsRes.headers.get('content-type') || '';
        const fsData = fsContentType.includes('application/json')
          ? await fsRes.json()
          : { message: await fsRes.text() };

        if (!fsRes.ok || fsData.success === 'false' || fsData.success === false) {
          throw new Error(extractErrorText(fsData, 'Failed to send inquiry via FormSubmit.'));
        }
        setStatus({
          state: 'ok',
          text: `[200 OK] Inquiry sent to ${profile.email}. I will respond shortly.`,
        });
      }

      setForm({
        name: '',
        email: '',
        service: 'Full-Stack PHP Development',
        message: '',
        website: '',
      });
    } catch (err) {
      setStatus({
        state: 'err',
        text: `[ERR] ${extractErrorText(err)}`,
      });
    }
  };

  return (
    <section id="contact" className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 05. open_channel</span>
          <h2 className="section-title">
            <span className="slash">$</span> ./contact --hire
          </h2>
        </div>

        <div className="grid-2">
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Start a Freelance Project or Training</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Need a secure PHP &amp; React web application, a security audit before launch, or a
              hands-on cybersecurity workshop for your team? Send your brief and I will get back
              to you within 24 hours.
            </p>

            <div
              className="mono"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                marginTop: '1.5rem',
                fontSize: '0.88rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="var(--green)" />
                <a href={`mailto:${profile.email}`} style={{ color: 'var(--green)' }}>
                  {profile.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={16} color="var(--amber)" />
                <span>GitHub: github.com/{profile.githubUsername}</span>
              </div>
            </div>

            <div className="cert-placeholder" style={{ marginTop: '1.75rem' }}>
              <strong>Direct &amp; Secure Channel:</strong> Submissions are validated with spam
              protection and delivered straight to <code>{profile.email}</code>.
            </div>
          </div>

          <form className="card" onSubmit={handleSubmit}>
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="form-group">
              <label className="form-label" htmlFor="name">
                --name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="form-control"
                placeholder="Your name or company"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                --email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="form-control"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="service">
                --engagement-type
              </label>
              <select
                id="service"
                name="service"
                className="form-control"
                value={form.service}
                onChange={handleChange}
              >
                <option value="Full-Stack PHP Development">Full-Stack PHP / React Development</option>
                <option value="Security Audit & Hardening">Web App Security Audit &amp; Hardening</option>
                <option value="Cybersecurity Training">Cybersecurity Training / Workshop</option>
                <option value="Other Inquiry">Other Inquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">
                --message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="form-control"
                placeholder="Tell me about your project scope, timeline, or training goals..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.state === 'sending'}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Send size={16} />
              {status.state === 'sending' ? 'Transmitting...' : 'Send Inquiry'}
            </button>

            {status.state !== 'idle' && (
              <div className={`form-status ${status.state === 'ok' ? 'ok' : status.state === 'err' ? 'err' : ''}`}>
                {status.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
