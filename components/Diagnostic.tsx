import { Section, Pull } from "./Section";
import { AlertTriangle, Target, Zap } from "lucide-react";

const struggles = [
  {
    rank: "01",
    title: "You don't have a single owned funnel.",
    detail:
      "Every dollar you make right now flows through someone else's stage — Nas, Success Resources, ad-hoc clients. You are renting distribution. The day a partner re-prioritizes, your revenue evaporates. Until you have one diagnostic-to-offer funnel running on your own domain with your own list, nothing else matters. This is the only Q2 priority.",
    fix: "Ship the Rebel Scorecard + a single sales page on your own Vercel-hosted domain by end of Week 4.",
  },
  {
    rank: "02",
    title: "You're priced like a trainer, not an exited founder.",
    detail:
      "You ran a 35-person shop that served Disney, Alibaba, Netflix, Rolls-Royce. That credential, in Asia, is worth $10K–$25K per client engagement, not $497. Your draft ladder has the right shape — but the wrong center of gravity. Move it up. The $2,500 Intensive is your hero offer, not the $147 workshop.",
    fix: "Kill the $147 workshop as a public offer. Make the Sprint ($497) the application step into the $2,500 Intensive.",
  },
  {
    rank: "03",
    title: "Planning paralysis is structural, not character.",
    detail:
      "You will not solve it with discipline. You self-identify as Thinker + Doer — and you are. You are not a planner. Trying to be one is the trap. Solve it by building the org around the bug: an EA + a fractional ops/PM + a Notion OS where every offer is a template. Your job is on stage and on camera. Everything else is delegated or automated.",
    fix: "Hire a fractional ops manager (Singapore or Manila) before hiring a second creator. Buy back time before buying brand.",
  },
];

export function Diagnostic() {
  return (
    <Section
      id="diagnostic"
      number="01"
      eyebrow="Where you actually are"
      title={
        <>
          You have the vibe.
          <br />
          <em className="text-ember-400">You don&rsquo;t have the system.</em>
        </>
      }
      intro={
        <>
          The intake reads like a manifesto. Beautiful. But three structural
          problems are quietly compounding under all the language. If we don&rsquo;t
          fix them by end of Q2, the $150K target slides into 2027 and
          &ldquo;The Beyond&rdquo; stays a vibe instead of a business.
        </>
      }
    >
      <Pull>
        Your &ldquo;self&rdquo; is your Year 1 advantage and your Year 3 risk.
        Productize the soul before it productizes you.
      </Pull>

      <div className="grid gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
        {struggles.map((s, i) => (
          <div
            key={s.rank}
            className="bg-ink-900 p-8 md:p-12 grid md:grid-cols-[120px_1fr_1fr] gap-8"
          >
            <div className="flex md:flex-col items-baseline gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ember-500">
                Risk
              </span>
              <span className="font-display text-5xl text-ember-400">
                {s.rank}
              </span>
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight mb-4">
                {s.title}
              </h3>
              <p className="text-ink-100/70 leading-relaxed">{s.detail}</p>
            </div>
            <div className="border-l-0 md:border-l md:border-white/5 md:pl-8">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-signal-400" />
                <span className="text-[10px] uppercase tracking-widest text-signal-400">
                  The fix
                </span>
              </div>
              <p className="text-ink-100/80 leading-relaxed text-sm">{s.fix}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-4">
        <StatTile
          icon={<Target className="w-5 h-5" />}
          label="Validated, but blind"
          body="You have paying members and over-capacity events — but no CAC, no LTV, no NPS. You're flying without a cockpit."
        />
        <StatTile
          icon={<AlertTriangle className="w-5 h-5" />}
          label="Self as moat, self as bottleneck"
          body="The Jeremiah Factor brings them in. But if every session is you, you've built a high-paying job, not a business."
        />
        <StatTile
          icon={<Zap className="w-5 h-5" />}
          label="Time to first offer: too slow"
          body="The intake mentions every tier and partnership. Most won't ship in Q2. Pick one funnel. Defend it. Add layers later."
        />
      </div>
    </Section>
  );
}

function StatTile({
  icon,
  label,
  body,
}: {
  icon: React.ReactNode;
  label: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-ink-900 p-6">
      <div className="text-ember-500 mb-3">{icon}</div>
      <div className="text-sm font-medium text-white mb-2">{label}</div>
      <p className="text-sm text-ink-100/60 leading-relaxed">{body}</p>
    </div>
  );
}
