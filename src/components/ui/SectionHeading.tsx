import Reveal from './Reveal';

interface Props {
  index: string;
  label: string;
  title: string;
  accent?: string;
  desc?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ index, label, title, accent, desc, align = 'left' }: Props) {
  const parts = accent ? title.split(accent) : [title];
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-mono text-[11px] text-neon">{index}</span>
        <span className="h-px w-10 bg-neon/60 shadow-glow" />
        <span className="mono-label">{label}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {parts[0]}
        {accent && <span className="neon-text">{accent}</span>}
        {parts[1]}
      </h2>
      {desc && <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-mute ${align === 'center' ? 'mx-auto' : ''}`}>{desc}</p>}
    </Reveal>
  );
}
