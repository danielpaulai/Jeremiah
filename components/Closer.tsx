export function Closer() {
  return (
    <section className="relative px-6 py-32 overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 ember-glow pointer-events-none" />
      <div className="relative max-w-5xl mx-auto text-center">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500 mb-6">
          The one thing
        </div>
        <h2 className="font-display text-4xl md:text-7xl leading-[1.05] tracking-tight text-balance">
          $150K is not the goal.
          <br />
          The <em className="text-ember-400">owned funnel</em> is the goal.
        </h2>
        <p className="mt-10 text-lg md:text-xl text-ink-100/70 max-w-2xl mx-auto leading-relaxed text-balance">
          $150K is a lagging indicator that the funnel works. If by end of Q2
          you have one diagnostic live, one Skool community paid, one signature
          talk recorded, one sales page on Vercel, and 1,000 names on your list —
          you will hit $150K without trying.
        </p>
        <p className="mt-6 text-lg md:text-xl text-white max-w-2xl mx-auto leading-relaxed text-balance">
          If you don&rsquo;t have those five things, no amount of stage time
          will save you.
        </p>
        <div className="mt-16 inline-flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-100/40">
            Stop building the empire.
          </span>
          <span className="font-display italic text-2xl md:text-3xl text-ember-400 mt-2">
            Build the funnel. The empire is the byproduct.
          </span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-16 text-sm text-ink-100/40">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-display italic text-2xl text-ember-500 mb-3">
            J.
          </div>
          <p className="leading-relaxed">
            The Beyond Monetization Playbook. A 90-day operating plan for
            Jeremiah Su, prepared by Daniel Paul. Built on April 30, 2026.
          </p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-100/30 mb-3">
            Source material
          </div>
          <ul className="space-y-1.5">
            <li>Jeremiah&rsquo;s intake (April 2026)</li>
            <li>Public profiles + interview archive</li>
            <li>Mentor archetype research (15 creators)</li>
            <li>Verified open-source repo audit</li>
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-100/30 mb-3">
            Repository
          </div>
          <a
            href="https://github.com/danielpaulai/Jeremiah"
            target="_blank"
            rel="noreferrer"
            className="hover:text-ember-400 transition"
          >
            github.com/danielpaulai/Jeremiah ↗
          </a>
          <p className="mt-3 text-xs leading-relaxed">
            Fork it, edit it, redeploy it. Living document.
          </p>
        </div>
      </div>
    </footer>
  );
}
