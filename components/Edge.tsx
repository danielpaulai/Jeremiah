import { Section, Pull } from "./Section";

const angles = [
  {
    n: "01",
    title: "SUTE — first $200K is functionally tax-free",
    body: "Singapore's Start-Up Tax Exemption gives 75% exemption on the first S$100K of chargeable income and 50% on the next S$100K — for the first 3 years of assessment. Your effective tax rate Year 1 will be under 5%. US creators in your bracket pay 30%+. You keep 25 cents more on every dollar. Compounded over 5 years, this alone is worth six figures.",
    action: "File Pte Ltd from Day 1. Engage corp sec to register for SUTE in Wk 1.",
  },
  {
    n: "02",
    title: "Enterprise Development Grant (EDG)",
    body: "EDG covers up to 50% of qualifying costs for capability upgrades — branding, digital, internationalization. Your Next.js site, Skool subscription, automation stack, AI agent build — all qualify. Most founders forget this exists.",
    action: "File EDG paperwork in Wk 11 once spend is documented.",
  },
  {
    n: "03",
    title: "AI Apex Fund / AI Trailblazers",
    body: "Singapore's flagship AI grants. Your Ghost Library — a productized library of AI agents replacing agency labor — is exactly the kind of project these grants underwrite. Worst case rejected. Best case: Singapore funds your moat.",
    action: "Pitch the Ghost Library as the funded artifact. Submit in Q2.",
  },
  {
    n: "04",
    title: "Productivity Solutions Grant (PSG)",
    body: "PSG offsets up to 50% of pre-approved digital tooling costs — CRM, accounting, automation. If your Notion + Cal.com + Stripe + Resend stack qualifies under approved vendor lists, you reclaim half the spend.",
    action: "Have your corp sec or accountant cross-check approved PSG vendors.",
  },
  {
    n: "05",
    title: "You are Robbins-adjacent in a region that worships Robbins",
    body: "Asia respects stage authority more than Substack credibility. Your access to Success Resources stages weekly is a paid acquisition channel most US creators couldn't buy for $100K. Stop treating it like a side gig. Treat every keynote as the top of your funnel.",
    action: "Add a soft CTA (QR to Scorecard) to every SR / Nas keynote slide deck.",
  },
  {
    n: "06",
    title: "Cross-cultural arbitrage — be the translator",
    body: "Hormozi, Brunson, Sam Ovens are under-translated for Singapore / Malaysia / Indonesia / Vietnam founders. You are the translator: Western frameworks, regional execution, founder-to-founder credibility. Position explicitly. There is nobody doing this.",
    action: "Pin a 'Western mechanics, Asian context' tagline on LinkedIn bio + IG.",
  },
  {
    n: "07",
    title: "Bahasa + Mandarin captioning",
    body: "Your content is in English. Caption every YouTube clip and short in Bahasa Indonesia and Simplified Chinese. Triples your TAM at near-zero marginal cost. This is the single highest-leverage distribution move in the playbook.",
    action: "Set up captioning workflow with ops manager by Wk 6.",
  },
  {
    n: "08",
    title: "A-Fest, scaled down — the Year 2 margin engine",
    body: "Vishen built Mindvalley on annual flagship retreats. Your version: 30 founders, 3 days, Bali or Bintan, $5K–$8K. Pre-sell at the end of Year 1, run in Year 2. Margin is 70%+. Memory is permanent. Members talk about it for years.",
    action: "Scout venue Wk 12. Soft-announce to Roadmap clients in Wk 12.",
  },
];

export function Edge() {
  return (
    <Section
      id="edge"
      number="09"
      eyebrow="The Singapore / Asia edge"
      title={
        <>
          You can do things <br />
          <em className="text-ember-400">no US creator can.</em>
        </>
      }
      intro={
        <>
          The intake mentions some of these. We&rsquo;ll list all of them and
          turn each into a Wk-by-Wk action. Most creators in your bracket
          ignore the grants and tax breaks because the paperwork feels
          tedious — that&rsquo;s exactly why they&rsquo;re leverage. Pay a corp
          sec; reclaim the time.
        </>
      }
    >
      <Pull>
        Singapore is the only place where being a small, AI-native, exited
        operator is structurally subsidized. Use it.
      </Pull>

      <div className="grid md:grid-cols-2 gap-4">
        {angles.map((a) => (
          <article
            key={a.n}
            className="rounded-xl border border-white/10 bg-ink-900 p-6"
          >
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-display text-3xl text-ember-400 leading-none">
                {a.n}
              </span>
              <h3 className="font-medium text-white text-lg leading-tight">
                {a.title}
              </h3>
            </div>
            <p className="text-sm text-ink-100/70 leading-relaxed">{a.body}</p>
            <div className="mt-4 pt-4 border-t border-white/5">
              <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-1">
                Action
              </div>
              <p className="text-sm text-ink-100/85 italic">{a.action}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
