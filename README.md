# Jeremiah Su — The Beyond Monetization Playbook

A 90-day operating plan to turn Jeremiah Su's stage authority, exit credibility, and AI-native expertise into an owned funnel that clears $150K in Year 1 — without recreating the 35-staff agency he just left.

Built as a deployable Next.js site so the playbook is itself a working artifact: live URL, editable, forkable.

## What's inside

A single long-form playbook with 10 sections:

1. **Diagnostic** — the three structural problems quietly compounding under the vibe
2. **Mentor Map** — Chris Do (primary), Russell Brunson (mechanics), Tony Robbins/SR (stage), Vishen (region) — ranked by transferability
3. **Rebel Scale Framework v2** — refined with measurable artifacts at each act
4. **Offer Ladder** — re-architected with the gravity moved up
5. **Revenue Calculator** — interactive sliders showing the path to $150K and $370K
6. **90-Day Plan** — week-by-week, three phases, no distractions
7. **Asset Vault** — verified open-source repos and services
8. **Stolen Plays** — Hormozi's Value Equation, Brunson's Perfect Webinar, Chris Do's outcome reframe, Vishen's A-Fest curation
9. **Singapore Edge** — SUTE, EDG, AI Apex Fund, regional arbitrage
10. **Risk Map** — eight failure modes ranked by severity

## Stack

- **Next.js 15** (app router) on **Vercel**
- **Tailwind CSS 3** + **shadcn-style** custom components
- **TypeScript** strict
- **Lucide** icons + Google Fonts (Inter / Instrument Serif / JetBrains Mono)

No CMS. No DB. The strategy is the source. Edit the components directly to revise.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy

This is a vanilla Next.js project. To deploy on Vercel:

```bash
# install vercel CLI if you don't have it
npm i -g vercel

# from the project root
vercel
```

Or click "Import Project" in the Vercel dashboard and point at this repo.

## File map

```
app/
  layout.tsx           Root layout, fonts, metadata
  page.tsx             Composes all sections
  globals.css          Tailwind + custom utilities
components/
  Nav.tsx              Sticky top nav with active-section tracking
  Hero.tsx             Headline + summary stats
  Section.tsx          Shared section primitive (number/eyebrow/title/intro)
  Diagnostic.tsx       Section 01 — the three root problems
  MentorMap.tsx        Section 02 — mentor archetype ranking
  Framework.tsx        Section 03 — Rebel Scale v2 with artifacts
  Ladder.tsx           Section 04 — offer architecture
  Calculator.tsx       Section 05 — interactive revenue calculator
  Plan.tsx             Section 06 — 90-day plan
  Vault.tsx            Section 07 — asset vault (verified repos/services)
  Mechanics.tsx        Section 08 — four stolen plays
  Edge.tsx             Section 09 — Singapore + Asia edge
  Risk.tsx             Section 10 — risk map
  Closer.tsx           Closing CTA + footer
lib/
  utils.ts             cn() helper
```

## How to update content

All copy lives inline in the component files. There's no CMS. To revise:

- Update the offer ladder → `components/Ladder.tsx` (`tiers` array)
- Add a new mentor → `components/MentorMap.tsx` (`mentors` array)
- Change the 90-day phases → `components/Plan.tsx` (`phases` array)
- Tune the calculator defaults → `components/Calculator.tsx` (`streams` array)

The intent is that Jeremiah (or his ops manager) can fork this, edit copy, and redeploy in under an hour.

## Source material

- Jeremiah's intake document (April 2026)
- Mentor archetype research across 15 creators
- Verified open-source repo audit
- Public profiles, interviews, podcast appearances

## License

Private to Jeremiah Su. Do whatever you want with it inside The Beyond ecosystem.
