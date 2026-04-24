interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description: string;
  centered?: boolean;
}

export function SectionHeading({ eyebrow, title, description, centered = true }: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <span className="inline-flex rounded-full border border-primary-100 bg-primary-50 px-4 py-1 text-sm font-semibold text-primary-700">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="section-title mt-4">{title}</h2>
      <p className="section-copy">{description}</p>
    </div>
  );
}
