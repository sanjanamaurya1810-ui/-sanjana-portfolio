import { BookOpen, Compass, Palette, RefreshCw, Target, Zap } from 'lucide-react';
import { strengths } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  zap: Zap,
  target: Target,
  palette: Palette,
  compass: Compass,
  refresh: RefreshCw,
  bookOpen: BookOpen,
};

export default function Strengths() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="strengths" className="section section-subtle">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <SectionHeading
          eyebrow="Strengths"
          title="How I approach learning & engineering"
          subtitle="Core qualities that guide my work, collaboration, and steady growth in Artificial Intelligence."
          align="center"
        />

        <ul className="strengths-grid">
          {strengths.map((item) => {
            const Icon = iconMap[item.icon] || Zap;
            return (
              <li key={item.title} className="strength-card">
                <div className="strength-header">
                  <div className="strength-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="strength-index" aria-hidden="true">
                    {item.index}
                  </span>
                </div>
                <h3 className="strength-title">{item.title}</h3>
                <p className="strength-description">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
