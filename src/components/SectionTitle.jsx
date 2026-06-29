export default function SectionTitle({ label, title, subtitle, light = false }) {
  return (
    <div className="text-center mb-12 md:mb-14">
      {label && (
        <span className="luxury-label">{label}</span>
      )}
      <h2 className={`luxury-heading mt-3 ${light ? "text-white" : "text-nbe-dark"}`}>
        {title}
      </h2>
      <div className="luxury-divider mx-auto mt-4" />
      {subtitle && (
        <p className={`mt-4 max-w-2xl mx-auto text-base ${light ? "text-gray-300" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function SectionTitleLeft({ label, title, subtitle, light = false }) {
  return (
    <div className="mb-8">
      {label && <span className="luxury-label">{label}</span>}
      <h2 className={`luxury-heading mt-3 ${light ? "text-white" : "text-nbe-dark"}`}>{title}</h2>
      <div className="luxury-divider-left mt-4" />
      {subtitle && (
        <p className={`mt-4 leading-relaxed ${light ? "text-gray-300" : "text-gray-600"}`}>{subtitle}</p>
      )}
    </div>
  );
}
