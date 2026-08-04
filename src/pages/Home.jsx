import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE, EXPERIENCE, PROJECTS } from '../siteConfig.js';
import { getAllPosts, formatDate } from '../lib/posts.js';
import ResumeModal from '../components/ResumeModal.jsx';

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      <section className="hero-grid">
        <div className="hero-left">
          <h1 className="headline">
            {SITE.headlineLead} <span className="hl">{SITE.headlineHighlight}</span> {SITE.headlineTail}
          </h1>
          <p className="hero-bio">{SITE.bio}</p>

          <div className="cta-stack">
            <Link to="/blog" className="btn btn-solid">Read the blog</Link>
            <a href={`mailto:${SITE.email}`} className="btn btn-outline">Get in touch</a>
            <button type="button" className="btn btn-outline" onClick={() => setShowResume(true)}>
              Show resume
            </button>
          </div>

          <div className="working-on">
            <p className="working-on-label">
              <span className="working-on-dot" aria-hidden="true" />
              Currently working on
            </p>
            <p className="working-on-text">{SITE.currentlyWorkingOn}</p>
          </div>
        </div>

        <div className="hero-right">
          <div className="panel-card">
            <div className="panel-head">
              <p className="panel-caption">{SITE.name.toUpperCase()}</p>
              <div className="social-row">
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.94 3.2 9.13 7.64 10.6.56.1.76-.24.76-.54 0-.27-.01-1.15-.02-2.09-3.11.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15A10.7 10.7 0 0 1 12 6.8c.95 0 1.91.13 2.8.38 2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.63 5.25-5.12 5.53.4.35.76 1.04.76 2.1 0 1.52-.01 2.75-.01 3.12 0 .3.2.65.76.54 4.44-1.47 7.64-5.66 7.64-10.6C23.25 5.48 18.27.5 12 .5z" />
                  </svg>
                </a>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.56 20.45h3.56V9H3.56v11.45z" />
                  </svg>
                </a>
                <a href={SITE.gitlab} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitLab">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 21.42 8.53 10.53H2.4l-.9 2.86a1 1 0 0 0 .36 1.11l10.14 6.92zM8.53 10.53h6.94L12 21.42 8.53 10.53zM15.47 10.53 12 21.42l10.14-6.92a1 1 0 0 0 .36-1.11l-.9-2.86h-6.13zM2.4 10.53h6.13L6.6 3.68a.53.53 0 0 0-1.01 0L2.4 10.53zM15.47 10.53h6.13L18.41 3.68a.53.53 0 0 0-1.01 0l-1.93 6.85z" />
                  </svg>
                </a>
                <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X (Twitter)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.65l7.73-8.84L1.24 2.25h6.83l4.72 6.24zm-1.16 17.52h1.83L7.02 4.13H5.06z" />
                  </svg>
                </a>
              </div>
            </div>
            <img className="pfp" src="/pfp.jpg" alt={`Photo of ${SITE.name}`} width="100%" height="auto" />
            <div className="panel-footer">
              <span>{SITE.role.toUpperCase()}</span>
              <span>{SITE.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <p className="label">01 &middot; Experience</p>
        </div>
        <ul className="entry-list">
          {EXPERIENCE.map((job) => (
            <li className="entry" key={job.company + job.period}>
              <details className="entry-details">
                <summary className="entry-head">
                  <span className="entry-title">
                    <h3>{job.company}</h3>
                    <span className="entry-role">{job.role}</span>
                  </span>
                  <span className="entry-meta">
                    <span className="entry-period">{job.period}</span>
                    <svg
                      className="entry-chevron"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="entry-subhead">
                  <span className="muted">{job.location}</span>
                </div>
                <ul className="entry-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <div className="block-head">
          <p className="label">02 &middot; Projects</p>
        </div>
        <ul className="project-list">
          {PROJECTS.map((project) => (
            <li className="project-row" key={project.name}>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-name">
                {project.name}
              </a>
              <span className="project-tagline">{project.tagline}</span>
              <span className="stack-inline">{project.stack.join(' / ')}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <div className="block-head">
          <p className="label">03 &middot; Writing</p>
        </div>
        {recentPosts.length > 0 ? (
          <ul className="post-preview-list">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="post-preview-title">{post.title}</Link>
                <span className="post-preview-date">{formatDate(post.pubDate)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Nothing published yet.</p>
        )}
        <p className="all-posts"><Link to="/blog">All posts &rarr;</Link></p>
      </section>

      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
    </>
  );
}
