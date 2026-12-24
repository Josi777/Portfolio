import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const COMMAND_LIST = [
  'help',
  'whoami',
  'about',
  'certs',
  'services',
  'projects',
  'skills',
  'experience',
  'github',
  'hire',
  'contact',
  'ls',
  'clear',
];

const INITIAL_LINES = [
  { type: 'success', text: 'josi777-os v2.4.0 (tty1) — Secure Portfolio Shell' },
  { type: 'output', text: "Type 'help' for available commands, or click a quick command below." },
];

export default function InteractiveTerminal({ onNavigate }) {
  const { profile, about, certifications, services, projects, skills, experience } = portfolioData;
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const promptLabel = `${profile.terminalUser}@${profile.terminalHost}:~$`;

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();

    if (cmd === 'clear') {
      setLines([]);
      setHistory((prev) => [trimmed, ...prev]);
      setHistoryIdx(-1);
      setInput('');
      return;
    }

    const nextLines = [{ type: 'cmd', text: `${promptLabel} ${trimmed}` }];

    switch (cmd) {
      case 'help':
        nextLines.push({
          type: 'success',
          text: [
            'Available commands:',
            '  whoami       - Identity, role & availability',
            '  about        - Background & engineering approach',
            '  certs        - Cybersecurity Trainer credentials',
            '  services     - Freelance & training offerings',
            '  projects     - Featured PHP & security builds',
            '  skills       - Technical & security stack',
            '  experience   - Work & training timeline',
            '  github       - Open GitHub profile (@Josi777)',
            '  hire         - Jump to freelance inquiry form',
            '  goto <sec>   - Scroll to section (about|projects|skills|experience|contact)',
            '  clear        - Clear terminal buffer',
          ].join('\n'),
        });
        break;

      case 'whoami':
        nextLines.push({
          type: 'success',
          text: `${profile.name} (${profile.handle})\nRole: ${profile.role}\nStatus: ${profile.availability}\nLocation: ${profile.location}`,
        });
        break;

      case 'about':
        nextLines.push({ type: 'output', text: about.summary.join('\n\n') });
        onNavigate?.('about');
        break;

      case 'certs':
        certifications.forEach((c) => {
          const scoreLine = c.score ? `\nAcademic Standing: ${c.score}` : '';
          nextLines.push({
            type: 'warn',
            text: `[${c.status}] ${c.title} — ${c.issuer} (${c.date})${scoreLine}\n${c.description}`,
          });
        });
        onNavigate?.('about');
        break;

      case 'services':
        nextLines.push({
          type: 'output',
          text: services.map((s) => `${s.cmd}  ->  ${s.title}\n   ${s.description}`).join('\n\n'),
        });
        break;

      case 'projects':
        nextLines.push({
          type: 'output',
          text: projects
            .map((p, i) => `[0${i + 1}] ${p.title} (${p.category})\n     Stack: ${p.tech.join(', ')}`)
            .join('\n\n'),
        });
        onNavigate?.('projects');
        break;

      case 'skills':
        nextLines.push({
          type: 'output',
          text: skills.map((g) => `${g.group}: ${g.items.join(' | ')}`).join('\n'),
        });
        onNavigate?.('skills');
        break;

      case 'experience':
        nextLines.push({
          type: 'output',
          text: experience.map((e) => `* ${e.period} | ${e.role} @ ${e.organization}`).join('\n'),
        });
        onNavigate?.('experience');
        break;

      case 'github':
        nextLines.push({
          type: 'success',
          text: `GitHub: ${profile.githubUrl} (handle: ${profile.githubUsername})`,
        });
        break;

      case 'hire':
      case 'contact':
        nextLines.push({
          type: 'success',
          text: `Opening secure contact channel... Email: ${profile.email}`,
        });
        onNavigate?.('contact');
        break;

      case 'ls':
        nextLines.push({
          type: 'output',
          text: 'about/   services/   projects/   experience/   skills/   contact/',
        });
        break;

      case 'goto': {
        const target = (args[0] || '').toLowerCase();
        const valid = ['about', 'projects', 'experience', 'skills', 'contact'];
        if (valid.includes(target)) {
          onNavigate?.(target);
          nextLines.push({ type: 'success', text: `Navigating to #${target}...` });
        } else {
          nextLines.push({
            type: 'error',
            text: `Unknown section '${target}'. Try: ${valid.join(', ')}`,
          });
        }
        break;
      }

      case 'sudo':
        nextLines.push({
          type: 'error',
          text: "[ACCESS DENIED] Nice try! Use 'hire' or 'contact' to collaborate legitimately.",
        });
        break;

      default:
        nextLines.push({
          type: 'error',
          text: `bash: ${cmd}: command not found. Type 'help' for available commands.`,
        });
    }

    setLines((prev) => [...prev, ...nextLines]);
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      if (history[nextIdx] !== undefined) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else if (history[nextIdx] !== undefined) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMAND_LIST.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  const quickCommands = ['whoami', 'certs', 'projects', 'skills', 'hire', 'clear'];

  return (
    <div className="terminal-window" role="region" aria-label="Interactive portfolio terminal">
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
        </div>
        <span>{promptLabel}</span>
        <span>bash</span>
      </div>

      <div
        ref={bodyRef}
        className="terminal-body"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line, index) => (
          <div key={index} className={`terminal-line ${line.type}`}>
            {line.text}
          </div>
        ))}

        <div className="terminal-prompt-row">
          <span className="prompt-label">{promptLabel}</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help)..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>

      <div className="terminal-chips">
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="chip-btn"
            onClick={() => runCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
