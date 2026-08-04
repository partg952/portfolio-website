import { useEffect, useRef } from 'react';
import { SITE, RESUME } from '../siteConfig.js';

export default function ResumeModal({ onClose }) {
  const dialogRef = useRef(null);

  // Close on Escape, and trap initial focus on the dialog for accessibility.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();
    // Prevent the page from scrolling behind the modal while it's open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="resume-backdrop" onClick={handleBackdropClick}>
      <div
        className="resume-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${SITE.name} — Resume`}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="resume-modal-bar">
          <span className="resume-modal-title">Resume</span>
          <div className="resume-modal-actions">
            <a
              href={SITE.resume}
              download="parth-sharma-resume.pdf"
              className="btn btn-outline resume-download-btn"
            >
              Download PDF
            </a>
            <button type="button" className="resume-close" onClick={onClose} aria-label="Close resume">
              &times;
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <header className="resume-header">
            <h2>{SITE.name}</h2>
            <p className="muted">{SITE.location}</p>
            <p className="resume-contact">
              {SITE.phone} &middot; <a href={`mailto:${SITE.email}`}>{SITE.email}</a> &middot;{' '}
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a> &middot;{' '}
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> &middot;{' '}
              <a href={SITE.gitlab} target="_blank" rel="noopener noreferrer">GitLab</a>
            </p>
          </header>

          <section className="resume-section">
            <h3 className="resume-section-title">Education</h3>
            <div className="resume-entry">
              <div className="resume-entry-head">
                <strong>{RESUME.education.school}</strong>
                <span className="muted">{RESUME.education.period}</span>
              </div>
              <div className="resume-entry-sub">
                <em>{RESUME.education.degree}</em>
                <span className="muted">{RESUME.education.location}</span>
              </div>
            </div>
          </section>

          <section className="resume-section">
            <h3 className="resume-section-title">Experience</h3>
            {RESUME.experience.map((job) => (
              <div className="resume-entry" key={job.company + job.period}>
                <div className="resume-entry-head">
                  <strong>{job.company}</strong>
                  <span className="muted">{job.period}</span>
                </div>
                <div className="resume-entry-sub">
                  <em>{job.role}</em>
                  <span className="muted">{job.location}</span>
                </div>
                <ul className="resume-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h3 className="resume-section-title">Projects</h3>
            {RESUME.projects.map((project) => (
              <div className="resume-entry" key={project.name}>
                <div className="resume-entry-head">
                  <strong>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">{project.name}</a>
                  </strong>
                  <span className="muted">{project.stack.join(', ')}</span>
                </div>
                <ul className="resume-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-section">
            <h3 className="resume-section-title">Technical Skills</h3>
            <ul className="resume-skills">
              {RESUME.skills.map((group) => (
                <li key={group.category}>
                  <strong>{group.category}:</strong> {group.items.join(', ')}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
