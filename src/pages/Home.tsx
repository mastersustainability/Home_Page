import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { ButtonLink, SectionIntro } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { assetUrl, contactLinks } from "../data/site";
import { defaults, levers, marginStatus, simulate, type Levers } from "../lib/scenario";

/*
 * Homepage content aligned with Master Sustainability / Muressons Global.
 */

const sessionSpecs = [
  {
    title: "Region & currency",
    text: "Configured for your region in dollars, rupees (lakh and crore), euros or yuan.",
  },
  {
    title: "Company & climate",
    text: "A diversified group, or in Enterprise a single industry under scenarios like Net Zero 2050.",
  },
  {
    title: "Group size",
    text: "Up to 30 teams in a cohort, each with one driver and up to five teammates following.",
  },
  {
    title: "Equipment & room",
    text: "Laptops or tablets with a current browser, nothing to install, plus a projector for shared screens.",
  },
];

export default function Home() {
  return (
    <>
      <title>Master Sustainability — Business simulations for executive education</title>
      <meta
        name="description"
        content="Master Sustainability publishes business simulations for executive education and MBA classrooms. Teams lead a company through five simulated years and find out where the obligations nobody recorded become costs the accounts must carry."
      />

      {/* ───────────────────── SECTION 1: IMMERSIVE EDITORIAL HERO ───────────────────── */}
      <section className="relative overflow-hidden bg-[#0e3327] text-white" aria-label="Introduction">
        {/* Full-width sustainability simulation ecosystem visual */}
        <img
          src={assetUrl("images/hero-ecosystem.jpg")}
          alt="Connected architectural model of a solar-powered facility, office building, wetland pond, and residential community on a deep forest green surface"
          className="absolute inset-0 h-full w-full object-cover object-[72%_52%] sm:object-[68%_50%] lg:object-right"
          loading="eager"
        />

        {/* Directional left-to-right scrim keeping text crisp while leaving the model unobstructed */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,51,39,0.72)_0%,rgba(14,51,39,0.86)_100%)] lg:bg-[linear-gradient(90deg,rgba(14,51,39,0.92)_0%,rgba(14,51,39,0.68)_38%,rgba(14,51,39,0.12)_60%,rgba(14,51,39,0)_78%)]"
        />

        <div className="container-page relative z-10 flex min-h-[480px] flex-col justify-center py-14 sm:min-h-[520px] lg:h-[580px] lg:py-16">
          <div className="animate-hero-in max-w-2xl">
            <h1 className="text-[2.25rem] leading-[1.06] tracking-[-0.025em] !text-[#F5F4ED] sm:text-[3rem] lg:text-[3.5rem]">
              <span className="block sm:whitespace-nowrap">Learn sustainability</span>
              <span className="block text-[#D6DDC9] sm:whitespace-nowrap">through real decisions.</span>
            </h1>

            <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-white/90 sm:text-base">
              Take the helm for five simulated years. Every investment, shortcut, and trade-off
              comes back to test your company.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink to="/simulations" variant="light">
                Explore Muressons <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
              </ButtonLink>
              <ButtonLink
                to={contactLinks.institutional}
                variant="inverse"
                className="border-white/40 bg-forest/45 hover:bg-forest/75"
              >
                Request Access
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural specification strip anchoring hero to content */}
      <div className="border-b border-line bg-white">
        <dl className="container-page grid grid-cols-2 md:grid-cols-4">
          {[
            { value: "Ten rounds", label: "Each is six months of company time." },
            { value: "Four businesses", label: "Pharma, electronics, consumer goods and software." },
            {
              value: "Five stakeholders",
              label: "A regulator, an investor, an activist, a journalist and the workforce. Each remembers.",
            },
            { value: "Two editions", label: "Enterprise for a full course. Lite for a three-hour session." },
          ].map((stat, i) => (
            <div
              key={stat.value}
              className={`group py-5 transition-colors duration-200 hover:bg-surface/80 ${i % 2 === 1 ? "border-l border-line pl-5" : "pr-5"} ${
                i < 2 ? "border-b border-line md:border-b-0" : ""
              } ${i > 0 ? "md:border-l md:border-line md:pl-7" : ""}`}
            >
              <dd className="text-sm font-semibold tracking-tight text-forest transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[15px]">
                {stat.value}
              </dd>
              <dt className="mt-0.5 text-xs leading-relaxed text-charcoal-subtle">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* ─────────────── SECTION 2: THE TWO LEDGERS ─────────────── */}
      <section className="border-b border-moss bg-offwhite">
        <div className="container-page section-y">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <SectionIntro
                className="md:col-span-7"
                title="Muressons Global as play begins."
              />
              <p className="text-sm leading-relaxed text-charcoal-muted md:col-span-5 md:pb-1">
                The financial ledger is the standard company&apos;s opening position; a facilitator can
                change it. The second ledger is where the simulation spends its time.
              </p>
            </div>
          </Reveal>

          {/* Asymmetric editorial blocks with integrated imagery */}
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* Primary featured block: Recorded (Opening Financial Ledger) */}
            <Reveal className="lg:col-span-12">
              <article className="group card-hover grid overflow-hidden rounded-lg border border-moss bg-white lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-forest uppercase">
                      Recorded · Opening Financial Ledger ($ million)
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-medium text-charcoal sm:text-[1.75rem]">
                      The balance sheet every team inherits
                    </h3>
                    <dl className="mt-5 divide-y divide-moss border-y border-moss text-sm">
                      {[
                        ["Revenue, each round", "$53.5M"],
                        ["Operating cost, each round", "($34.3M)"],
                        ["EBITDA (earnings before interest, tax, depreciation and amortisation)", "$19.2M"],
                        ["Treasury at the start", "$50.0M"],
                        ["Posted from the second ledger", "Set by your decisions"],
                      ].map(([entry, value]) => (
                        <div key={entry} className="row-hover -mx-2 flex items-baseline justify-between gap-4 rounded px-2 py-2.5">
                          <dt className="text-charcoal-muted">{entry}</dt>
                          <dd className="shrink-0 font-semibold tabular-nums text-charcoal">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <div className="overflow-hidden lg:col-span-6">
                  <img
                    src={assetUrl("images/home-financial-ledger.jpg")}
                    alt="Warm study desk with matte capital blocks, stacked sage tokens, an open ledger notebook, a forest-green pen, and a laptop showing green financial charts"
                    className="h-60 w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:h-full"
                    loading="lazy"
                  />
                </div>
              </article>
            </Reveal>

            {/* Secondary block 1: Not yet recorded (Second Ledger) */}
            <Reveal delay={80} className="lg:col-span-7">
              <article className="group card-hover flex h-full flex-col overflow-hidden rounded-lg border border-moss bg-white">
                <div className="aspect-[16/8] w-full overflow-hidden">
                  <img
                    src={assetUrl("images/home-second-ledger.jpg")}
                    alt="Isometric matte off-white and sage architectural model on deep forest green connecting an industrial plant, river watershed, and community homes"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-forest uppercase">
                      Not Yet Recorded · The Second Ledger
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl font-medium text-charcoal">
                      Obligations waiting to fall due
                    </h3>
                    <dl className="mt-4 divide-y divide-moss border-t border-moss text-sm">
                      {[
                        ["Groundwater its suppliers draw", "Posted"],
                        ["A community's consent to a plant", "No date"],
                        ["The exhaustion of a workforce", "No date"],
                        ["The gap between what it said and what it did", "No date"],
                      ].map(([obligation, due]) => (
                        <div key={obligation} className="row-hover -mx-2 flex items-baseline justify-between gap-4 rounded px-2 py-2.5">
                          <dt className="text-charcoal-muted">{obligation}</dt>
                          <dd className="shrink-0 text-xs font-semibold text-forest">{due}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-xs leading-relaxed text-charcoal-subtle">
                      Converted by a price, a regulation, a liability or the withdrawal of consent.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Secondary block 2: How decisions compound */}
            <Reveal delay={160} className="lg:col-span-5">
              <article className="group dark-card-hover flex h-full flex-col justify-between rounded-lg border border-white/10 bg-forest p-6 text-white sm:p-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-moss uppercase">
                    Inside the Simulation
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-medium !text-offwhite">
                    What you neglect early shapes what you can afford later
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    Every team runs a company in the same industry. Five stakeholders—a regulator, an
                    investor, an activist, a journalist and the workforce—keep score and remember what
                    they were promised across all ten rounds.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="text-xs text-white/65">
                    Explore how the ten rounds, stakeholder negotiations and scoring model work in
                    detail.
                  </p>
                  <Link
                    to="/simulations"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-offwhite transition-colors hover:text-moss"
                  >
                    How Muressons Works{" "}
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── SECTION 4: INTERACTIVE PREVIEW & WHO ADOPTS IT ─────────────── */}
      <section className="bg-white">
        <div className="container-page section-y">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionIntro
                title={
                  <>
                    Feel the trade-off{" "}
                    <span className="text-forest">in under a minute.</span>
                  </>
                }
                description="Adjust the strategy for one business unit and watch emissions, operating margin, and ESG rating shift together. The full Muressons simulation adds capital allocation, stakeholders, and shocks."
              />
              <div className="mt-6">
                <ButtonLink to={contactLinks.trial}>
                  Request Access <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              <MiniScenario />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── SECTION 5: HERE FOR A SESSION & PRACTICALITIES ─────────────── */}
      <section className="bg-forest text-white">
        <div className="container-page section-y">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <h2 className="text-[1.85rem] leading-[1.14] !text-offwhite md:text-[2.4rem]">
                  Here for a session?
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-white/75 lg:col-span-5 lg:col-start-8">
                Go straight to your simulation. Your facilitator or programme administrator has your
                sign-in details.
              </p>
            </div>
          </Reveal>

          {/* 4-column configuration & practicalities strip */}
          <Reveal delay={80}>
            <dl className="mt-10 grid grid-cols-1 border-y border-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {sessionSpecs.map((item, i) => (
                <div
                  key={item.title}
                  className={`py-6 transition-colors duration-200 hover:bg-white/[0.04] ${i > 0 ? "border-t border-white/15 sm:border-t-0" : ""} ${
                    i % 2 === 1 ? "sm:border-l sm:border-white/15 sm:pl-6" : "sm:pr-6"
                  } ${i >= 2 ? "sm:border-t sm:border-white/15 lg:border-t-0" : ""} ${
                    i > 0 ? "lg:border-l lg:border-white/15 lg:pl-7" : ""
                  }`}
                >
                  <dt className="font-display text-xl font-medium text-offwhite">{item.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Participants & Facilitators cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal delay={100}>
              <div className="group dark-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/15 bg-white/[0.04] p-6 hover:bg-white/[0.07] sm:p-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 bg-sage opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-moss uppercase">
                    Participants
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-medium !text-offwhite">
                    Play Muressons with your team
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Use the player ID or view code your facilitator gave you. Teams include one driver
                    and up to five teammates following on their own screens.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="group dark-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/15 bg-white/[0.04] p-6 hover:bg-white/[0.07] sm:p-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 bg-sage opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-moss uppercase">
                    Facilitators
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-medium !text-offwhite">
                    Manage cohorts from your console
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Set up cohorts, pace the rounds and run the debrief from your console—with
                    recorded evidence beside every score.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5">
                  <ButtonLink to={contactLinks.trial} variant="inverse">
                    Request Access <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────── WHO ADOPTS IT ─────────────── */}
      <section className="bg-white">
        <div className="container-page section-y">
          <Reveal>
            <h2 className="font-display text-[1.85rem] leading-[1.14] text-charcoal md:text-[2.35rem]">
              Who adopts it.
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal delay={80}>
              <article className="group card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-moss bg-white p-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-forest uppercase">
                    For Educators · MBA &amp; Executive Programmes
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-charcoal transition-colors duration-200 group-hover:text-forest">
                    Faculty and programme directors
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                    For second-year MBA electives and executive programmes in sustainability
                    strategy, corporate responsibility and strategic management. Assessment rests on
                    the reasoning teams record, with the evidence shown beside every score.
                  </p>
                </div>
                <div className="mt-6">
                  <ButtonLink to="/simulations#lite" variant="secondary">
                    Muressons for Educators <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                  </ButtonLink>
                </div>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <article className="group dark-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-forest p-7 text-white">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 bg-sage opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-moss uppercase">
                    For Organisations · Leadership Cohorts
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium !text-offwhite">
                    Learning and development teams
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    For leadership cohorts who need practice at trade-offs between financial and
                    non-financial performance. The Lite edition fits a single session of about three
                    hours; Enterprise runs across a full course.
                  </p>
                </div>
                <div className="mt-6">
                  <ButtonLink to="/simulations#enterprise" variant="light">
                    Muressons for Organisations <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════ MINI SCENARIO ═══════════════════════════════════ */

function MiniScenario() {
  const [values, setValues] = useState<Levers>(defaults);
  const r = simulate(values);

  const results = [
    {
      label: "Emissions",
      value: r.emissions.toLocaleString(),
      unit: "tCO₂e",
      note: `${r.reduction}% below baseline`,
    },
    {
      label: "Margin",
      value: `${r.margin}`,
      unit: "%",
      note: marginStatus(r.margin),
    },
    {
      label: "ESG score",
      value: `${r.esg}`,
      unit: "/ 100",
      note: "Stakeholder rating",
    },
  ];

  return (
    <figure>
      <form
        className="overflow-hidden rounded-lg border border-moss bg-white transition-[border-color,box-shadow] duration-300 hover:border-forest/35 hover:shadow-[0_14px_30px_-14px_rgba(24,61,50,0.14)]"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Try a simplified scenario"
      >
        <div className="flex items-center justify-between gap-4 border-b border-moss bg-offwhite/70 px-5 py-3.5">
          <p className="text-sm font-medium text-charcoal">
            One business unit{" "}
            <span className="hidden font-normal text-charcoal-subtle sm:inline">· Year 1 preview</span>
          </p>
          <button
            type="button"
            onClick={() => setValues(defaults)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-charcoal-muted transition-colors hover:bg-moss/40 hover:text-forest"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.75} aria-hidden /> Reset
          </button>
        </div>

        <div className="grid gap-5 px-5 py-6 sm:grid-cols-2">
          {levers.map((l) => (
            <div key={l.key}>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`try-${l.key}`} className="text-sm font-medium text-charcoal">
                  {l.label}
                </label>
                <output
                  htmlFor={`try-${l.key}`}
                  className="text-xs font-semibold tabular-nums text-forest"
                >
                  {values[l.key]}%
                </output>
              </div>
              <input
                id={`try-${l.key}`}
                type="range"
                min={0}
                max={100}
                step={5}
                value={values[l.key]}
                onChange={(e) => setValues((v) => ({ ...v, [l.key]: Number(e.target.value) }))}
                className="mt-2.5 w-full cursor-pointer"
              />
            </div>
          ))}
        </div>

        <dl className="grid grid-cols-3 border-t border-moss bg-offwhite" aria-live="polite">
          {results.map((m, i) => (
            <div
              key={m.label}
              className={`min-w-0 px-4 py-4 transition-colors duration-200 hover:bg-white sm:px-5 ${i > 0 ? "border-l border-moss" : ""}`}
            >
              <dt className="text-xs text-charcoal-muted">{m.label}</dt>
              <dd className="mt-1 flex flex-wrap items-baseline gap-x-1">
                <span className="text-lg font-bold tracking-tight tabular-nums text-forest sm:text-xl">
                  {m.value}
                </span>
                <span className="text-xs text-charcoal-subtle">{m.unit}</span>
              </dd>
              <dd className="mt-0.5 text-[11px] text-charcoal-subtle">{m.note}</dd>
            </div>
          ))}
        </dl>
      </form>
      <figcaption className="mt-2.5 text-xs text-charcoal-subtle">
        An interactive illustration only—not the full Muressons model.
      </figcaption>
    </figure>
  );
}
