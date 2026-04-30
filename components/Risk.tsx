import { Section } from "./Section";

const risks = [
  {
    name: "The 'self as bottleneck' trap",
    severity: "Critical",
    danger:
      "Every offer requires Jeremiah on stage. If you get sick, travel breaks the cadence. If you scale to 100 Roadmap clients, you become a high-paying job again — exactly what you exited to avoid.",
    fix: "Train 2 Hyper Drivers (Roadmap graduates) into Certified Rebel Facilitators by month 9. Productize the Stage Roast format so they can run it. The Dojo Model.",
  },
  {
    name: "Distribution dependency on Nas / SR",
    severity: "High",
    danger:
      "70% of inbound today comes from stages owned by other people. If Nas Academy pivots away from AI curriculum, or SR books a different host, the funnel chokes.",
    fix: "Own LinkedIn cadence (5 posts/wk) + email list (Resend) + Scorecard quiz traffic. Goal: 50% of new Roadmap clients sourced via owned channels by Day 90.",
  },
  {
    name: "Pricing whiplash",
    severity: "High",
    danger:
      "Going from $147 (drafted) to $2,500 (recommended) feels jarring. If you announce both, the Roadmap looks overpriced relative to the workshop.",
    fix: "Don't announce both. Cut the workshop. The Sprint at $497 is the visible bridge to the Roadmap. Skip the gap.",
  },
  {
    name: "Skool platform risk",
    severity: "Medium",
    danger:
      "Skool gets acquired or pivots its pricing. Your community + content are locked in.",
    fix: "Export community CSV monthly. Cross-post member content to Notion mirror. Worst-case migration to Discourse takes 2 weeks, not 2 months.",
  },
  {
    name: "Planning paralysis (the structural one)",
    severity: "Critical",
    danger:
      "Without an ops manager, the Wk 4 funnel slips to Wk 8, slips to Wk 16. Past pattern says this is the most likely failure mode.",
    fix: "Hire fractional ops manager in Wk 1, before any other build. Non-negotiable. Cost: $1.5K–$3K/mo. ROI: the entire playbook.",
  },
  {
    name: "Content treadmill burnout",
    severity: "Medium",
    danger:
      "5 LinkedIn posts/wk + 12 short clips + Stage Roast + monthly newsletter. If Jeremiah produces all of it, burnout in month 4.",
    fix: "Hire content editor (Manila, $800–$1.5K/mo). Jeremiah records once a week, editor cuts everything for the rest of the week.",
  },
  {
    name: "Member retention cliff at month 6",
    severity: "Medium",
    danger:
      "Most memberships die at month 6 when the novelty wears off. If members feel they're paying for content they could find on YouTube, they leave.",
    fix: "Tie value to UTILITY (Ghost Library tools that save 5+ hrs/wk) not CONTENT. The Stage Roast — irreplaceable, format-protected — is the retention anchor.",
  },
  {
    name: "Singapore tax / legal slip",
    severity: "Low",
    danger:
      "Operating as a sole prop forfeits SUTE. Mishandling member-paid invoicing in Stripe could trigger GST registration before you mean to.",
    fix: "Pte Ltd by Wk 1. Engage Sleek or Osome (corp sec, ~S$50/mo). Set up Xero. Separate personal and business bank accounts. Done.",
  },
];

const sevColor: Record<string, string> = {
  Critical: "text-red-400 border-red-500/40 bg-red-500/5",
  High: "text-ember-400 border-ember-500/40 bg-ember-500/5",
  Medium: "text-yellow-400 border-yellow-500/40 bg-yellow-500/5",
  Low: "text-ink-100/50 border-white/10 bg-white/5",
};

export function Risk() {
  return (
    <Section
      id="risk"
      number="10"
      eyebrow="Risk map"
      title={
        <>
          What kills this.
          <br />
          <em className="text-ember-400">And how it doesn&rsquo;t.</em>
        </>
      }
      intro={
        <>
          Eight failure modes — ranked by severity. Two are critical. The rest
          are manageable if you see them before they compound. Read this every
          quarter.
        </>
      }
    >
      <div className="rounded-xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[1fr_100px] md:grid-cols-[260px_100px_1fr_1fr] gap-px bg-white/5 text-[10px] uppercase tracking-widest text-ink-100/50 px-4 py-3 bg-ink-800">
          <div>Risk</div>
          <div>Severity</div>
          <div className="hidden md:block">Danger</div>
          <div className="hidden md:block">Mitigation</div>
        </div>
        <div className="divide-y divide-white/5">
          {risks.map((r) => (
            <div
              key={r.name}
              className="grid grid-cols-1 md:grid-cols-[260px_100px_1fr_1fr] gap-4 md:gap-px p-5 bg-ink-900 hover:bg-ink-800/60 transition"
            >
              <div className="font-medium text-white">{r.name}</div>
              <div>
                <span
                  className={`inline-block text-[10px] uppercase tracking-widest border rounded-full px-2 py-0.5 ${sevColor[r.severity]}`}
                >
                  {r.severity}
                </span>
              </div>
              <div className="text-sm text-ink-100/65 leading-relaxed md:pl-4">
                {r.danger}
              </div>
              <div className="text-sm text-ink-100/85 leading-relaxed md:pl-4 border-t md:border-t-0 md:border-l border-white/5 pt-3 md:pt-0">
                {r.fix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
