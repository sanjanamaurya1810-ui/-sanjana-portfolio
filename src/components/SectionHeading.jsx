export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <div className={`section-heading${isCentered ? ' section-heading--center' : ''}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
