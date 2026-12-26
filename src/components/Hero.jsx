import { ArrowRight, Brain, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';

function AiOrbitGraphic() {
  return (
    <svg
      className="monogram-orbit-svg"
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer dashed orbital ring */}
      <circle
        cx="180"
        cy="180"
        r="166"
        stroke="rgba(124, 58, 237, 0.24)"
        strokeWidth="1.25"
        strokeDasharray="6 8"
      />
      {/* Middle subtle ring */}
      <circle cx="180" cy="180" r="144" stroke="rgba(23, 37, 84, 0.12)" strokeWidth="1" />

      {/* Subtle AI neural connections */}
      <path
        d="M66 94L114 58M294 94L246 58M66 266L114 302M294 266L246 302"
        stroke="rgba(139, 92, 246, 0.3)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M28 180H62M298 180H332"
        stroke="rgba(124, 58, 237, 0.26)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Orbital node dots */}
      <circle cx="180" cy="14" r="5" fill="#7c3aed" />
      <circle cx="180" cy="14" r="10" fill="rgba(124, 58, 237, 0.16)" />

      <circle cx="324" cy="96" r="4.5" fill="#172554" />
      <circle cx="324" cy="96" r="9" fill="rgba(23, 37, 84, 0.12)" />

      <circle cx="36" cy="264" r="4.5" fill="#8b5cf6" />
      <circle cx="36" cy="264" r="9" fill="rgba(139, 92, 246, 0.18)" />

      <circle cx="298" cy="298" r="3.5" fill="#a78bfa" />
      <circle cx="62" cy="62" r="3.5" fill="#6d28d9" />
      <circle cx="28" cy="180" r="3" fill="#a78bfa" />
      <circle cx="332" cy="180" r="3" fill="#7c3aed" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={15} aria-hidden="true" />
            <span>{profile.role}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-title-accent">{profile.name}</span>
          </h1>

          <p className="hero-tagline">&ldquo;{profile.tagline}&rdquo;</p>

          <p className="hero-intro">{profile.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-meta">
            <span className="hero-meta-item">
              <GraduationCap size={17} aria-hidden="true" />
              <span>B.Tech CSE · {profile.specialization}</span>
            </span>
            <span className="hero-meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="monogram-showcase" role="img" aria-label={`${profile.name} monogram ${profile.monogram}`}>
            <div className="monogram-glow" aria-hidden="true" />
            <AiOrbitGraphic />

            <div className="monogram-circle">
              <div className="monogram-circle-inner">
                <svg
                  className="monogram-grid-svg"
                  viewBox="0 0 260 260"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="130" cy="130" r="102" stroke="rgba(221, 214, 254, 0.16)" strokeWidth="1" />
                  <circle cx="130" cy="130" r="78" stroke="rgba(221, 214, 254, 0.12)" strokeWidth="1" strokeDasharray="3 5" />
                  <path
                    d="M42 96L82 118M178 142L218 164M92 48L114 82M146 178L168 212"
                    stroke="rgba(196, 181, 253, 0.22)"
                    strokeWidth="1"
                  />
                  <circle cx="82" cy="118" r="2.5" fill="#ddd6fe" />
                  <circle cx="178" cy="142" r="2.5" fill="#ddd6fe" />
                  <circle cx="114" cy="82" r="2" fill="#c4b5fd" />
                  <circle cx="146" cy="178" r="2" fill="#c4b5fd" />
                </svg>

                <span className="monogram-initials" aria-hidden="true">
                  {profile.monogram}
                </span>
                <span className="monogram-sublabel" aria-hidden="true">
                  AI &middot; ML &middot; Python
                </span>
              </div>
            </div>

            <div className="profile-top-chip" aria-hidden="true">
              <span className="status-dot" />
              <span>AI Student</span>
            </div>

            <div className="profile-float-card" aria-hidden="true">
              <div className="profile-float-icon">
                <Brain size={18} />
              </div>
              <div>
                <p className="profile-float-label">Current Project</p>
                <p className="profile-float-value">PredictIQ AI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
