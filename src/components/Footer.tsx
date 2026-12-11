import { Link } from "react-router";
import { contactInfo, contactLinks, navLinks } from "../data/site";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-forest text-offwhite">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Link to="/" aria-label="Master Sustainability — home">
            <Logo inverse className="h-14 sm:h-16" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            UniSim business simulations by Simtech—helping students, faculty, and corporate leaders
            practise the trade-offs between financial results and ESG outcomes.
          </p>
        </div>

        <nav className="md:col-span-2" aria-label="Footer navigation">
          <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/75 uppercase">
            Platform
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/80 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="md:col-span-2" aria-label="Simulations">
          <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/75 uppercase">
            Editions
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/simulations#lite" className="text-white/80 transition-colors hover:text-white">
                UniSim Lite
              </Link>
            </li>
            <li>
              <Link to="/simulations#enterprise" className="text-white/80 transition-colors hover:text-white">
                UniSim Enterprise
              </Link>
            </li>
            <li>
              <Link to={contactLinks.trial} className="text-white/80 transition-colors hover:text-white">
                Request Access
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/75 uppercase">
            Contact
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/80">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-white">
                {contactInfo.email}
              </a>
            </li>
            <li>{contactInfo.phone}</li>
            <li className="text-white/65">{contactInfo.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Master Sustainability · UniSim by Simtech</p>
          <p>Sustainability & ESG simulation learning</p>
        </div>
      </div>
    </footer>
  );
}
