interface SectionTitleProps {
  eyebrow: string;
  title: string;
  lead?: string;
}

export default function SectionTitle({ eyebrow, title, lead }: SectionTitleProps) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="mb-2 text-xs font-medium tracking-[0.3em] text-aqua-500">
        {eyebrow}
      </p>
      <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-2xl text-sm text-ink-soft md:text-base">{lead}</p>}
      <div className="light-line mt-6" aria-hidden="true" />
    </div>
  );
}
