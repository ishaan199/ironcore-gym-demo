interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlightedWord?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  highlightedWord,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center" : "text-left"}`}>
      {badge && (
        <span className="inline-block py-1 px-3.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold tracking-wider uppercase text-xs mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
        {title}{" "}
        {highlightedWord && (
          <span className="text-accent">{highlightedWord}</span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted max-w-2xl text-base md:text-lg mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
