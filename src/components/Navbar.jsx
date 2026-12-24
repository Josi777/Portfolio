import { Menu, Terminal, X } from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: '~/about' },
  { id: 'projects', label: '~/projects' },
  { id: 'experience', label: '~/experience' },
  { id: 'skills', label: '~/skills' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { profile } = portfolioData;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-prompt">
          <Terminal size={18} />
          <span>
            {profile.terminalUser}@{profile.handle.toLowerCase()}
          </span>
          <span className="cursor" aria-hidden="true" />
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
            [ Hire Me ]
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
