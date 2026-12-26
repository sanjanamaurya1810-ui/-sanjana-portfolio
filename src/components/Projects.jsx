import { CheckCircle2, Clock, ExternalLink, FolderPlus, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

function ProjectVisualGraphic() {
  return (
    <svg
      className="project-visual-svg"
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="90" cy="110" r="4" fill="#ddd6fe" />
      <circle cx="195" cy="72" r="5" fill="#c4b5fd" />
      <circle cx="315" cy="118" r="6" fill="#a78bfa" />
      <circle cx="145" cy="212" r="5" fill="#c4b5fd" />
      <circle cx="268" cy="228" r="4.5" fill="#ddd6fe" />
      <circle cx="355" cy="198" r="3.5" fill="#ede9fe" />
      <circle cx="220" cy="152" r="9" fill="rgba(196, 181, 253, 0.25)" stroke="#ddd6fe" strokeWidth="1.5" />
      <path
        d="M90 110L195 72L315 118L220 152L90 110ZM90 110L145 212L220 152L268 228L315 118L355 198L268 228M145 212L268 228"
        stroke="rgba(221, 214, 254, 0.34)"
        strokeWidth="1.2"
      />
      <circle cx="220" cy="152" r="44" stroke="rgba(196, 181, 253, 0.16)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="220" cy="152" r="88" stroke="rgba(196, 181, 253, 0.12)" strokeWidth="1" strokeDasharray="3 8" />
    </svg>
  );
}

export default function Projects() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <SectionHeading
          eyebrow="Projects"
          title="Currently building & learning"
          subtitle="A space dedicated to practical AI projects. Each entry is configured in one editable file so new builds can be added seamlessly."
        />

        <div className="projects-stack">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-visual">
                <ProjectVisualGraphic />
                <span className="project-status-pill">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{project.status}</span>
                </span>
                <div className="project-visual-footer">
                  <p className="project-visual-label">Featured Build</p>
                  <p className="project-visual-title">{project.name}</p>
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="project-name">{project.name}</h3>

                <p className="project-description">{project.description}</p>

                {project.highlights?.length > 0 && (
                  <ul className="project-highlights" aria-label="Learning focus">
                    {project.highlights.map((item) => (
                      <li key={item} className="project-highlight-item">
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.tags?.length > 0 && (
                  <ul className="project-tags" aria-label="Project topics">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-actions">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Github size={17} aria-hidden="true" />
                      <span>View Source</span>
                    </a>
                  ) : (
                    <span className="project-note">
                      <Clock size={16} aria-hidden="true" />
                      <span>In active development — repository link can be added when ready.</span>
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          <div className="future-project-slot">
            <div className="future-project-info">
              <div className="future-project-icon" aria-hidden="true">
                <FolderPlus size={20} />
              </div>
              <div>
                <h3 className="future-project-title">More projects coming soon</h3>
                <p className="future-project-text">
                  This showcase is structured for easy updates as new AI and Python projects are built.
                </p>
              </div>
            </div>
            <span className="future-project-code">src/data/portfolioData.js</span>
          </div>
        </div>
      </div>
    </section>
  );
}
