import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-green">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green" />
        {eyebrow}
      </div>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-sm text-muted md:text-base">{intro}</p>}
    </Reveal>
  );
}
