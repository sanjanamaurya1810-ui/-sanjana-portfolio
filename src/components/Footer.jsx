import { footerText, navLinks, profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <div>
              <p className="footer-brand-name">{profile.name}</p>
              <p className="footer-brand-role">{profile.role}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="footer-nav">
              <li>
                <a href="#home">Home</a>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-credit">{footerText.credit}</p>
          <p>{footerText.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
