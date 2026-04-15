export default function SectionWrapper({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`section relative ${className}`}
    >
      <div className="grid-overlay" />
      <div className="scanline-overlay" />
      {children}
    </section>
  );
}
