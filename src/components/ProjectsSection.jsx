import { ExternalLink, FolderGit2, GitFork, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsSection() {
  const { projects, profile } = portfolioData;
  const [filter, setFilter] = useState('All');
  const [repos, setRepos] = useState([]);
  const [repoStatus, setRepoStatus] = useState('loading');

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    let active = true;

    async function loadGitHubRepos() {
      try {
        // Try PHP backend proxy first, then fallback to direct GitHub public API
        let res = await fetch(`/api/github.php?user=${encodeURIComponent(profile.githubUsername)}`);
        if (!res.ok) {
          res = await fetch(
            `https://api.github.com/users/${encodeURIComponent(profile.githubUsername)}/repos?sort=updated&per_page=6`
          );
        }
        if (!res.ok) throw new Error('Unable to load GitHub repositories');
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.repos || [];
        if (active) {
          setRepos(list.slice(0, 6));
          setRepoStatus('ready');
        }
      } catch {
        if (active) {
          setRepoStatus('offline');
        }
      }
    }

    loadGitHubRepos();
    return () => {
      active = false;
    };
  }, [profile.githubUsername]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 02. selected_work &amp; github</span>
          <h2 className="section-title">
            <span className="slash">$</span> ls -la ./projects
          </h2>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-2">
          {filteredProjects.map((project) => (
            <article key={project.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                }}
              >
                <div>
                  <span
                    className="mono"
                    style={{ fontSize: '0.75rem', color: 'var(--amber)' }}
                  >
                    [{project.category}]
                  </span>
                  <h3 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.2rem' }}>
                    {project.title}
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <FolderGit2 size={18} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      style={{ color: 'var(--green)' }}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                {project.description}
              </p>

              <div className="tag-list">
                {project.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Live GitHub Feed */}
        <div style={{ marginTop: '3rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <h3 className="mono" style={{ margin: 0, fontSize: '1.05rem', color: 'var(--green)' }}>
              &gt; git remote -v ({profile.githubUsername})
            </h3>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{ fontSize: '0.84rem', color: 'var(--amber)' }}
            >
              View all on GitHub &rarr;
            </a>
          </div>

          {repoStatus === 'loading' && (
            <p className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Fetching public repositories for @{profile.githubUsername}...
            </p>
          )}

          {repoStatus === 'offline' && (
            <div className="card">
              <p className="mono" style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Live GitHub feed is currently offline. Visit{' '}
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--green)', textDecoration: 'underline' }}
                >
                  github.com/{profile.githubUsername}
                </a>{' '}
                directly to inspect repositories.
              </p>
            </div>
          )}

          {repoStatus === 'ready' && repos.length > 0 && (
            <div className="grid-3">
              {repos.map((repo) => (
                <a
                  key={repo.id || repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div
                      className="mono"
                      style={{
                        color: 'var(--green)',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        marginBottom: '0.4rem',
                      }}
                    >
                      {repo.name}
                    </div>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.88rem',
                        margin: '0 0 1rem',
                      }}
                    >
                      {repo.description || 'Repository on GitHub.'}
                    </p>
                  </div>
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      fontSize: '0.76rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {repo.language && <span style={{ color: 'var(--amber)' }}>{repo.language}</span>}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star size={13} /> {repo.stargazers_count ?? 0}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <GitFork size={13} /> {repo.forks_count ?? 0}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
