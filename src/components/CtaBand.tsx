import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ui";
import { Reveal } from "./Reveal";
import { contactLinks } from "../data/site";

export default function CtaBand({
  title = "Plan a session for your cohort.",
  text = "Tell us who is in the room and how long you have them for. We will reply with a suggested format and a walkthrough.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-page">
        <Reveal>
          <div className="dark-card-hover grid gap-8 rounded-lg border border-white/10 bg-forest px-7 py-10 text-white md:grid-cols-12 md:items-center md:px-12 md:py-14">
            <div className="md:col-span-7">
              <h2 className="text-[1.75rem] leading-[1.14] !text-offwhite md:text-[2.25rem]">
                {title}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/75">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <ButtonLink to={contactLinks.trial} variant="light">
                Request Access <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
              </ButtonLink>
              <ButtonLink to={contactLinks.institutional} variant="inverse">
                Contact us
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
