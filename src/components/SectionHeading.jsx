export default function SectionHeading({ kicker, title, description, className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
