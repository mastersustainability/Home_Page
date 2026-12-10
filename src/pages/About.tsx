import { useState } from "react";
import { ArrowRight, FileCheck2, GraduationCap, HeartHandshake } from "lucide-react";
import { ButtonLink, PageHeader, SectionIntro } from "../components/ui";
import { Reveal } from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { assetUrl } from "../data/site";

// Learning philosophy drawn from "Muressons — A Note on the Simulation".

const principles = [
  {
    title: "No right answer, only judgement",
    text: "Our simulations don't hide a correct solution for teams to find. Every decision trades financial results against environmental, social and governance outcomes, and participants practise judgement under uncertainty.",
  },
  {
    title: "Learning happens after the decision",
    text: "We design for consequences that arrive later: the cost three rounds on, the stock that runs down unnoticed, the warning from the measure nobody was watching.",
  },
  {
    title: "The debrief is where the value sits",
    text: "Every round ends in a debrief built on recorded evidence. A programme that keeps the rounds but cuts the debriefs keeps the cost and loses most of the benefit.",
  },
  {
    title: "Judge the decision, not the dice",
    text: "Simulations contain real randomness, so two teams playing identically won't finish identically. Assessment scores the quality of the decisions recorded at the time, not the luck of the outcome.",
  },
];

const concepts = [
  {
    idea: "An externality is a cost you have not paid yet.",
    rounds: "R1 → R4, R5, R8",
    activeRounds: [1, 4, 5, 8],
  },
  {
    idea: "Double materiality is two questions, not one.",
    rounds: "R2, R3",
    activeRounds: [2, 3],
  },
  {
    idea: "Intensity and absolute emissions can move in opposite directions.",
    rounds: "R3, R7",
    activeRounds: [3, 7],
  },
  {
    idea: "A decision can be right and still lose.",
    rounds: "R4, R5",
    activeRounds: [4, 5],
  },
  {
    idea: "Licence is an asset with a slow build and a fast collapse.",
    rounds: "R4, R6, R9",
    activeRounds: [4, 6, 9],
  },
  {
    idea: "Value can arrive after the horizon you are judged on.",
    rounds: "R7–R10",
    activeRounds: [7, 8, 9, 10],
  },
];

const commitments = [
  {
    icon: FileCheck2,
    title: "Evidence over impressions",
    text: "Every choice, forecast and negotiation is recorded, so debriefs and grades rest on what teams actually did.",
  },
  {
    icon: GraduationCap,
    title: "Built for real programmes",
    text: "Browser-based, sized for whole cohorts, and integrated with Canvas, Moodle and Blackboard.",
  },
  {
    icon: HeartHandshake,
    title: "Care for participants",
    text: "Some scenarios, like closing factories with jobs at risk, touch lived experience. We prepare facilitators and programme managers for those moments.",
  },
];

