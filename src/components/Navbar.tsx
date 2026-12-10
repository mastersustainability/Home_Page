import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { contactLinks, navLinks } from "../data/site";
import { ButtonLink, Logo } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-40 border-b border-line bg-white">
      <nav
        className="container-page flex h-16 items-center justify-between gap-8"
        aria-label="Main"
      >
        <Link to="/" aria-label="Master Sustainability — home" className="shrink-0">
          <Logo />
        </Link>

        {/* Minimalist typographic navigation */}
        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "font-medium text-navy after:absolute after:inset-x-0 after:-bottom-[21px] after:h-[1.5px] after:bg-navy"
                      : "text-navy-muted hover:text-navy"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Single essential primary action */}
        <div className="hidden lg:block">
          <ButtonLink to={contactLinks.trial} className="h-9 px-4 text-[13.5px]">
            Request Access
          </ButtonLink>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="-mr-2 inline-flex size-9 items-center justify-center rounded-lg text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" strokeWidth={1.6} /> : <Menu className="size-5" strokeWidth={1.6} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-50 bg-white lg:hidden">
          <div className="container-page flex h-full flex-col justify-between py-6">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.to} className="border-b border-line">
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className={({ isActive }) =>
                      `block py-4 text-base ${
                        isActive ? "font-medium text-navy" : "text-navy-muted"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="pb-4">
              <ButtonLink to={contactLinks.trial} className="w-full">
                Request Access
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
