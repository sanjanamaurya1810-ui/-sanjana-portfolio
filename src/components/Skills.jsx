import { Database, GitBranch, Puzzle, Sigma, Sparkles, Table2, Terminal } from 'lucide-react';
import { skills } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  terminal: Terminal,
  database: Database,
  sigma: Sigma,
  table: Table2,
  gitBranch: GitBranch,
  sparkles: Sparkles,
  puzzle: Puzzle,
};

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="section section-subtle">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & foundations I work with"
          subtitle="Core programming, data, and problem-solving skills supporting my journey toward becoming an AI Engineer."
          align="center"
        />

        <ul className="skills-grid">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon] || Terminal;
            return (
              <li key={skill.name} className="skill-card">
                <div className="skill-card-top">
                  <div className="skill-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="skill-category">{skill.category}</span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-description">{skill.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
