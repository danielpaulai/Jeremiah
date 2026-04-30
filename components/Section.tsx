import { cn } from "@/lib/utils";

export function Section({
  id,
  number,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 px-6 py-24 md:py-32 border-b border-white/5",
        className
      )}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500">
            {number}
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-100/40">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-4xl text-balance">
          {title}
        </h2>
        {intro && (
          <div className="mt-8 max-w-3xl text-lg text-ink-100/70 leading-relaxed text-balance">
            {intro}
          </div>
        )}
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Pull({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-10 pl-6 border-l-2 border-ember-500 font-display italic text-2xl md:text-3xl leading-snug text-white/90 max-w-3xl">
      {children}
    </blockquote>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-ink-100/70">
      {children}
    </span>
  );
}
