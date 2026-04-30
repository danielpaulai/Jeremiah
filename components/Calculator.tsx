"use client";

import { useState, useMemo } from "react";
import { Section } from "./Section";

type Stream = {
  key: string;
  name: string;
  price: number;
  unit: string;
  defaultQty: number;
  max: number;
  cadence: "monthly" | "annual" | "perCohort";
  cohortsPerYear?: number;
};

const streams: Stream[] = [
  {
    key: "sprint",
    name: "Rebel Sprint ($497, 4 cohorts/yr)",
    price: 497,
    unit: "buyers / cohort",
    defaultQty: 30,
    max: 100,
    cadence: "perCohort",
    cohortsPerYear: 4,
  },
  {
    key: "roadmap",
    name: "Rebel Roadmap ($2,500)",
    price: 2500,
    unit: "clients / month",
    defaultQty: 2,
    max: 8,
    cadence: "monthly",
  },
  {
    key: "membership",
    name: "Beyond Inner Circle ($97/mo)",
    price: 97,
    unit: "members",
    defaultQty: 60,
    max: 400,
    cadence: "monthly",
  },
  {
    key: "mastermind",
    name: "Sovereign Mastermind ($20K/yr)",
    price: 20000,
    unit: "members / year",
    defaultQty: 0,
    max: 12,
    cadence: "annual",
  },
  {
    key: "sponsorship",
    name: "Stage / sponsorship retainers",
    price: 1500,
    unit: "deals / month",
    defaultQty: 1,
    max: 6,
    cadence: "monthly",
  },
];

function annualize(s: Stream, qty: number) {
  if (s.cadence === "monthly") return qty * s.price * 12;
  if (s.cadence === "perCohort") return qty * s.price * (s.cohortsPerYear ?? 4);
  return qty * s.price;
}

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function Calculator() {
  const [qty, setQty] = useState<Record<string, number>>(
    Object.fromEntries(streams.map((s) => [s.key, s.defaultQty]))
  );

  const breakdown = useMemo(
    () => streams.map((s) => ({ s, total: annualize(s, qty[s.key]) })),
    [qty]
  );
  const total = breakdown.reduce((a, b) => a + b.total, 0);
  const monthly = total / 12;

  return (
    <Section
      id="calculator"
      number="05"
      eyebrow="Revenue math, in your hands"
      title={
        <>
          $150K is the floor.
          <br />
          <em className="text-ember-400">Push it.</em>
        </>
      }
      intro={
        <>
          Drag the sliders. Year 1 conservative is $150K — but a single Rebel
          Roadmap close per month plus 60 paying members covers it before the
          mastermind even launches. The default mix below targets
          ~$182K. Every assumption is editable.
        </>
      }
    >
      <div className="grid md:grid-cols-[1fr_320px] gap-8">
        <div className="rounded-2xl border border-white/10 bg-ink-900 p-8 space-y-6">
          {streams.map((s) => (
            <div key={s.key}>
              <div className="flex items-baseline justify-between mb-2">
                <label className="text-sm text-white">{s.name}</label>
                <span className="font-mono text-sm text-ember-400">
                  {qty[s.key]} {s.unit}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={s.max}
                value={qty[s.key]}
                onChange={(e) =>
                  setQty({ ...qty, [s.key]: parseInt(e.target.value) })
                }
                className="w-full accent-ember-500"
              />
              <div className="flex justify-between text-[10px] text-ink-100/40 font-mono uppercase tracking-widest mt-1">
                <span>0</span>
                <span>
                  {formatter.format(annualize(s, qty[s.key]))} / yr
                </span>
                <span>{s.max}</span>
              </div>
            </div>
          ))}
        </div>

        <aside className="rounded-2xl border border-ember-500/30 bg-gradient-to-b from-ember-500/10 to-transparent p-8 space-y-6">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-ember-400 mb-2">
              Annual revenue
            </div>
            <div className="font-display text-5xl text-white">
              {formatter.format(total)}
            </div>
            <div className="text-sm text-ink-100/60 mt-1">
              {formatter.format(monthly)} / mo
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 space-y-3 text-xs">
            {breakdown.map(({ s, total }) => (
              <div
                key={s.key}
                className="flex justify-between text-ink-100/70"
              >
                <span className="truncate pr-2">{s.name.split(" (")[0]}</span>
                <span className="font-mono text-white shrink-0">
                  {formatter.format(total)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6">
            <div className="text-[10px] uppercase tracking-widest text-signal-400 mb-2">
              Margin assumption
            </div>
            <div className="text-ink-100/80 text-sm">
              At 70% margin (AI-native, lean), take-home: {" "}
              <span className="font-mono text-white">
                {formatter.format(total * 0.7)}
              </span>
            </div>
          </div>
        </aside>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-4 text-sm text-ink-100/70">
        <Note title="The ascension math">
          10% of Sprint buyers → Roadmap = ~12 ascensions/yr. Default Roadmap
          slider assumes 24/yr — so half come from Sprint ascension, half from
          direct. Realistic.
        </Note>
        <Note title="The Mastermind hedge">
          Default keeps Mastermind at 0. It&rsquo;s a Year 2 lever. But selling
          even 4 founder-friend founding members at $15K = $60K cushion if the
          rest underperforms.
        </Note>
        <Note title="The expansion path">
          Push membership to 150 + Roadmap to 4/mo + Mastermind to 6 →
          $370K Year 2 trajectory without a single new product.
        </Note>
      </div>
    </Section>
  );
}

function Note({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-ink-900 p-5">
      <div className="text-[10px] uppercase tracking-widest text-ember-500 mb-2">
        {title}
      </div>
      <p className="leading-relaxed">{children}</p>
    </div>
  );
}
