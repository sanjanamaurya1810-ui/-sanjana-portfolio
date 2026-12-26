import { BarChart3, Brain, Code2, Cpu, Lightbulb, Sparkles } from 'lucide-react';
import { about } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  brain: Brain,
  cpu: Cpu,
  code: Code2,
  barChart: BarChart3,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
};

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <SectionHeading eyebrow={about.eyebrow} title={about.heading} />

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-text">
                {paragraph}
              </p>
            ))}

            <div className="about-focus-list">
              {about.educationDetails.map((item) => (
                <div key={item.label} className="about-focus-card">
                  <p className="about-focus-label">{item.label}</p>
                  <p className="about-focus-value">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="interests-panel" aria-label="Areas of interest">
            <h3 className="interests-title">Core Interests</h3>
            <ul className="interests-grid">
              {about.interests.map((interest) => {
                const Icon = iconMap[interest.icon] || Sparkles;
                return (
                  <li key={interest.label} className="interest-pill">
                    <Icon size={18} aria-hidden="true" />
                    <span>{interest.label}</span>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
