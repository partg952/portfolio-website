import { Link } from 'react-router-dom';
import { SITE } from '../siteConfig.js';
import { useTheme } from '../lib/useTheme.js';

export default function Layout({ children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page-frame">
      <div className="page-inner">
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" to="/">{SITE.name}</Link>
            <nav className="nav">
              <Link to="/">Home</Link>
              <Link to="/blog">Blog</Link>
            </nav>
            <div className="header-right">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {SITE.status}
              </span>
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <div className="footer-inner">
            <p className="muted">&copy; {new Date().getFullYear()} {SITE.name}.</p>
            <a href={`https://github.com/${SITE.github?.split('/').pop() ?? ''}`} className="muted footer-handle">
              @{SITE.github?.split('/').pop()}
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
