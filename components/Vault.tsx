import { Section, Tag } from "./Section";
import { Github, ExternalLink } from "lucide-react";

type Asset = {
  category: string;
  name: string;
  href: string;
  type: "repo" | "tool" | "service";
  why: string;
  status: "verified" | "ecosystem";
};

const assets: Asset[] = [
  // Diagnostic / Quiz
  {
    category: "Diagnostic / Scorecard",
    name: "ScoreApp",
    href: "https://scoreapp.com",
    type: "service",
    why: "Purpose-built for lead-gen scorecards. $39/mo. Branded PDF output. Ship in days, not weeks. Use this for v1.",
    status: "verified",
  },
  {
    category: "Diagnostic / Scorecard",
    name: "TanStack Form",
    href: "https://github.com/TanStack/form",
    type: "repo",
    why: "If you outgrow ScoreApp in Year 2, this is the headless engine to build a custom scorecard inside the Vercel site.",
    status: "verified",
  },
  {
    category: "Diagnostic / Scorecard",
    name: "OpnForm",
    href: "https://github.com/icrewsystemsofficial/opnform",
    type: "repo",
    why: "Closest open-source Tally / Typeform analog. Self-hosted, free, fully brandable.",
    status: "verified",
  },
  // Community
  {
    category: "Community",
    name: "Skool",
    href: "https://www.skool.com",
    type: "service",
    why: "Use Skool, not Circle. Gamification (points, levels) is built for charismatic founders. Discovery feed = free distribution. Hormozi has trained the market that '$97/mo Skool' = legit.",
    status: "verified",
  },
  {
    category: "Community",
    name: "skool-clone (Vijay Iyer)",
    href: "https://github.com/VijayIyer/skool-clone",
    type: "repo",
    why: "Reference architecture if you ever want to migrate. Don't build this in Year 1.",
    status: "verified",
  },
  {
    category: "Community",
    name: "Discourse",
    href: "https://github.com/discourse/discourse",
    type: "repo",
    why: "Battle-tested OSS forum (Stripe, Figma run on it). Fallback if Skool's pricing changes mid-Year 1.",
    status: "verified",
  },
  // Course / LMS
  {
    category: "Course / LMS",
    name: "LearnHouse",
    href: "https://github.com/learnhouse/learnhouse",
    type: "repo",
    why: "Most polished modern OSS LMS. Block editor, AI elements, certificates. Use when you launch the Bridge product in Year 2.",
    status: "verified",
  },
  // Landing pages
  {
    category: "Landing page / Site",
    name: "shadcn-landing-page",
    href: "https://github.com/nobruf/shadcn-landing-page",
    type: "repo",
    why: "Most popular shadcn-based landing template. Fast start for Sprint and Roadmap sales pages.",
    status: "verified",
  },
  {
    category: "Landing page / Site",
    name: "Magic UI",
    href: "https://github.com/magicuidesign/magicui",
    type: "repo",
    why: "Animation components for high-conversion landing pages. Pairs with shadcn.",
    status: "verified",
  },
  // AI agents (Ghost Library)
  {
    category: "Ghost Library (AI Agents)",
    name: "CrewAI",
    href: "https://github.com/crewAIInc/crewAI",
    type: "repo",
    why: "Role-based agent crews — conceptually closest to 'agency-as-AI-team.' This is what your Ghost agents should be built on.",
    status: "verified",
  },
  {
    category: "Ghost Library (AI Agents)",
    name: "LangChain",
    href: "https://github.com/langchain-ai/langchain",
    type: "repo",
    why: "Orchestration backbone. Industry standard. Required reading for the technical part of the Roadmap delivery.",
    status: "verified",
  },
  {
    category: "Ghost Library (AI Agents)",
    name: "Microsoft AutoGen",
    href: "https://github.com/microsoft/autogen",
    type: "repo",
    why: "Multi-agent framework. Well-documented. Reference when designing client-specific agent stacks.",
    status: "verified",
  },
  {
    category: "Ghost Library (AI Agents)",
    name: "500 AI Agents Projects",
    href: "https://github.com/ashishpatel26/500-AI-Agents-Projects",
    type: "repo",
    why: "Curated index of 500+ agent use cases. Shopping list for your members' Ghost Stack.",
    status: "verified",
  },
  {
    category: "Ghost Library (AI Agents)",
    name: "Vercel knowledge-agent template",
    href: "https://github.com/vercel-labs/knowledge-agent-template",
    type: "repo",
    why: "Official Vercel template for a RAG-based knowledge agent. Drops into your stack. Use as the base for the Member Concierge agent.",
    status: "verified",
  },
  // Stack
  {
    category: "Funnel stack",
    name: "Next.js + Vercel",
    href: "https://vercel.com",
    type: "service",
    why: "Site hosting + deploy. You already have Vercel. This playbook is built on it.",
    status: "verified",
  },
  {
    category: "Funnel stack",
    name: "Cal.com",
    href: "https://github.com/calcom/cal.com",
    type: "repo",
    why: "OSS Calendly alternative. Branded booking pages. Free self-host.",
    status: "verified",
  },
  {
    category: "Funnel stack",
    name: "Resend",
    href: "https://resend.com",
    type: "service",
    why: "Email API for transactional + sequences. Best-in-class DX. Replaces ConvertKit for the funnel layer.",
    status: "verified",
  },
  {
    category: "Funnel stack",
    name: "Sanity / Notion",
    href: "https://www.sanity.io",
    type: "service",
    why: "Sanity for site content; Notion for ops. Don't conflate them.",
    status: "verified",
  },
  // Stripe
  {
    category: "Funnel stack",
    name: "Stripe Checkout",
    href: "https://stripe.com/checkout",
    type: "service",
    why: "Don't build payments. Stripe Checkout for one-shots, Stripe Billing for the membership.",
    status: "verified",
  },
];

const grouped = assets.reduce<Record<string, Asset[]>>((acc, a) => {
  (acc[a.category] = acc[a.category] || []).push(a);
  return acc;
}, {});

export function Vault() {
  return (
    <Section
      id="vault"
      number="07"
      eyebrow="The asset vault"
      title={
        <>
          The exact stack.
          <br />
          <em className="text-ember-400">No mystery.</em>
        </>
      }
      intro={
        <>
          Verified open-source repos and services to build the funnel.
          Every link is real and active as of April 2026. Default to services
          for v1 (Skool, ScoreApp, Stripe, Vercel, Cal.com). Fork repos
          only when growth justifies the build cost — typically Year 2.
        </>
      }
    >
      <div className="space-y-10">
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat}>
            <h3 className="font-display text-2xl mb-4">{cat}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((a) => (
                <a
                  key={a.name}
                  href={a.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-white/10 bg-ink-900 p-5 hover:border-ember-500/40 hover:bg-ember-500/5 transition"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Tag>{a.type === "repo" ? "OSS Repo" : a.type === "service" ? "Service" : "Tool"}</Tag>
                      </div>
                      <h4 className="font-display text-xl text-white group-hover:text-ember-400 transition flex items-center gap-2">
                        {a.type === "repo" ? <Github className="w-4 h-4 opacity-60" /> : null}
                        {a.name}
                        <ExternalLink className="w-3 h-3 opacity-40" />
                      </h4>
                      <p className="text-sm text-ink-100/65 mt-2 leading-relaxed">
                        {a.why}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-[10px] font-mono text-ink-100/40 truncate">
                    {a.href}
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
