import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { assetUrl } from "../data/site";

/* ---------- Buttons ---------- */

type Variant = "primary" | "secondary" | "light" | "inverse";

const base =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-transparent px-5 font-sans text-sm leading-none font-medium tracking-[-0.01em] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-white hover:bg-forest-hover",
  secondary: "border-moss bg-white text-charcoal hover:border-forest hover:text-forest",
  light: "bg-offwhite text-forest hover:bg-white",
  inverse: "border-white/25 text-white hover:bg-white/10",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

/* ---------- Typography ---------- */

export function SectionIntro({
  title,
  description,
  className = "",
}: {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-xl ${className}`}>
      <h2 className="text-[1.85rem] leading-[1.14] text-charcoal md:text-[2.35rem]">{title}</h2>
      {description && <p className="mt-3.5 text-[15.5px] leading-relaxed text-charcoal-muted">{description}</p>}
    </div>
  );
}

/**
 * Full-width minimalist editorial split header with integrated imagery,
 * used consistently across internal pages (About Us, Simulations, Contact Us).
 */
export function PageHeader({
  title,
  description,
  meta,
  image,
  imageAlt = "",
  imagePosition = "object-center",
  children,
}: {
  title: ReactNode;
  description: ReactNode;
  meta?: { label: string; value: string }[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-forest text-white">
      <div className="container-page relative z-10">
        <div className="animate-hero-in flex flex-col justify-center py-16 sm:py-20 lg:min-h-[410px] lg:w-[56%] lg:py-24 lg:pr-10">
          <div>
            <h1 className="text-[1.95rem] leading-[1.08] !text-white sm:text-[2.45rem] lg:text-[2.75rem]">
              {title}
            </h1>

            <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-white/75">
              {description}
            </p>

            {children && <div className="mt-6 flex flex-wrap gap-2.5">{children}</div>}
          </div>

          {meta && meta.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/15 pt-5 sm:grid-cols-3">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10.5px] font-medium tracking-[0.08em] text-white/55 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-medium text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {image && (
        <div className="relative h-56 sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[46%]">
          <img
            src={image}
            alt={imageAlt}
            className={`h-full w-full object-cover ${imagePosition}`}
            loading="eager"
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,#183D32_0%,rgba(24,61,50,0.55)_12%,rgba(24,61,50,0)_28%)] lg:block"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-forest/60 via-transparent to-forest/30 lg:hidden"
          />
        </div>
      )}
    </header>
  );
}

/* ---------- Brand ---------- */

export function Logo({
  inverse = false,
  className = "h-9 sm:h-10",
}: {
  inverse?: boolean;
  className?: string;
}) {
  return (
    <img
      src={assetUrl(inverse ? "images/logo-inverse.png" : "images/logo.png")}
      alt="Master Sustainability"
      className={`w-auto select-none ${className}`}
      decoding="async"
    />
  );
}
