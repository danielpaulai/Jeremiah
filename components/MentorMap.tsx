import { Section, Pull, Tag } from "./Section";

const mentors = [
  {
    tier: "Primary",
    name: "Chris Do",
    project: "The Futur",
    fit: 95,
    why: "Same arc. Exited a 20-year creative agency (Blind), turned IP into a media company. Same superpower (verbal authority on stage), same ICP (creative/agency founders), same ladder (free content → paid community → cohort → high-ticket). His Pro Group ($89/mo) is the template for The Beyond Membership. Read Pricing Creativity by Blair Enns — it's his pricing bible.",
    steal: [
      "Outcome-not-time pricing language",
      "YouTube as the Pro Group feeder",
      "Branded curriculum — name every framework",
    ],
  },
  {
    tier: "Mechanics",
    name: "Russell Brunson",
    project: "ClickFunnels / 2 Comma Club",
    fit: 88,
    why: "Mechanics machine. The Perfect Webinar (epiphany bridge → 3 secrets → stack → close) converts cold traffic at 5–15% on $497–$2,500 offers — exactly your Sprint and Intensive bands. You are stage-trained. His frameworks were built for stage-trained operators. Steal the playbook; don't host on his platform.",
    steal: [
      "The Perfect Webinar 5-step structure",
      "The Stack & Close at the end of every keynote",
      "Soap Opera email sequence after opt-in",
    ],
  },
  {
    tier: "Stage",
    name: "Tony Robbins / Success Resources",
    project: "UPW, NAC, MMI",
    fit: 90,
    why: "You're already inside this ecosystem as a Global Host. Most creators would pay $100K to get the stage reps you're getting weekly. The model: free or cheap front-end fills a room → in-room upsell to $5K–$20K events → mastermind/Platinum at $50K+. Your unfair advantage is access, not content.",
    steal: [
      "Stage-as-acquisition channel — every keynote ends with one offer",
      "Room-fill-then-upsell motion, ported into Beyond IRL events",
      "Treat your live events as paid acquisition, not content marketing",
    ],
  },
  {
    tier: "Regional",
    name: "Vishen Lakhiani",
    project: "Mindvalley / A-Fest",
    fit: 78,
    why: "Asia/Malaysia base. Built a $100M+ business on transformation framing and curated tribe. The A-Fest model — application-only, premium retreat — is your Year 2 high-margin lever. Asian audiences buy 'consciousness + commerce' in a way American audiences don't. He proved the regional flag can be planted from KL.",
    steal: [
      "A-Fest application form — friction is positioning",
      "Annual flagship retreat (Bali / Bintan), 30 founders, $5K–$8K",
      "'Transformation language' over 'tactics language'",
    ],
  },
  {
    tier: "Operator",
    name: "Dan Martell",
    project: "SaaS Academy / Buy Back Your Time",
    fit: 72,
    why: "Exited operator → high-ticket mastermind. Buy Back Your Time is a positioning masterclass: book-as-business-card. Productize one diagnostic and let it pre-sell every offer he runs. The Buyback Loop is the model your Rebel Audit should follow.",
    steal: [
      "Book/PDF-as-business-card — write a 50-page manifesto in Q3",
      "One diagnostic that pre-sells every offer (the Rebel Scorecard)",
      "Clear identity transformation: from 'agency owner' to 'sovereign'",
    ],
  },
  {
    tier: "Reference",
    name: "Alex Hormozi",
    project: "Acquisition.com / $100M Offers",
    fit: 35,
    why: "Wrong archetype. He's a quant operator who bought 100+ gyms — not a stage performer. His free-book + Skool play needs $10M of ad spend. Not your model. But the Value Equation is a teaching tool every founder should know. Steal that. Skip the rest.",
    steal: ["Value Equation as a sales-call worksheet"],
  },
  {
    tier: "Skip",
    name: "Cardone, Proctor, Burchard",
    project: "—",
    fit: 18,
    why: "Wrong era, wrong vibe, wrong audience. Cardone is hard-sell real estate; Proctor is mid-century mindset; Burchard is dated. None of them map to a 2026 AI-native, Asia-based, exit-credible operator. Reference them only to know what NOT to be.",
    steal: [],
  },
];

export function MentorMap() {
  return (
    <Section
      id="mentor"
      number="02"
      eyebrow="The mentor map"
      title={
        <>
          You are <em className="text-ember-400">not</em> the next Hormozi.
          You are the <span className="italic">Asia-Pacific Chris Do.</span>
        </>
      }
      intro={
        <>
          Every creator-educator business is a magnet (how attention is captured),
          a ladder (how value is monetized), and a moat (why nobody else can do it).
          Below: who to model, who to selectively steal from, and who to ignore. Ranked by
          transferability to your specific profile — exited operator, stage-comic energy,
          Singapore base, Robbins-adjacent, AI-native.
        </>
      }
    >
      <Pull>
        The synthesis you become: Chris Do&rsquo;s positioning, Brunson&rsquo;s
        mechanics, Robbins&rsquo; room energy, Mindvalley&rsquo;s regional flag.
        Nobody in Southeast Asia is doing this combo. <em>That&rsquo;s the moat.</em>
      </Pull>

      <div className="grid gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
        {mentors.map((m) => (
          <article
            key={m.name}
            className="bg-ink-900 p-8 md:p-10 grid md:grid-cols-[200px_1fr_240px] gap-8 items-start"
          >
            <div>
              <Tag>{m.tier}</Tag>
              <h3 className="font-display text-3xl mt-4 leading-tight">
                {m.name}
              </h3>
              <div className="text-sm text-ink-100/50 mt-1">{m.project}</div>
              <FitMeter value={m.fit} />
            </div>
            <p className="text-ink-100/75 leading-relaxed">{m.why}</p>
            <div>
              {m.steal.length > 0 ? (
                <>
                  <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-3">
                    What to steal
                  </div>
                  <ul className="space-y-2 text-sm text-ink-100/80">
                    {m.steal.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span className="text-ember-500">→</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="text-sm text-ink-100/40 italic">
                  Nothing transferable.
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function FitMeter({ value }: { value: number }) {
  return (
    <div className="mt-5">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[10px] uppercase tracking-widest text-ink-100/40">
          Fit
        </span>
        <span className="font-mono text-sm text-white">{value}</span>
      </div>
      <div className="h-1 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-ember-500 to-ember-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
