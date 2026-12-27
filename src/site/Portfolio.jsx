import { useEffect, useRef, useState } from 'react';
import { siteContent } from './content';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function TopBar({ theme, onToggleTheme, activeSection }) {
  return (
    <header className="topbar">
      <a href="#top" className="topbar-brand">
        <span>{siteContent.person.name}</span>
        <span className="topbar-sub">/ B.E. CSE ’27</span>
      </a>

      <div className="topbar-right">
        <nav className="topbar-nav" aria-label="Primary">
          {siteContent.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`topbar-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href={siteContent.person.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Résumé.pdf ↗
          </a>
        </div>
      </div>
    </header>
  );
}

function LeftRail({ copied, onCopy }) {
  const { person } = siteContent;

  return (
    <aside className="rail" aria-label="Profile summary">
      <div className="rail-top">
        <div className="rail-identity">
          <img
            src={person.avatar}
            alt={person.name}
            width={68}
            height={68}
            decoding="async"
            fetchPriority="high"
            className="rail-avatar"
          />
          <div>
            <h1 className="rail-name">{person.name}</h1>
            <p className="rail-role">{person.role} · {person.cgpa}</p>
          </div>
        </div>

        <p className="rail-summary">{person.summary}</p>

        <div className="rail-actions">
          <a
            href={person.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View résumé ↗
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCopy}
          >
            {copied ? 'Email copied ✓' : 'Copy email'}
          </button>
        </div>

        <dl className="rail-meta">
          <div className="rail-meta-row">
            <dt className="rail-meta-key">Status</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>{person.status}</dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">Degree</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>{person.education}</dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">Location</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>{person.location}</dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">Email</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">GitHub</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>
              <a href={person.github} target="_blank" rel="noopener noreferrer">
                github.com/{person.handle} ↗
              </a>
            </dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">LinkedIn</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                in/sushruthanayak ↗
              </a>
            </dd>
          </div>
          <div className="rail-meta-row">
            <dt className="rail-meta-key">Support</dt>
            <dd className="rail-meta-val" style={{ margin: 0 }}>
              <a href={person.buymeacoffee} target="_blank" rel="noopener noreferrer">
                buymeacoffee.com/sushrutha ↗
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <p className="rail-foot">{person.interests}</p>
    </aside>
  );
}

function ExperienceBand() {
  const { experience } = siteContent;

  return (
    <section id="experience" className="band" aria-labelledby="heading-experience">
      <div className="band-head">
        <h2 id="heading-experience" className="band-title">{experience.title}</h2>
        <span className="band-count">{experience.items.length} roles</span>
      </div>

      <div>
        {experience.items.map((item) => (
          <article key={`${item.org}-${item.period}`} className="exp-row">
            <div className="exp-period">{item.period}</div>
            <div>
              <h3 className="exp-role">
                {item.role} <span className="exp-org">— {item.org}</span>
              </h3>
              <ul className="bullet-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="stack-line" aria-label="Stack">
                {item.stack.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsBand() {
  const { work } = siteContent;
  const { featured } = work;

  return (
    <section id="work" className="band" aria-labelledby="heading-work">
      <div className="band-head">
        <h2 id="heading-work" className="band-title">{work.title}</h2>
        <span className="band-count">{work.projects.length + 1} projects · {work.moreRepos.length} repositories</span>
      </div>

      {/* Featured active research spanning full feed width */}
      <article className="proj-featured">
        <div className="proj-top">
          <div className="proj-title-wrap">
            <span className="proj-num">{featured.num}</span>
            <h3 className="proj-title">{featured.title}</h3>
          </div>
          <span className="proj-meta">{featured.kind} · {featured.year}</span>
        </div>

        <p className="proj-summary">{featured.summary}</p>

        <ul className="bullet-list">
          {featured.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <div className="pipeline" aria-label="Static analysis pipeline">
          {featured.pipeline.map((step, i) => (
            <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="pipeline-step">{step}</span>
              {i < featured.pipeline.length - 1 && (
                <span className="pipeline-arrow" aria-hidden="true">→</span>
              )}
            </span>
          ))}
        </div>

        <div className="proj-foot" style={{ marginTop: '14px' }}>
          <div className="stack-line">
            {featured.stack.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
          <span className="proj-note">{featured.statusNote}</span>
        </div>
      </article>

      {/* 2-column Bento grid with real technical proof */}
      <div className="proj-bento">
        {work.projects.map((project) => (
          <article key={project.num} className="proj-cell">
            <div>
              <div className="proj-top">
                <div className="proj-title-wrap">
                  <span className="proj-num">{project.num}</span>
                  <h3 className="proj-title">{project.title}</h3>
                </div>
                <span className="proj-meta">{project.kind} · {project.year}</span>
              </div>

              <p className="proj-summary">{project.summary}</p>

              <ul className="bullet-list">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              {project.code && (
                <pre className="code-block"><code>{project.code}</code></pre>
              )}

              {project.specs && (
                <dl className="spec-list">
                  {project.specs.map((row) => (
                    <div key={row.k} className="spec-row">
                      <dt className="spec-k">{row.k}</dt>
                      <dd className="spec-v" style={{ margin: 0 }}>{row.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div className="proj-foot">
              <div className="stack-line">
                {project.stack.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
              {project.source ? (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-link"
                >
                  Source ↗
                </a>
              ) : (
                <span className="proj-note">{project.statusNote}</span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* More on GitHub */}
      <h3 className="sub-band-head">{work.moreTitle}</h3>
      <div className="repo-table">
        {work.moreRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-cell"
          >
            <div>
              <div className="repo-top">
                <span className="repo-name">{repo.name}</span>
                <span className="repo-arrow" aria-hidden="true">↗</span>
              </div>
              <p className="repo-note" style={{ marginTop: '6px' }}>{repo.note}</p>
            </div>
            <span className="repo-tech">{repo.tech}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function RecognitionBand() {
  const { recognition, skills } = siteContent;

  return (
    <section id="recognition" className="band" aria-labelledby="heading-recognition">
      <div className="band-head">
        <h2 id="heading-recognition" className="band-title">{recognition.title}</h2>
        <span className="band-count">{recognition.items.length} entries</span>
      </div>

      <ul>
        {recognition.items.map((item) => (
          <li key={item.title} className="rec-row">
            <span className="rec-year">{item.year}</span>
            <span className="rec-badge">{item.badge}</span>
            <div className="rec-body">
              <span className="rec-title">{item.title}</span>
              <span className="rec-note">{item.note}</span>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="sub-band-head" style={{ borderTop: '1px solid var(--line)' }}>
        {skills.title}
      </h3>
      <div className="skills-row">
        {skills.groups.map((group) => (
          <div key={group.label} className="skill-cell">
            <div className="skill-label">{group.label}</div>
            <p className="skill-list">{group.items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactBand({ copied, onCopy }) {
  const { contact } = siteContent;
  const year = new Date().getFullYear();

  return (
    <section id="contact" aria-labelledby="heading-contact">
      <div className="band-head">
        <h2 id="heading-contact" className="band-title">{contact.title}</h2>
        <span className="band-count">Direct reach</span>
      </div>

      <div className="contact-body">
        <div className="contact-email-group">
          <a href={`mailto:${contact.email}`} className="contact-email">
            {contact.email}
          </a>
          <button
            type="button"
            className={`copy-btn ${copied ? 'is-copied' : ''}`}
            onClick={onCopy}
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
          >
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email copied to clipboard.' : ''}
          </span>
        </div>

        <div className="contact-links">
          {contact.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

      <footer className="feed-footer">
        <span>© {year} {siteContent.person.name}</span>
        <span>{siteContent.person.location}</span>
      </footer>
    </section>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('experience');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = siteContent.nav.map((n) => n.id);
    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 64) {
        setActiveSection('contact');
        return;
      }

      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopyEmail = async () => {
    const email = siteContent.contact.email;
    let didCopy = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const input = document.createElement('input');
        input.value = email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <div className="shell-grid">
        <LeftRail copied={copied} onCopy={handleCopyEmail} />

        <main id="main" className="feed">
          <ExperienceBand />
          <ProjectsBand />
          <RecognitionBand />
          <ContactBand copied={copied} onCopy={handleCopyEmail} />
        </main>
      </div>
    </div>
  );
}
