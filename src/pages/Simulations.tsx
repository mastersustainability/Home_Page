import { useState } from "react";
import {
  ArrowRight,
  Check,
  Laptop,
  MessageSquare,
  Presentation,
  Scale,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { ButtonLink, PageHeader, SectionIntro } from "../components/ui";
import { Reveal } from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { assetUrl, contactLinks } from "../data/site";

// UniSim Enterprise content drawn from "Muressons — A Note on the Simulation".

type Edition = {
  id: string;
  name: string;
  meta: string;
  description: string;
  features: string[];
  cta: string;
  to: string;
  dark?: boolean;
};

const editions: Edition[] = [
  {
    id: "lite",
    name: "UniSim Lite",
    meta: "One session · 90, 120 or 180 minutes",
    description:
      "Five years of consequences in one afternoon. A leadership cohort runs competing companies through five simulated years in a single sitting—three hours is typical.",
    features: [
      "Five simulated years in one sitting (3 hours typical)",
      "Built-in schedules for 90, 120, and 180 minutes",
      "Includes an introduction, the five years, and a debrief",
      "Up to 30 teams (one driver and up to five teammates per team)",
      "Controlled access — free or nominal, subject to faculty or institutional approval",
      "Runs on laptops or tablets in a current browser, nothing to install",
    ],
    cta: "Request Access",
    to: contactLinks.trial,
  },
  {
    id: "enterprise",
    name: "UniSim Enterprise",
    meta: "A programme · 10 rounds",
    description:
      "Ten rounds with a facilitated debrief after each. Runs across two blocks a few weeks apart or as a residential week, giving a cohort time to see early decisions come due.",
    features: [
      "Ten rounds covering five simulated years with a debrief after each",
      "Diversified group or a single business in one industry",
      "Play under a named climate scenario, such as Net Zero 2050",
      "Stakeholder negotiation rooms and black-swan shocks",
      "Facilitator console, Debrief Room, and LMS grade exports",
      "Commercial access, configured to organisational requirements",
    ],
    cta: "Contact us",
    to: contactLinks.institutional,
    dark: true,
  },
];

const contextOptions = [
  { title: "Region", text: "The cohort plays in the region you choose." },
  { title: "Currency", text: "Figures display in dollars, rupees, euros or yuan. Rupee cohorts can read in lakh and crore." },
  { title: "Company", text: "A diversified group, or in the Enterprise edition a single business in one industry." },
  { title: "Climate", text: "The Enterprise edition can play under a named climate scenario, such as Net Zero 2050." },
];

const practicalities = [
  {
    icon: Users,
    title: "Group size",
    highlight: "Up to 30 teams",
    text: "Up to 30 teams in a cohort. Each team has one driver and up to five teammates following.",
  },
  {
    icon: Laptop,
    title: "Equipment",
    highlight: "Browser only",
    text: "Laptops or tablets with a current browser. There is nothing to install.",
  },
  {
    icon: Presentation,
    title: "In the room",
    highlight: "Facilitator & screen",
    text: "A facilitator, and a projector for the shared screens.",
  },
];

const facts = [
  { value: "10 rounds", label: "five simulated years, 2026 to 2030" },
  { value: "180 players", label: "30 teams of six in one cohort" },
  { value: "4 business units", label: "Pharma, Electronics, Consumer Goods, Software" },
  { value: "~45 min", label: "per round in a facilitated session" },
];

const units = [
  { name: "Pharma", exposure: "High water dependency and close regulatory scrutiny" },
  { name: "Electronics", exposure: "The highest carbon intensity in the group and a complex global supply chain" },
  { name: "Consumer Goods", exposure: "Packaging waste, supply-chain complexity and exposure to consumer boycotts" },
  { name: "Software", exposure: "Enterprise software and AI services, the highest governance risk, and dependence on scarce talent" },
];

const rounds = [
  { theme: "Foundations", decision: "How deep an ESG audit to run, from a forensic audit to a surface scan, plus the stakeholder map" },
  { theme: "Double materiality", decision: "Map the issues that matter financially and to people and the planet; decide how strictly capital follows that map" },
  { theme: "Scope 3 emissions", decision: "Switch suppliers, issue a green bond, or offset and defer" },
  { theme: "Contagion", decision: "A labour-rights exposé in Electronics: full remediation, damage-control PR, or deny and deflect" },
  { theme: "Physical climate risk", decision: "A cyclone threatens the main manufacturing corridor: engineered defences, nature-based buffers, or insurance only" },
  { theme: "AI bias", decision: "A biased hiring algorithm in Software: an ethical overhaul, a quiet patch, or keep monetising it" },
  { theme: "Circularity", decision: "New waste rules: a full circular redesign, producer responsibility, or waste-to-energy" },
  { theme: "Water stress", decision: "A drought: water efficiency for every unit, protect Electronics only, or a desalination mega-project" },
  { theme: "Just transition", decision: "Closing three legacy factories with 2,000 jobs at risk: close now, manage the transition, or fund the community" },
  { theme: "Finale", decision: "An activist investor with a blocking stake, or one of four other endings: resist and integrate, spin off, or divest" },
];

const steps = [
  { title: "Briefing", text: "The round's crisis and what has changed, with messages from four board advisers whose advice reflects their own priorities." },
  { title: "Decision", text: "Three responses, shown first as reasoning only, so teams argue about the logic before the numbers." },
  { title: "Capital", text: "The team spreads the sustainability fund across the four units and sees what each amount buys." },
  { title: "Prediction", text: "Before committing, the team forecasts treasury and reputation and says how sure it is. Forecasts are scored later." },
  { title: "Results", text: "A one-line verdict, a bridge from earnings to what decisions and events cost, and the full chain of consequences." },
];

const mechanics = [
  {
    icon: Users,
    title: "Autonomous stakeholders",
    text: "An EU regulator, an employee collective, a Nordic pension fund, a community council and an investigative journalist each track what they care about, moving from dormant to triggered. A triggered stakeholder acts: an inquiry, a divestment, a viral story.",
  },
  {
    icon: MessageSquare,
    title: "Negotiation rooms",
    text: "Once a stakeholder is agitated, a team can request a private six-turn meeting. Rapport lowers the price of concessions by up to 30%. Every deal is binding, and broken promises make every later meeting more expensive.",
  },
  {
    icon: Zap,
    title: "Black swans",
    text: "Thirteen unscheduled shocks, from a sovereign debt crisis to a ransomware attack or a critical-mineral embargo, can strike between rounds. One seed per cohort keeps the draws reproducible for the debrief.",
  },
  {
    icon: Scale,
    title: "The Shadow Board",
    text: "In Round 5, three directors argue for three answers to the cyclone. The team must publicly reject one argument, revealing whose logic it treats as least legitimate.",
  },
  {
    icon: TrendingUp,
    title: "The industry trust index",
    text: "Each company's trust is compared with the cohort average. More trusted companies gain revenue from less trusted ones, and one company's scandal costs the whole industry.",
  },
];

const facilitator = [
  { title: "Situation Room", text: "One card per team showing its round, treasury and last activity, plus which stakeholders are close to acting against which team." },
  { title: "Pacing", text: "Rounds open on the facilitator's command, run freely with a timeout, or follow a published schedule of closing times." },
  { title: "Room screens", text: "Projector views for the plenary: standings, an operations map, a trading floor and a console for live shocks." },
  { title: "Debrief Room", text: "Talking points drafted from the recorded play, each showing the figures behind it and tagged to a programme outcome." },
  { title: "Assessment", text: "A rubric scores each team from 0 to 4 on four dimensions. Terminal value carries 20% of the grade by default, and can be set to zero." },
  { title: "Exports", text: "Grades export to Canvas, Moodle and Blackboard, with an assurance-of-learning report mapped to programme outcomes." },
];

export default function Simulations() {
  return (
    <>
      <title>Simulations: UniSim Lite and UniSim Enterprise — Master Sustainability</title>
      <meta
        name="description"
        content="Compare UniSim Lite, a short introductory simulation with controlled access for faculty, and UniSim Enterprise, the comprehensive ten-round simulation for organisations."
      />

      <PageHeader
        image={assetUrl("images/simulations-header.jpg")}
        imageAlt="Close-up of a participant's hand on a laptop trackpad displaying the sustainability simulation dashboard against a deep forest green backdrop"
        imagePosition="object-[65%_50%]"
        title="Five years of consequences in one afternoon—or across a full programme."
        description="In the Lite edition of Muressons, a leadership cohort runs competing companies through five simulated years in a single session of about three hours. Enterprise expands to ten facilitated rounds."
      />

      {/* ---------- Editions ---------- */}
      <section id="editions" className="container-page section-y scroll-mt-20">
        <div className="grid gap-5 md:grid-cols-2">
          {editions.map((e, i) => (
            <Reveal key={e.id} delay={i * 100}>
              <EditionCard edition={e} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Inside UniSim Enterprise ---------- */}
      <section className="border-t border-line">
        <div className="container-page section-y">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionIntro
              title="Every team takes over the same company: Muressons Group."
              description="A diversified group with four business units. Each team starts with $50M in the treasury, EBITDA of $19.2M a year, a reputation of 50 out of 100 and annual emissions of 2,635 tonnes of CO₂e."
            />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <figure className="group">
              <div className="overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow] duration-300 group-hover:border-forest/35 group-hover:shadow-[0_14px_30px_-14px_rgba(24,61,50,0.16)]">
                <img
                  src={assetUrl("images/simulations-cohort.jpg")}
                  alt="Five learners collaborating around a dark wood table with a laptop simulation dashboard and a four-building architectural model of Muressons Group"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-navy-subtle">
                Teams of a driver and up to five watchers collaborating around the same scenario.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <dl className="mt-12 grid grid-cols-2 border-y border-line md:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.value}
                className={[
                  "flex flex-col gap-1 border-line py-8 transition-colors duration-200 hover:bg-surface/80",
                  i % 2 === 1 ? "border-l pl-6" : "pr-6",
                  i < 2 ? "border-b md:border-b-0" : "",
                  i > 0 ? "md:border-l md:pl-8" : "",
                ].join(" ")}
              >
                <dt className="order-last text-sm text-navy-muted">{f.label}</dt>
                <dd className="text-xl font-medium tracking-tight text-forest md:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden rounded-lg border border-line bg-white">
            <div className="hidden grid-cols-12 border-b border-line bg-surface px-6 py-3.5 text-sm font-medium sm:grid">
              <span className="col-span-4">Business unit</span>
              <span className="col-span-8">What makes it exposed</span>
            </div>
            <ul>
              {units.map((u) => (
                <li
                  key={u.name}
                  className="row-hover grid gap-1 border-b border-line px-6 py-5 last:border-b-0 sm:grid-cols-12 sm:gap-0"
                >
                  <span className="font-medium sm:col-span-4">{u.name}</span>
                  <span className="text-navy-muted sm:col-span-8">{u.exposure}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        </div>
      </section>

      {/* ---------- Ten rounds ---------- */}
      <section className="border-t border-line">
        <div className="container-page section-y">
          <Reveal>
            <SectionIntro
              title="From diagnosis, to crisis, to an end-game reckoning."
              description="Each round brings a crisis with three responses that move cash, reputation, emissions, social licence and governance risk in different directions. The cash gap between them grows from $3M in Round 1 to $30M in Round 10."
            />
          </Reveal>
          <Reveal delay={80}>
            <ol className="mt-14 overflow-hidden rounded-lg border border-line bg-white">
              {rounds.map((r, i) => (
                <li
                  key={r.theme}
                  className="group row-hover grid grid-cols-[3rem_1fr] gap-x-2 border-b border-line px-5 py-5 last:border-b-0 sm:grid-cols-[4rem_14rem_1fr] sm:px-6"
                >
                  <span className="text-sm text-navy-subtle tabular-nums transition-colors duration-200 group-hover:text-forest">
                    R{i + 1}
                  </span>
                  <span className="font-medium transition-colors duration-200 group-hover:text-forest">
                    {r.theme}
                  </span>
                  <span className="col-start-2 mt-1 text-navy-muted sm:col-start-3 sm:mt-0">{r.decision}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <p className="mt-5 max-w-3xl text-sm text-navy-subtle">
            Alongside each crisis, teams allocate a sustainability capital fund of 20% of the treasury
            across the four units. Backing a green response with too little capital is read by the
            market as greenwashing.
          </p>
        </div>
      </section>

      {/* ---------- How a round works ---------- */}
      <section className="bg-surface">
        <div className="container-page section-y">
          <Reveal>
            <SectionIntro
              title="The same five steps every time."
              description="The facilitator holds the gate between commit and reveal, so results are released to the whole room at once and every round ends in a debrief."
            />
          </Reveal>
          <Reveal delay={80}>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="group relative bg-white p-6 transition-colors duration-200 hover:bg-surface/80 md:p-7"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="text-sm text-navy-subtle tabular-nums transition-colors duration-200 group-hover:text-forest">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-6 text-lg font-medium transition-colors duration-200 group-hover:text-forest">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ---------- Mechanics ---------- */}
      <MechanicsSection />

      {/* ---------- Facilitator ---------- */}
      <section className="bg-forest text-white">
        <div className="container-page section-y">
          <Reveal>
            <h2 className="max-w-2xl text-[1.75rem] leading-[1.15] !text-offwhite md:text-[2.25rem]">
              A console that shows who has committed, who is struggling, and what is about to happen.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {facilitator.map((f) => (
                <div
                  key={f.title}
                  className="-mx-3 rounded-lg border-t border-white/15 px-3 py-7 transition-colors duration-200 hover:bg-white/[0.05]"
                >
                  <h3 className="font-medium !text-offwhite">{f.title}</h3>
                  <p className="mt-2 text-white/75">{f.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Formats, Context & Practicalities ---------- */}
      <section id="context" className="bg-surface scroll-mt-20">
        <div className="container-page section-y">
          <Reveal>
            <SectionIntro
              title="Set up for your context."
              description="Each cohort is configured before play begins, so the company on the screen reads like one your people could work for."
            />
          </Reveal>

          <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contextOptions.map((opt, i) => (
              <Reveal key={opt.title} delay={i * 60}>
                <div className="group card-hover relative h-full overflow-hidden rounded-lg border border-line bg-white p-6">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <dt className="font-display text-xl font-medium text-charcoal transition-colors duration-200 group-hover:text-forest">
                    {opt.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-navy-muted">{opt.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <div className="mt-14 border-t border-line pt-12">
            <Reveal>
              <h3 className="font-display text-2xl font-medium text-charcoal sm:text-3xl">
                Practicalities
              </h3>
            </Reveal>

            <dl className="mt-8 grid gap-5 md:grid-cols-3">
              {practicalities.map(({ icon: Icon, title, highlight, text }, i) => (
                <Reveal key={title} delay={i * 80}>
                  <div className="group card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-white p-6 sm:p-7">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-xs font-semibold tracking-[0.06em] text-forest uppercase">
                          {title}
                        </dt>
                        <Icon
                          className="size-4.5 text-sage transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-forest"
                          strokeWidth={1.65}
                          aria-hidden
                        />
                      </div>
                      <dd className="mt-4 font-display text-2xl font-medium text-charcoal transition-colors duration-200 group-hover:text-forest">
                        {highlight}
                      </dd>
                    </div>
                    <dd className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-navy-muted">
                      {text}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand
        title="Plan a session for your cohort."
        text="Tell us who is in the room and how long you have them for. We will reply with a suggested format and a walkthrough."
      />
    </>
  );
}

function MechanicsSection() {
  const [active, setActive] = useState<number>(0);

  return (
    <section className="border-t border-line bg-[#F3F6F3]">
      <div className="container-page section-y grid gap-12 md:grid-cols-12">
        <Reveal className="md:sticky md:top-24 md:col-span-5 md:self-start">
          <SectionIntro
            title="No team can plan ten rounds in advance."
            description="And none can win by looking only at its own numbers."
          />

          <div className="mt-8 rounded-lg bg-forest p-6 text-white">
            <p className="text-xs font-medium tracking-[0.06em] text-sage uppercase">
              Five active pressures
            </p>
            <ul className="mt-4 divide-y divide-white/10">
              {mechanics.map(({ icon: Icon, title }, i) => {
                const isSelected = active === i;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className={`flex w-full items-center gap-3 py-3 text-left text-sm transition-colors duration-200 ${
                        isSelected ? "text-white" : "text-white/60 hover:text-white/90"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`size-1.5 shrink-0 rounded-full transition-all duration-200 ${
                          isSelected ? "scale-125 bg-sage" : "bg-white/25"
                        }`}
                      />
                      <Icon
                        className={`size-4 shrink-0 transition-colors duration-200 ${
                          isSelected ? "text-sage" : "text-white/45"
                        }`}
                        strokeWidth={1.65}
                        aria-hidden
                      />
                      <span className="font-medium">{title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4 md:col-span-7">
          {mechanics.map(({ icon: Icon, title, text }, i) => {
            const isSelected = active === i;
            return (
              <Reveal key={title} delay={i * 70}>
                <article
                  onMouseEnter={() => setActive(i)}
                  className={`group card-hover relative overflow-hidden rounded-lg border bg-white p-6 sm:p-7 ${
                    isSelected
                      ? "border-forest/40 shadow-[0_14px_30px_-14px_rgba(24,61,50,0.16)]"
                      : "border-forest/10"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-1 transition-all duration-300 ${
                      isSelected
                        ? "bg-forest opacity-100"
                        : "bg-sage/50 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <div className="flex items-start gap-4">
                    <Icon
                      className={`mt-1 size-5 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? "text-forest"
                          : "text-sage group-hover:-translate-y-0.5 group-hover:text-forest"
                      }`}
                      strokeWidth={1.65}
                      aria-hidden
                    />
                    <div>
                      <h3 className="font-display text-xl font-medium text-charcoal transition-colors duration-200 group-hover:text-forest sm:text-[1.35rem]">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-[15px]">
                        {text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function EditionCard({ edition: e }: { edition: Edition }) {
  const dark = !!e.dark;
  return (
    <article
      id={e.id}
      className={`group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-lg p-8 md:p-10 ${
        dark
          ? "dark-card-hover border border-white/10 bg-navy text-white"
          : "card-hover border border-line bg-white"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
          dark ? "bg-sage" : "bg-forest"
        }`}
      />
      <p className={`text-sm ${dark ? "text-white/60" : "text-navy-subtle"}`}>{e.meta}</p>
      <h2
        className={`mt-3 text-3xl transition-colors duration-200 md:text-4xl ${
          dark ? "!text-white" : "group-hover:text-forest"
        }`}
      >
        {e.name}
      </h2>
      <p className={`mt-4 ${dark ? "text-white/75" : "text-navy-muted"}`}>{e.description}</p>

      <ul className={`mt-8 flex flex-1 flex-col gap-3.5 border-t pt-8 ${dark ? "border-white/15" : "border-line"}`}>
        {e.features.map((f) => (
          <li key={f} className="flex gap-3 text-sm">
            <Check className={`mt-0.5 size-4 shrink-0 ${dark ? "text-sage" : "text-forest"}`} strokeWidth={2} aria-hidden />
            <span className={dark ? "text-white/85" : ""}>{f}</span>
          </li>
        ))}
      </ul>

      <ButtonLink to={e.to} variant={dark ? "light" : "secondary"} className="mt-10 w-full">
        {e.cta} <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
      </ButtonLink>
    </article>
  );
}
