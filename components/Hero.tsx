export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-24 px-6 overflow-hidden border-b border-white/5"
    >
      <div className="absolute inset-0 ember-glow pointer-events-none" />
      <div
        className="absolute inset-0 bg-grid bg-[size:60px_60px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] pointer-events-none"
        aria-hidden
      />
      <div className="relative max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-10 bg-ember-500" />
          <span className="text-xs uppercase tracking-[0.3em] text-ember-400">
            Strategy Memo &middot; April 2026
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] tracking-tight text-balance">
          Stop renting <em className="text-ember-400">other people&rsquo;s</em>
          <br />
          stages. <span className="italic">Build the funnel.</span>
        </h1>

        <p className="mt-10 max-w-2xl text-lg md:text-xl text-ink-100/70 leading-relaxed text-balance">
          A 90-day operating plan to turn Jeremiah Su&rsquo;s stage authority,
          exit credibility, and AI-native expertise into an owned funnel that
          clears <span className="text-white font-medium">$150K in Year 1</span>
          {" "}without recreating the 35-staff agency he just left.
        </p>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
          {[
            { k: "Year 1 target", v: "$150K", sub: "conservative — push to $300K" },
            { k: "Hero offer", v: "$2.5K", sub: "the Rebel Roadmap intensive" },
            { k: "Margin floor", v: "70%", sub: "AI-native, low fixed cost" },
            { k: "Day-1 priority", v: "1 funnel", sub: "owned, on your domain" },
          ].map((s) => (
            <div key={s.k} className="bg-ink-900 p-5">
              <div className="text-[10px] uppercase tracking-widest text-ink-100/40">
                {s.k}
              </div>
              <div className="font-display text-3xl mt-2">{s.v}</div>
              <div className="text-xs text-ink-100/50 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4 text-sm text-ink-100/50">
          <span>Prepared for: Jeremiah Su</span>
          <span className="text-ink-100/20">/</span>
          <span>By: Daniel Paul</span>
          <span className="text-ink-100/20">/</span>
          <span>Built with research on Chris Do, Russell Brunson, Mindvalley, Tony Robbins, Dan Martell</span>
        </div>
      </div>
    </section>
  );
}