export default function About() {
  return (
    <>
      <title>About Us — Master Sustainability</title>
      <meta
        name="description"
        content="Our purpose, our learning philosophy, and an introduction to Simtech, the team behind the UniSim business simulations."
      />

      <PageHeader
        image={assetUrl("images/about-header.jpg")}
        imageAlt="Four participants collaborating around a tabletop sustainability simulation board and laptops"
        imagePosition="object-[80%_30%]"
        title="Sustainability is a set of decisions. We help people practise them."
        description="We build business simulations that let students and managers make the trade-offs sustainability forces on every organisation, and learn from what happens next."
      >
        <ButtonLink to="/simulations" variant="light">
          View Simulations <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
        </ButtonLink>
      </PageHeader>

      {/* ---------- Purpose ---------- */}
      <section className="container-page section-y">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionIntro title="Closing the gap between knowing and doing." />
            <div className="mt-5 flex flex-col gap-4 text-[15px] leading-relaxed text-navy-muted">
              <p>
                Sustainability now forces difficult trade-offs on every business. Most people can explain
                the vocabulary. Far fewer have had to decide, under pressure and with incomplete
                information, between protecting this quarter's cash and protecting the company's licence
                to operate.
              </p>
              <p>
                Our purpose is to give educators and organisations a safe place to practise those
                decisions, with real consequences and no real-world cost, so participants leave able to
                make and defend trade-offs between financial and non-financial results.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <figure className="group">
              <div className="overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow] duration-300 group-hover:border-forest/35 group-hover:shadow-[0_14px_30px_-14px_rgba(24,61,50,0.16)]">
                <img
                  src={assetUrl("images/about-purpose.jpg")}
                  alt="Faculty facilitator leading a seminar debrief beside green comparative charts while participants discuss strategies with open notebooks"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-navy-subtle">
                Peer debate in a seminar cohort—comparing strategies across rounds.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------- Learning philosophy ---------- */}
      <section className="bg-surface">
        <div className="container-page section-y">
          <Reveal>
            <SectionIntro
              title="Four principles shape every simulation we build."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
              {principles.map((p) => (
                <article
                  key={p.title}
                  className="group relative bg-white p-7 transition-colors duration-200 hover:bg-surface/80 md:p-10"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <h3 className="font-display text-2xl leading-snug transition-colors duration-200 group-hover:text-forest">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-navy-muted">{p.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Threshold concepts ---------- */}
      <ThresholdConceptsSection />

      {/* ---------- Simtech ---------- */}
      <section className="border-t border-line bg-surface">
        <div className="container-page section-y">
          <Reveal>
            <SectionIntro
              className="max-w-2xl"
              title="The team behind UniSim."
              description="Simtech designs and runs UniSim, a family of web-based business simulations for universities, business schools and corporate learning programmes. UniSim Lite offers faculty a short introduction; UniSim Enterprise delivers the comprehensive, facilitated experience for whole cohorts."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {commitments.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80}>
                <article className="group card-hover relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white p-6 sm:p-7">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 bg-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <Icon
                    className="size-5 text-sage transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-forest"
                    strokeWidth={1.6}
                    aria-hidden
                  />
                  <h3 className="mt-5 font-display text-xl font-medium text-charcoal transition-colors duration-200 group-hover:text-forest">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-muted">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function ThresholdConceptsSection() {
  const [active, setActive] = useState<number>(0);
  const current = concepts[active];

  return (
    <section className="border-t border-line bg-[#F3F6F3]">
      <div className="container-page section-y grid gap-12 md:grid-cols-12">
        <Reveal className="md:sticky md:top-24 md:col-span-5 md:self-start">
          <SectionIntro
            title="Ideas that change how a manager sees the subject."
            description="Our learning outcomes are written so they can be assessed. Each rests on a threshold concept: hard to grasp, and once grasped, impossible to unsee."
          />

          <div className="mt-8 rounded-lg bg-forest p-6 text-white">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-xs font-medium tracking-[0.06em] text-sage uppercase">
                Where it surfaces
              </p>
              <span className="text-xs font-medium text-white/80 tabular-nums">
                {current.rounds}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, idx) => {
                const roundNum = idx + 1;
                const lit = current.activeRounds.includes(roundNum);
                return (
                  <div
                    key={roundNum}
                    className={`rounded-lg border py-2 text-center text-xs font-medium tabular-nums transition-all duration-300 ${
                      lit
                        ? "border-sage bg-white text-forest shadow-xs"
                        : "border-white/15 bg-white/[0.04] text-white/45"
                    }`}
                  >
                    R{roundNum}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Hover or select any concept to see which simulation rounds test it.
            </p>
          </div>
        </Reveal>

        <ul className="flex flex-col gap-3.5 md:col-span-7">
          {concepts.map((c, i) => {
            const isSelected = active === i;
            return (
              <li key={c.idea}>
                <Reveal delay={i * 65}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group card-hover relative flex w-full flex-col gap-2 overflow-hidden rounded-lg border bg-white px-6 py-5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-6 ${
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
                    <span
                      className={`font-display text-xl leading-snug transition-colors duration-200 md:text-[1.35rem] ${
                        isSelected
                          ? "text-forest"
                          : "text-charcoal group-hover:text-forest"
                      }`}
                    >
                      {c.idea}
                    </span>
                    <span
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium tabular-nums transition-colors duration-200 ${
                        isSelected
                          ? "bg-forest text-white"
                          : "bg-[#F3F6F3] text-forest group-hover:bg-forest/10"
                      }`}
                    >
                      {c.rounds}
                    </span>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
