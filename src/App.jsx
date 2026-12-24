import {
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';
import ContactSection from './components/ContactSection';
import InteractiveTerminal from './components/InteractiveTerminal';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import { portfolioData } from './data/portfolioData';

const SKILL_ICONS = {
  server: Server,
  code: Code2,
  shield: Shield,
  terminal: Terminal,
};

export default function App() {
  const { profile, about, certifications, services, experience, skills } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top">
      <div className="crt-overlay" aria-hidden="true" />
      <Navbar />

      {/* HERO + INTERACTIVE CLI */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="accent">{profile.name}</span>.
            </h1>

            <p className="hero-subtitle">&gt; {profile.role}</p>

            <p className="hero-tagline">{profile.tagline}</p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                ./hire-me.sh
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FolderGit2 size={16} />
                github.com/{profile.githubUsername}
              </a>
            </div>
          </div>

          <InteractiveTerminal onNavigate={scrollToSection} />
        </div>

        {/* Services Strip */}
        <div className="container" style={{ marginTop: '3.5rem' }}>
          <div className="grid-3">
            {services.map((service) => (
              <div key={service.cmd} className="card">
                <span
                  className="mono"
                  style={{ fontSize: '0.78rem', color: 'var(--amber)', display: 'block' }}
                >
                  $ {service.cmd}
                </span>
                <h2 style={{ fontSize: '1.08rem', margin: '0.45rem 0 0.5rem' }}>
                  {service.title}
                </h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & CERTIFICATIONS */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">// 01. identity &amp; credentials</span>
            <h2 className="section-title">
              <span className="slash">$</span> cat ./about.md
            </h2>
          </div>

          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Full-Stack Engineering Meets Security</h3>
              {about.summary.map((para, idx) => (
                <p key={idx} style={{ color: 'var(--text-secondary)' }}>
                  {para}
                </p>
              ))}

              <div className="highlight-grid">
                {about.highlights.map((item) => (
                  <div key={item.label} className="highlight-box">
                    <div className="highlight-label">{item.label}</div>
                    <div className="highlight-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {certifications.map((cert) => (
                <div key={cert.id} className="card" style={{ height: '100%' }}>
                  <div className="cert-badge">
                    <Award size={14} />
                    <span>{cert.status}</span>
                  </div>
                  <h3 style={{ margin: '0 0 0.3rem' }}>{cert.title}</h3>
                  <p
                    className="mono"
                    style={{ margin: '0 0 0.5rem', fontSize: '0.85rem', color: 'var(--green)' }}
                  >
                    Issued by: {cert.issuer} ({cert.date})
                  </p>
                  {cert.score && (
                    <p
                      className="mono"
                      style={{
                        margin: '0 0 0.85rem',
                        fontSize: '0.85rem',
                        color: 'var(--amber)',
                        fontWeight: 600,
                      }}
                    >
                      Academic Standing: {cert.score}
                    </p>
                  )}
                  <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                    {cert.description}
                  </p>

                  {cert.certificateUrl ? (
                    <div style={{ marginTop: '1.25rem' }}>
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                      >
                        <ExternalLink size={15} />
                        View Official Certificate
                      </a>
                    </div>
                  ) : (
                    <div className="cert-placeholder">
                      <strong>[Credential Upload Slot]</strong>
                      <br />
                      {cert.certificatePlaceholderNote}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS & GITHUB */}
      <ProjectsSection />

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">// 03. career_log</span>
            <h2 className="section-title">
              <span className="slash">$</span> history | grep experience
            </h2>
          </div>

          <div className="timeline">
            {experience.map((exp, idx) => (
              <div key={idx} className="card timeline-item">
                <div className="timeline-meta">
                  <span className="timeline-period">{exp.period}</span>
                  <span className="timeline-type">{exp.type}</span>
                </div>
                <h3 style={{ margin: '0 0 0.2rem' }}>{exp.role}</h3>
                <div
                  className="mono"
                  style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}
                >
                  {exp.organization}
                </div>
                <ul className="timeline-points">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">// 04. capabilities</span>
            <h2 className="section-title">
              <span className="slash">$</span> ./list-skills --verbose
            </h2>
          </div>

          <div className="grid-2">
            {skills.map((group) => {
              const Icon = SKILL_ICONS[group.icon] || Terminal;
              return (
                <div key={group.group} className="card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <Icon size={18} color="var(--green)" />
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{group.group}</h3>
                  </div>
                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection />

      <footer className="footer">
        <div className="container">
          <span>
            &copy; {new Date().getFullYear()} {profile.name} ({profile.handle}) &mdash; Built with
            React &amp; PHP 8.3
          </span>
        </div>
      </footer>
    </div>
  );
}
