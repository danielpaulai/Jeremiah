import { Section, Pull } from "./Section";

const tiers = [
  {
    name: "Rebel Scorecard",
    role: "Tier 0 — The Magnet",
    price: "Free",
    purpose:
      "20-question diagnostic. Outputs a personalized PDF + Rebel Score. Captures email + qualifies intent.",
    target: "Cold traffic from LinkedIn, Nas Academy stages, Robbins events.",
    cadence: "Always-on, evergreen.",
    metric: "5,000 quiz completions / Year 1.",
    keep: true,
  },
  {
    name: "The Rebel Sprint",
    role: "Tier 1 — The Application",
    price: "$497",
    purpose:
      "3-week async cohort inside Skool. Self-paced + 2 group calls. Buyers complete a Rebel Scorecard as their Week 1 deliverable. Acts as the qualifier for the Intensive.",
    target: "$0–$500K founders ready to invest small.",
    cadence: "Quarterly cohorts (4 / year).",
    metric: "30 buyers per cohort × 4 = $59K.",
    keep: true,
  },
  {
    name: "The Rebel Roadmap",
    role: "Tier 2 — Hero Offer",
    price: "$2,500",
    purpose:
      "30-day done-with-you intensive. Custom 5-Agent Ghost Stack architected for their business + signature talk drafted + sales asset shipped. This is what you actually sell.",
    target: "$500K–$3M ARR Sovereign Architects.",
    cadence: "1–3 clients / month, manual scheduling.",
    metric: "24 clients × $2,500 = $60K.",
    keep: true,
    hero: true,
  },
  {
    name: "The Beyond Inner Circle",
    role: "Tier 3 — Recurring Engine",
    price: "$97/mo",
    purpose:
      "Skool-hosted community. Weekly Ghost Library drops, monthly Stage Roast (live), quarterly IRL.",
    target: "Roadmap graduates + Sprint top performers.",
    cadence: "Always-on. Sticky retention.",
    metric: "60 members × $97 × 12 = $69K.",
    keep: true,
  },
  {
    name: "The Sovereign Mastermind",
    role: "Tier 4 — Premium Anchor",
    price: "$15K–$25K / yr",
    purpose:
      "Application only. 12 months. Quarterly IRL retreats (Bali / Bintan / KL), monthly hot-seats, M&A intros via Edenity, AWS sandbox access.",
    target: "$1M+ founders. Architects already on the exit ladder.",
    cadence: "Cap at 12 members. Year 2 priority — pre-sell in Year 1.",
    metric: "Year 2 anchor — $180K–$300K.",
    keep: true,
  },
  {
    name: "The Rebel Riot Workshop",
    role: "DRAFT — KILL",
    price: "$147",
    purpose:
      "Originally drafted as a 90-min live workshop. Cut from public ladder.",
    target: "—",
    cadence: "—",
    metric: "—",
    keep: false,
  },
];

export function Ladder() {
  return (
    <Section
      id="ladder"
      number="04"
      eyebrow="Offer architecture"
      title={
        <>
          Move the gravity <em className="text-ember-400">up.</em>
        </>
      }
      intro={
        <>
          The intake drafted six tiers. We compress to five and move the
          center of gravity from $147 to $2,500. The $147 workshop attracts
          tire-kickers and trains the market that you&rsquo;re a trainer. You&rsquo;re not.
          You&rsquo;re an exited operator. Price like one.
        </>
      }
    >
      <Pull>
        Kill the $147. Promote the $2,500. Use the Sprint as the
        application step. Use the Scorecard as the magnet. Everything else is
        scaffolding.
      </Pull>

      <div className="grid gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
        {tiers.map((t) => (
          <article
            key={t.name}
            className={`bg-ink-900 p-8 md:p-10 grid md:grid-cols-[260px_1fr_220px] gap-8 items-start ${
              !t.keep ? "opacity-40" : ""
            } ${t.hero ? "ring-1 ring-ember-500/40" : ""}`}
          >
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ember-500 mb-2">
                {t.role}
              </div>
              <h3
                className={`font-display text-3xl leading-tight ${
                  !t.keep ? "line-through text-ink-100/50" : ""
                }`}
              >
                {t.name}
              </h3>
              <div className="font-mono text-2xl text-white mt-3">
                {t.price}
              </div>
              {t.hero && (
                <div className="mt-3 inline-block text-[10px] uppercase tracking-widest text-ember-400 border border-ember-500/40 rounded-full px-2 py-0.5">
                  Hero offer
                </div>
              )}
              {!t.keep && (
                <div className="mt-3 inline-block text-[10px] uppercase tracking-widest text-ink-100/40 border border-white/10 rounded-full px-2 py-0.5">
                  Cut from public ladder
                </div>
              )}
            </div>

            <div>
              <p className="text-ink-100/80 leading-relaxed">{t.purpose}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 text-xs text-ink-100/60">
                <Detail k="Target" v={t.target} />
                <Detail k="Cadence" v={t.cadence} />
              </div>
            </div>

            <div>
              <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-2">
                Year 1 contribution
              </div>
              <div className="text-ink-100/80 text-sm leading-relaxed">
                {t.metric}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest text-ink-100/40 mb-1">
        {k}
      </div>
      <div className="text-ink-100/80">{v}</div>
    </div>
  );
}
