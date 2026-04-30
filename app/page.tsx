import Link from "next/link";
import { ArrowRight, Mic, Flame, Users, Zap } from "lucide-react";
import { Portrait } from "@/components/Portrait";

export default function OnePager() {
  return (
    <main className="relative min-h-screen bg-ink-950 text-ink-100">
      <TopBar />
      <Hero />
      <Verdict />
      <Funnel />
      <Plan />
      <BottomBar />
    </main>
  );
}

/* ---------- TOP BAR ---------- */
function TopBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-ink-950/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-display italic text-2xl text-ember-500 leading-none">
            J.
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-ink-100/60">
            One-Pager &middot; April 2026
          </span>
        </div>
        <Link
          href="/playbook"
          className="group flex items-center gap-2 text-xs uppercase tracking-widest text-ink-100/60 hover:text-ember-400 transition"
        >
          Full Playbook
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
        </Link>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 ember-glow pointer-events-none" />
      <div
        className="absolute inset-0 bg-grid bg-[size:60px_60px] opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] pointer-events-none"
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-[420px_1fr] gap-12 items-center">
        {/* Portrait */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-br from-signal-400/30 via-ember-500/20 to-purple-500/20 blur-2xl opacity-60 rounded-3xl" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-signal-500/30 to-emerald-900/40">
            <Portrait src="/jeremiah.jpg" alt="Jeremiah Su" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-8 bg-ember-500" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-ember-400">
              Jeremiah <span className="text-ink-100/30">🔊</span> Su
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-100/60 leading-relaxed">
            Exited founder &middot; Lead Trainer @ Nas Academy &middot; Global Host @ Success Resources &middot; Founder of The Beyond
          </p>
        </div>

        {/* Headline */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-ember-500" />
            <span className="text-xs uppercase tracking-[0.3em] text-ember-400">
              The Verdict
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight text-balance">
            You are <em className="text-ember-400">not</em> the next Hormozi.
            <br />
            You are the <span className="italic">Asia-Pacific Chris Do.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-ink-100/75 leading-relaxed max-w-2xl text-balance">
            Take{" "}
            <span className="text-white font-medium">Chris Do&rsquo;s positioning</span>,
            run it through{" "}
            <span className="text-white font-medium">Brunson&rsquo;s mechanics</span>,
            stage it with{" "}
            <span className="text-white font-medium">Robbins&rsquo; room energy</span>{" "}
            (you&rsquo;re already inside that ecosystem), and plant the{" "}
            <span className="text-white font-medium">Mindvalley regional flag</span>{" "}
            in Singapore.
          </p>
          <p className="mt-4 text-base text-ember-400/90 max-w-2xl italic">
            Nobody in Southeast Asia is doing this combination. That&rsquo;s the moat.
          </p>

          {/* Quick stats */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            <Stat label="Year 1" value="$150K" sub="floor, not ceiling" />
            <Stat label="Hero offer" value="$2.5K" sub="Rebel Roadmap" />
            <Stat label="Margin" value="70%" sub="AI-native, lean" />
            <Stat label="Day-1" value="1 funnel" sub="own the domain" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-ink-900/80 p-4 backdrop-blur">
      <div className="text-[10px] uppercase tracking-widest text-ink-100/40">
        {label}
      </div>
      <div className="font-display text-3xl mt-1 leading-none text-white">{value}</div>
      <div className="text-[11px] text-ink-100/50 mt-1.5">{sub}</div>
    </div>
  );
}

/* ---------- THE ARCHETYPE VERDICT ---------- */
const archetypes = [
  {
    role: "Primary",
    fit: 95,
    name: "Chris Do",
    project: "The Futur",
    why: "Same arc — exited a 20-year creative agency, turned IP into a media company. Same superpower, same ICP, same ladder. The closest model in the world to what you should become.",
    steal: "Outcome-not-time pricing. YouTube → paid Pro Group. Branded curriculum.",
    accent: "from-ember-500 to-ember-700",
    icon: <Mic className="w-5 h-5" />,
  },
  {
    role: "Mechanics",
    fit: 88,
    name: "Russell Brunson",
    project: "ClickFunnels",
    why: "The Perfect Webinar (hook → origin → 3 secrets → stack → close) converts cold traffic at 5–15% on $497–$2,500 offers. Your Sprint and Roadmap fit those bands exactly.",
    steal: "Perfect Webinar structure for your Signature Talk. Soap-Opera email sequence.",
    accent: "from-ember-400 to-rose-700",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    role: "Stage Energy",
    fit: 90,
    name: "Tony Robbins / SR",
    project: "UPW · NAC · MMI",
    why: "You're already inside this ecosystem as a Global Host. Most creators would pay $100K to get the stage reps you're getting weekly. This is your unfair acquisition channel.",
    steal: "Stage-as-acquisition. Every keynote ends with one offer + QR to Scorecard.",
    accent: "from-purple-500 to-indigo-800",
    icon: <Users className="w-5 h-5" />,
  },
  {
    role: "Regional Flag",
    fit: 78,
    name: "Vishen Lakhiani",
    project: "Mindvalley",
    why: "Asia/Malaysia base. Built a $100M+ business on transformation framing + curated tribe. The A-Fest model is your Year 2 high-margin retreat. He proved the regional flag plants from KL.",
    steal: "Application-only filter. Annual retreat (Bali / Bintan, 30 founders, $5K–$8K).",
    accent: "from-signal-400 to-emerald-700",
    icon: <Flame className="w-5 h-5" />,
  },
];

function Verdict() {
  return (
    <section className="px-6 py-24 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500">
            01
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-100/40">
            Mentor Archetype Map
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-4xl text-balance mb-12">
          Four mentors. <em className="text-ember-400">Four roles.</em> One Jeremiah.
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {archetypes.map((a) => (
            <article
              key={a.name}
              className="relative rounded-2xl border border-white/10 bg-ink-900 overflow-hidden group hover:border-ember-500/30 transition"
            >
              <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${a.accent}`} />
              <div className="p-7">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-ember-500">{a.icon}</span>
                      <span className="text-[10px] uppercase tracking-widest text-ink-100/50">
                        {a.role}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl mt-2 leading-tight">
                      {a.name}
                    </h3>
                    <div className="text-sm text-ink-100/50 mt-0.5">
                      {a.project}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-2xl text-white leading-none">
                      {a.fit}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-ink-100/40 mt-1">
                      Fit
                    </div>
                  </div>
                </div>
                <p className="text-sm text-ink-100/75 leading-relaxed">{a.why}</p>
                <div className="mt-5 pt-4 border-t border-white/5">
                  <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-1.5">
                    Steal this
                  </div>
                  <p className="text-sm text-ink-100/85">{a.steal}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- THE FUNNEL ---------- */
const stages = [
  {
    label: "Magnet",
    name: "Rebel Scorecard",
    price: "Free",
    width: "w-full",
    color: "bg-ink-700",
    text: "20-question diagnostic. PDF + email capture. Always-on.",
    metric: "5,000 / yr",
  },
  {
    label: "Bridge",
    name: "The Rebel Sprint",
    price: "$497",
    width: "w-[80%]",
    color: "bg-ember-700",
    text: "3-week async cohort on Skool. Application step into Roadmap.",
    metric: "120 buyers / yr",
  },
  {
    label: "Hero Offer",
    name: "The Rebel Roadmap",
    price: "$2,500",
    width: "w-[60%]",
    color: "bg-ember-500",
    text: "30-day done-with-you intensive. Custom Ghost Stack + Signature Talk.",
    metric: "24 clients / yr",
    hero: true,
  },
  {
    label: "Engine",
    name: "The Beyond Inner Circle",
    price: "$97/mo",
    width: "w-[42%]",
    color: "bg-purple-600",
    text: "Skool community. Stage Roast + Ghost Library + IRL events.",
    metric: "60 members",
  },
  {
    label: "Anchor",
    name: "Sovereign Mastermind",
    price: "$15–25K/yr",
    width: "w-[26%]",
    color: "bg-signal-500",
    text: "Application-only. Quarterly retreats. M&A + AWS sandbox access.",
    metric: "12 cap (Y2)",
  },
];

function Funnel() {
  return (
    <section className="px-6 py-24 border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500">
            02
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-100/40">
            The funnel
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-4xl text-balance mb-4">
          Five tiers. <em className="text-ember-400">One descent.</em>
        </h2>
        <p className="text-lg text-ink-100/70 leading-relaxed max-w-3xl mb-14">
          The gravity moves up — from $497 to $2,500 to $25K. The free
          diagnostic feeds the Sprint feeds the Roadmap feeds the Membership
          feeds the Mastermind. Each tier qualifies the next.
        </p>

        <div className="space-y-4">
          {stages.map((s, i) => (
            <div key={s.name} className="relative">
              <div className="grid md:grid-cols-[200px_1fr_180px] gap-4 items-center">
                <div className="md:text-right">
                  <div className="text-[10px] uppercase tracking-widest text-ink-100/40">
                    Tier {i}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-ember-500 mt-0.5">
                    {s.label}
                  </div>
                </div>
                <div>
                  <div
                    className={`relative ${s.width} ${s.color} rounded-lg p-5 transition-all hover:translate-x-1 ${
                      s.hero ? "ring-2 ring-ember-400 shadow-ember" : ""
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                      <div className="font-display text-2xl text-white leading-none">
                        {s.name}
                      </div>
                      <div className="font-mono text-base text-white/90">
                        {s.price}
                      </div>
                    </div>
                    <div className="text-sm text-white/70 mt-2 leading-snug">
                      {s.text}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-signal-400">
                    Volume
                  </div>
                  <div className="text-sm text-white font-mono mt-0.5">
                    {s.metric}
                  </div>
                </div>
              </div>
              {i < stages.length - 1 && (
                <div className="hidden md:block absolute left-[210px] -bottom-2 text-ink-100/30 text-xs">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          <FunnelNote
            label="Magnet → Bridge"
            body="LinkedIn cadence + Nas/SR stage CTAs drive the Scorecard. ~10% of completions opt into the Sprint waitlist."
          />
          <FunnelNote
            label="Bridge → Hero"
            body="Sprint #1 is the qualifier. Top 10–15% of cohort ascends to Roadmap inside 30 days."
          />
          <FunnelNote
            label="Hero → Engine + Anchor"
            body="Every Roadmap graduate gets Inner Circle free for 90 days. Top 4–6 / yr invited into Mastermind."
          />
        </div>
      </div>
    </section>
  );
}

function FunnelNote({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-xl border border-white/5 bg-ink-900 p-5">
      <div className="text-[10px] uppercase tracking-widest text-ember-500 mb-2">
        {label}
      </div>
      <p className="text-sm text-ink-100/70 leading-relaxed">{body}</p>
    </div>
  );
}

/* ---------- 90-DAY PLAN ---------- */
const phases = [
  {
    range: "Days 0–30",
    title: "The Diagnostic + The Stage",
    color: "from-ember-500 to-ember-700",
    bullets: [
      "File Pte Ltd → corp sec → SUTE registration",
      "Hire fractional ops manager (~$1.5K/mo)",
      "Build the Rebel Scorecard on ScoreApp",
      "Record the 45-min Signature Talk",
      "Ship the Vercel funnel site",
    ],
  },
  {
    range: "Days 31–60",
    title: "The Community + The Sprint",
    color: "from-purple-500 to-purple-800",
    bullets: [
      "Launch Beyond Inner Circle on Skool ($47 founding)",
      "Run first Stage Roast live",
      "Run Sprint Cohort #1 free with 20 hand-picked",
      "Capture 12 testimonials + 3 case studies",
      "5 first Roadmap conversions from Sprint",
    ],
  },
  {
    range: "Days 61–90",
    title: "The Intensive + The Engine",
    color: "from-signal-400 to-emerald-700",
    bullets: [
      "Sprint Cohort #2 — first paid public ($497)",
      "5 Roadmap clients delivered, refine SOP",
      "Pitch AWS Malaysia + Edenity partnerships",
      "Pre-sell 4 Sovereign Mastermind seats ($15K)",
      "File EDG grant claim",
    ],
  },
];

function Plan() {
  return (
    <section className="px-6 py-24 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500">
            03
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-100/40">
            90-day execution
          </span>
        </div>
        <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight max-w-4xl text-balance mb-4">
          12 weeks. One funnel. <em className="text-ember-400">Zero distractions.</em>
        </h2>
        <p className="text-lg text-ink-100/70 leading-relaxed max-w-3xl mb-14">
          What you don&rsquo;t see here is a deliberate cut. No course platform,
          no app, no merch, no podcast. Ship one end-to-end funnel, prove it
          converts, then layer.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {phases.map((p, i) => (
            <article
              key={p.range}
              className="rounded-2xl border border-white/10 bg-ink-900 overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${p.color} px-6 py-4`}>
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/70 mb-1">
                  Phase {i + 1} &middot; {p.range}
                </div>
                <h3 className="font-display text-2xl text-white leading-tight">
                  {p.title}
                </h3>
              </div>
              <ul className="p-6 space-y-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm text-ink-100/80">
                    <span className="text-ember-500 shrink-0">→</span>
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-signal-500/30 bg-signal-500/5 p-7">
            <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-3">
              Day 90 success state
            </div>
            <ul className="space-y-2.5 text-sm text-ink-100/85">
              {[
                "Scorecard live · 1,000+ completions",
                "Inner Circle · 60+ paying members on Skool",
                "Sprint Cohort #2 closed at $497 · 30+ buyers",
                "5 Roadmap clients delivered · 3 case studies",
                "Signature Talk recorded · 12 clips in distribution",
              ].map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="text-signal-400 shrink-0">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ember-500/30 bg-ember-500/5 p-7">
            <div className="text-[10px] uppercase tracking-widest text-ember-400 mb-3">
              The 3 root issues we&rsquo;re solving
            </div>
            <ul className="space-y-3 text-sm text-ink-100/85">
              <Issue n="01" title="No owned funnel">
                Every dollar today flows through someone else&rsquo;s stage. Q2
                fixes this.
              </Issue>
              <Issue n="02" title="Priced like a trainer, not an exited founder">
                Disney/Alibaba/Netflix credentials in Asia = $10–25K, not $497.
                Move the gravity up.
              </Issue>
              <Issue n="03" title="Planning paralysis is structural">
                Solve with an org, not discipline. Ops manager Wk 1.
                Non-negotiable.
              </Issue>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Issue({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="font-mono text-ember-400 text-xs mt-0.5 shrink-0">
        {n}
      </span>
      <div>
        <div className="text-white font-medium">{title}</div>
        <div className="text-ink-100/65 text-sm leading-snug mt-0.5">
          {children}
        </div>
      </div>
    </li>
  );
}

/* ---------- BOTTOM ---------- */
function BottomBar() {
  return (
    <section className="relative px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 ember-glow pointer-events-none" />
      <div className="relative max-w-5xl mx-auto text-center">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember-500 mb-5">
          The one thing
        </div>
        <h2 className="font-display text-3xl md:text-5xl leading-tight tracking-tight text-balance">
          $150K is not the goal.
          <br />
          The <em className="text-ember-400">owned funnel</em> is the goal.
        </h2>
        <p className="mt-8 text-base md:text-lg text-ink-100/70 max-w-2xl mx-auto leading-relaxed text-balance">
          $150K is a lagging indicator. Build the funnel by Q2. The number
          shows up on its own.
        </p>
        <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/playbook"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-ember-500 text-white font-medium hover:bg-ember-400 transition"
          >
            Open the full playbook
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://github.com/danielpaulai/Jeremiah"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white hover:bg-white/5 transition"
          >
            View source on GitHub
          </a>
        </div>
        <div className="mt-16 text-xs text-ink-100/30">
          Prepared for Jeremiah Su · April 2026 · By Daniel Paul
        </div>
      </div>
    </section>
  );
}
