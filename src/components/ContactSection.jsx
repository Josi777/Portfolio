import { Mail, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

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
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to submit inquiry.');
      }

      setStatus({
        state: 'ok',
        text: data.message || '[200 OK] Message received. I will respond shortly.',
      });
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
        text: `[ERR] ${err.message || 'Could not reach PHP backend. Ensure PHP server is running.'}`,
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
              <strong>PHP 8.3 Backend Active:</strong> Form submissions are validated, sanitized,
              and logged securely via <code>/api/contact.php</code>.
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
