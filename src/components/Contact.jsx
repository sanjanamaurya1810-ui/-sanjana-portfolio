import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { contactDetails, contactEmail } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
};

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Please share at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setSubmittedMessage({
      name: trimmedName,
      mailtoHref: `mailto:${contactEmail}?subject=${subject}&body=${body}`,
    });
    setFormData(initialForm);
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedMessage(null);
  };

  return (
    <section id="contact" className="section">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Feel free to reach out for AI learning discussions, collaborations, internships, or exciting ideas."
        />

        <div className="contact-grid">
          <div className="contact-info-panel">
            <p className="contact-intro">
              You can connect with me directly via email, LinkedIn, or GitHub using the links below.
            </p>

            {contactDetails.map((item) => {
              const Icon = iconMap[item.icon] || Mail;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="contact-card"
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={
                    item.external
                      ? `${item.label}: ${item.value} (opens in a new tab)`
                      : `Send email to ${item.value}`
                  }
                >
                  <div className="contact-card-main">
                    <div className="contact-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="contact-label">{item.label}</p>
                      <p className="contact-value">{item.value}</p>
                    </div>
                  </div>
                  <span className="contact-link-action" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="contact-form-card">
            {submittedMessage ? (
              <div className="form-success" role="status" aria-live="polite">
                <div className="form-success-icon" aria-hidden="true">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="form-success-title">Thank you, {submittedMessage.name}!</h3>
                <p className="form-success-text">
                  Your message is ready to send. Since this portfolio runs without a backend server,
                  click the button below to open your email app with your message pre-filled to{' '}
                  <a href={`mailto:${contactEmail}`} className="inline-email-link">
                    {contactEmail}
                  </a>
                  .
                </p>
                <div className="form-success-actions">
                  <a href={submittedMessage.mailtoHref} className="btn btn-primary">
                    <Mail size={17} aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={handleReset}>
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`form-input${errors.name ? ' has-error' : ''}`}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`form-input${errors.email ? ' has-error' : ''}`}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Share a message, project idea, or question..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`form-textarea${errors.message ? ' has-error' : ''}`}
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-primary">
                  <Send size={17} aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                <p className="form-note">
                  Messages open in your default email app after validation — no backend required.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
