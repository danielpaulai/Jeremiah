import { Section, Pull } from "./Section";
import { Flame, Ghost, Mic } from "lucide-react";

const stages = [
  {
    icon: <Flame className="w-7 h-7" />,
    name: "RIOT",
    sub: "The Reckoning",
    before: "Bloated. Compromised. On the treadmill.",
    mechanism:
      "A surgical audit that names every low-ROI commitment and creative concession. Not theater — diagnosis with teeth.",
    artifact: "Rebel Score (a number, 0–100)",
    after: "Clarity on the 3 things to kill before next month.",
    color: "from-ember-500 to-ember-700",
  },
  {
    icon: <Ghost className="w-7 h-7" />,
    name: "GHOST",
    sub: "The AI-Native Engine",
    before: "Headcount as the answer to every problem.",
    mechanism:
      "A library of pre-built AI agents (your Ghost Library) that absorb the work that used to require a Manila ops team. Built once, updated quarterly.",
    artifact: "5-Agent Stack (specific to their business)",
    after: "Same output, 70% less payroll, 3× margin.",
    color: "from-purple-500 to-purple-800",
  },
  {
    icon: <Mic className="w-7 h-7" />,
    name: "STAGE",
    sub: "Authority That Sells",
    before: "Chasing clients. Sales-cycle dependence.",
    mechanism:
      "Productize the founder's voice into a signature talk + content engine. The room comes to them. Stop hunting; start broadcasting.",
    artifact: "45-min Signature Talk (recorded once, 12 cuts)",
    after: "Inbound > outbound. Blue-chip clients show up.",
    color: "from-signal-400 to-emerald-700",
  },
];

export function Framework() {
  return (
    <Section
      id="framework"
      number="03"
      eyebrow="Rebel Scale, refined"
      title={
        <>
          Fire the founder.
          <br />
          Hire the system.
          <br />
          <em className="text-ember-400">Own the stage.</em>
        </>
      }
      intro={
        <>
          Your three-act framework is the right shape. Two upgrades make it
          shippable: every stage needs a measurable artifact (so it stops being
          a metaphor and starts being a deliverable), and every stage needs a
          before-state → after-state (so the buyer knows what they&rsquo;re purchasing).
        </>
      }
    >
      <Pull>
        Working tagline:{" "}
        <span className="not-italic font-sans uppercase tracking-widest text-base text-white">
          Fire the founder. Hire the system. Own the stage.
        </span>
        <br />
        <span className="text-ember-400 not-italic font-sans text-base">
          (operator-coded, three-beat, memorable, owns Riot/Ghost/Stage in one sentence)
        </span>
      </Pull>

      <div className="grid md:grid-cols-3 gap-6">
        {stages.map((s, i) => (
          <article
            key={s.name}
            className="relative rounded-2xl border border-white/10 bg-ink-900 overflow-hidden group"
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.color}`}
            />
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="text-ember-500">{s.icon}</div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-100/40">
                  Act {i + 1}
                </span>
              </div>
              <h3 className="font-display text-5xl leading-none">{s.name}</h3>
              <div className="text-sm text-ink-100/50 mt-1">{s.sub}</div>

              <dl className="mt-8 space-y-5 text-sm">
                <Row k="Before" v={s.before} muted />
                <Row k="Mechanism" v={s.mechanism} />
                <Row k="Artifact" v={s.artifact} highlight />
                <Row k="After" v={s.after} muted />
              </dl>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-ember-500/30 bg-ember-500/5 p-8">
        <h4 className="font-display text-2xl mb-4">
          What changed from your draft
        </h4>
        <ul className="grid md:grid-cols-2 gap-x-12 gap-y-3 text-sm text-ink-100/80">
          <li>
            <strong className="text-ember-400">Riot</strong> reframed from
            &ldquo;rebellion theater&rdquo; → &ldquo;the reckoning inside your org you&rsquo;ve been avoiding.&rdquo;
          </li>
          <li>
            <strong className="text-ember-400">Each act produces a tangible artifact</strong> — Score, Stack, Talk. No more metaphor-as-deliverable.
          </li>
          <li>
            <strong className="text-ember-400">Before/After language</strong> baked into every stage. This is how the sales page writes itself.
          </li>
          <li>
            <strong className="text-ember-400">Tagline contains all 3 acts</strong> in 8 words. Buyers can repeat it. That&rsquo;s the test.
          </li>
        </ul>
      </div>
    </Section>
  );
}

function Row({
  k,
  v,
  muted,
  highlight,
}: {
  k: string;
  v: string;
  muted?: boolean;
  highlight?: boolean;
}) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-widest text-ink-100/40 mb-1">
        {k}
      </dt>
      <dd
        className={`leading-relaxed ${
          highlight
            ? "text-ember-400 font-medium"
            : muted
              ? "text-ink-100/60"
              : "text-ink-100/85"
        }`}
      >
        {v}
      </dd>
    </div>
  );
}
