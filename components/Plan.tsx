import { Section } from "./Section";

const phases = [
  {
    range: "Days 0–30",
    label: "The Diagnostic + The Stage",
    color: "from-ember-500 to-ember-700",
    weeks: [
      {
        n: "Wk 1",
        focus: "Brand + Domain + Notion OS",
        items: [
          "Lock domain: thebeyond.community OR rebelscale.co",
          "Set up Notion OS: 1 hub, 5 areas (Offers / Content / Funnel / Ops / Tribe)",
          "Hire fractional ops manager (Manila or Singapore) — 20h/wk",
          "File Pte Ltd if not done; engage corp sec for SUTE",
        ],
      },
      {
        n: "Wk 2",
        focus: "Build the Rebel Scorecard",
        items: [
          "Author 20 questions across Riot/Ghost/Stage axes",
          "ScoreApp account → publish quiz with branded PDF output",
          "Connect to Mailchimp/ConvertKit for capture",
          "Test with 10 friendly founders; iterate",
        ],
      },
      {
        n: "Wk 3",
        focus: "Record the Signature Talk",
        items: [
          "Write 45-min keynote: 'The Rebel Scale — How exited operators rebuild in the AI era'",
          "Structure: Hook → Origin (Superminted exit) → 3 Secrets (Riot/Ghost/Stage) → Stack → Close",
          "Record at next Nas or SR event (or studio if needed)",
          "Cut 12 short-form clips in post for distribution",
        ],
      },
      {
        n: "Wk 4",
        focus: "Ship the funnel site",
        items: [
          "Vercel-deploy this playbook structure as the public site",
          "Add: opt-in for Scorecard, sales page for $2,500 Roadmap, Cal.com booking",
          "Stripe checkout for Sprint waitlist deposit ($97 deposit, refundable)",
          "Begin LinkedIn cadence: 5 posts/wk leveraging the talk",
        ],
      },
    ],
  },
  {
    range: "Days 31–60",
    label: "The Community + The Sprint",
    color: "from-purple-500 to-purple-800",
    weeks: [
      {
        n: "Wk 5",
        focus: "Launch The Beyond Inner Circle on Skool",
        items: [
          "Skool community shell: Rebel Lobby, Ghost Library, Stage Roast, Member Wins",
          "Seed 30 founding members at $47/mo (lifetime lock)",
          "Drop first AI-Ghost Library template (LinkedIn post agent)",
          "Schedule first Stage Roast for Wk 6",
        ],
      },
      {
        n: "Wk 6",
        focus: "First Stage Roast (live)",
        items: [
          "Live 90-min event in Skool: roast 5 founders' LinkedIn presence",
          "Record + clip; this is your highest-value content asset",
          "Invite Sprint waitlist as guests — convert to founding cohort",
        ],
      },
      {
        n: "Wk 7–8",
        focus: "Sprint Cohort #1 — soft launch",
        items: [
          "Run first Rebel Sprint at $0 with 20 hand-picked founders",
          "3 weeks, 3 modules: Riot Audit / Ghost Build / Stage Talk Draft",
          "Goal: 12 testimonials + 3 case studies + 5 Roadmap conversions",
          "Document everything — this becomes the SOP for paid cohorts",
        ],
      },
    ],
  },
  {
    range: "Days 61–90",
    label: "The Intensive + The Engine",
    color: "from-signal-400 to-emerald-700",
    weeks: [
      {
        n: "Wk 9",
        focus: "First $2,500 Rebel Roadmap clients onboard",
        items: [
          "Convert 3 Sprint graduates + 2 cold inbound = 5 paying clients",
          "Templated 30-day intensive with 5 calls + Notion deliverable hub",
          "Build the Ghost Stack — 5 agents per client, swappable templates",
        ],
      },
      {
        n: "Wk 10",
        focus: "Sprint Cohort #2 — first paid",
        items: [
          "Open public registration: $497, cap at 50",
          "Use cohort #1 testimonials + Stage Roast clips as social proof",
          "Sales page: clear before/after, 3 case studies, application form",
        ],
      },
      {
        n: "Wk 11",
        focus: "AWS Malaysia + Edenity partner pitches",
        items: [
          "Pitch AWS Malaysia: co-hosted webinar on Bedrock for agency founders",
          "Pitch Edenity: 'Pre-Exit Academy' as their inbound marketing arm",
          "File EDG grant paperwork for capability build (Singapore)",
        ],
      },
      {
        n: "Wk 12",
        focus: "Plant the Sovereign Mastermind flag",
        items: [
          "Soft-announce Sovereign Mastermind to Roadmap clients (Y2 launch)",
          "Pre-sell 4 founding seats at $15K (50% off public price of $25K)",
          "Q4 retreat venue scout: Bali or Bintan",
          "Write the manifesto PDF (Dan Martell book-as-business-card move)",
        ],
      },
    ],
  },
];

export function Plan() {
  return (
    <Section
      id="plan"
      number="06"
      eyebrow="The 90-day plan"
      title={
        <>
          12 weeks.
          <br />
          One funnel.
          <br />
          <em className="text-ember-400">Zero distractions.</em>
        </>
      }
      intro={
        <>
          Everything you don&rsquo;t see here is a deliberate cut. No course platform.
          No app. No merch. No podcast. No second product. The job is to ship one
          end-to-end funnel, prove it converts, then layer.
        </>
      }
    >
      <div className="space-y-12">
        {phases.map((p) => (
          <div key={p.range} className="rounded-2xl border border-white/10 overflow-hidden">
            <div className={`bg-gradient-to-r ${p.color} px-8 py-5`}>
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                  {p.range}
                </span>
                <h3 className="font-display text-3xl text-white">{p.label}</h3>
              </div>
            </div>
            <div className="bg-ink-900 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
              {p.weeks.map((w) => (
                <div key={w.n} className="bg-ink-900 p-6 min-h-[260px]">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs text-ember-500">
                      {w.n}
                    </span>
                  </div>
                  <h4 className="font-medium text-white text-base mb-4 leading-snug">
                    {w.focus}
                  </h4>
                  <ul className="space-y-2 text-xs text-ink-100/70">
                    {w.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="text-ember-500 shrink-0">→</span>
                        <span className="leading-relaxed">{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-white/10 bg-ink-900 p-8 grid md:grid-cols-2 gap-10">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-3">
            What success looks like at Day 90
          </div>
          <ul className="space-y-3 text-sm text-ink-100/85">
            {[
              "Rebel Scorecard live with 1,000+ completions",
              "The Beyond Inner Circle: 60+ paying members on Skool",
              "Sprint cohort #2 closed at $497 × 30+ buyers",
              "5 Roadmap clients delivered + 3 case studies",
              "Signature Talk recorded + 12 clips in distribution",
              "Ops manager onboarded — Jeremiah back to stage/camera only",
            ].map((s) => (
              <li key={s} className="flex gap-2">
                <span className="text-signal-400">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ember-500 mb-3">
            What does NOT get built
          </div>
          <ul className="space-y-3 text-sm text-ink-100/60">
            {[
              "Custom course platform (use Skool)",
              "Mobile app",
              "Branded merch",
              "Podcast (Q3 priority, not Q2)",
              "More than 1 paid SKU per quarter",
              "Hiring a 2nd creator before an ops manager",
            ].map((s) => (
              <li key={s} className="flex gap-2 line-through decoration-ember-500/30">
                <span className="text-ember-500">×</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
