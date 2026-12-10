import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "../components/ui";

export default function NotFound() {
  return (
    <section className="container-page flex flex-col items-start py-28 md:py-40">
      <title>Page not found — Master Sustainability</title>
      <h1 className="max-w-xl text-4xl leading-[1.1] font-medium tracking-tight md:text-5xl">
        We couldn't find that page.
      </h1>
      <p className="mt-4 max-w-md text-lg text-navy-muted">It may have moved, or the link may be out of date.</p>
      <ButtonLink to="/" variant="secondary" className="mt-8">
        <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden /> Back to home
      </ButtonLink>
    </section>
  );
}
