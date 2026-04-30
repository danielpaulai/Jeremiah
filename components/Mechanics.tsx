import { Section, Pull } from "./Section";

const plays = [
  {
    n: "01",
    from: "Hormozi",
    name: "The Value Equation, weaponized as a sales tool",
    formula: "Dream Outcome × Perceived Likelihood / (Time Delay × Effort)",
    play:
      "Build a one-page Value Equation worksheet. Prospects fill it out on the Roadmap sales call. They quantify their own pain. You quote against the number they wrote — not against your own price anchor.",
    outcome:
      "Conversion goes up. Discounting goes down. Buyers feel they decided.",
    where: "Use on every Roadmap sales call from Wk 4 forward.",
  },
  {
    n: "02",
    from: "Brunson",
    name: "The Perfect Webinar, recompiled as your signature talk",
    formula:
      "Hook → Origin Story → 3 Secrets → Stack & Close → Risk Reversal",
    play:
      "Your 45-min Signature Talk follows this exact structure. Hook = the 35-staff agency you exited. Origin = the 2025 burnout. 3 Secrets = Riot, Ghost, Stage. Stack = the Roadmap. Close = today-only application bonus. Record it once. Run it on Nas stages, SR stages, your own webinars, your own podcast. One asset, infinite channels.",
    outcome: "5–15% cold-traffic conversion to $497–$2,500 offers. Documented.",
    where: "Talk recorded by Wk 3. Live-run on a SR stage by Wk 8.",
  },
  {
    n: "03",
    from: "Chris Do",
    name: "Outcome-not-time pricing reframe",
    formula: "Question → Reframe → Outcome → Silence",
    play:
      "When a prospect asks 'how many calls?' or 'how long is the Sprint?' — never answer the literal question. Reframe: 'You're not buying 3 calls. You're buying a 90-day repositioning that adds $500K to your enterprise value.' Then stop talking. The silence does the closing.",
    outcome:
      "Pricing conversations stop being haggling. Buyers feel the gravity of the outcome, not the cost of the inputs.",
    where: "Train your ops manager + future closers on this exact pattern.",
  },
  {
    n: "04",
    from: "Vishen",
    name: "A-Fest curation — friction is positioning",
    formula: "Application form → income / intent filter → curated yes",
    play:
      "Mastermind and Roadmap should be application-only. Three questions: ARR band, current bottleneck, why now. Reject 30% on principle. The rejections are your marketing — referrals say 'I got in' and that creates demand.",
    outcome:
      "The room becomes the product. Members pay more for who's next to them than for what you teach.",
    where: "Apply to the Sovereign Mastermind from Day 1. Apply to Roadmap by Wk 9.",
  },
];

export function Mechanics() {
  return (
    <Section
      id="mechanics"
      number="08"
      eyebrow="Stolen plays"
      title={
        <>
          Steal these <em className="text-ember-400">verbatim.</em>
        </>
      }
      intro={
        <>
          Don&rsquo;t reinvent. Four mechanics, fully tested by people who
          built nine-figure businesses. Each one solves a specific problem in
          the funnel you&rsquo;re building. Run them as written.
        </>
      }
    >
      <Pull>
        Originality is overrated. Distribution is everything. These plays work
        because they&rsquo;ve been pressure-tested through millions of dollars
        of ad spend by other people. Use them.
      </Pull>

      <div className="space-y-6">
        {plays.map((p) => (
          <article
            key={p.n}
            className="rounded-2xl border border-white/10 bg-ink-900 overflow-hidden grid md:grid-cols-[120px_1fr]"
          >
            <div className="bg-gradient-to-b from-ember-500/20 to-transparent p-8 border-b md:border-b-0 md:border-r border-white/5">
              <div className="font-display text-6xl text-ember-400 leading-none">
                {p.n}
              </div>
              <div className="mt-4 text-[10px] uppercase tracking-widest text-ink-100/50">
                From
              </div>
              <div className="text-white text-sm font-medium">{p.from}</div>
            </div>
            <div className="p-8">
              <h3 className="font-display text-2xl md:text-3xl mb-3 leading-tight">
                {p.name}
              </h3>
              <div className="font-mono text-xs text-signal-400 mb-6 px-3 py-2 bg-white/5 rounded-md inline-block">
                {p.formula}
              </div>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <Block label="The play">{p.play}</Block>
                <Block label="The outcome">{p.outcome}</Block>
                <Block label="When you use it">{p.where}</Block>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest text-ember-500 mb-2">
        {label}
      </div>
      <p className="text-ink-100/80 leading-relaxed">{children}</p>
    </div>
  );
}
