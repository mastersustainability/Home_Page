import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
  Lock,
  ShieldCheck,
  Video,
} from "lucide-react";
import { PageHeader, buttonClass } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { assetUrl, contactLinks } from "../data/site";
import { useFacilitatorAuth } from "../lib/facilitatorAuth";

export default function FacilitatorLogin() {
  const { user, checking, login } = useFacilitatorAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from &&
    (location.state as { from?: string }).from !== "/facilitator/login"
      ? (location.state as { from: string }).from
      : "/facilitator";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ identifier?: string; password?: string }>({});

  if (checking) {
    return (
      <section className="container-page flex min-h-[55vh] flex-col items-center justify-center gap-3 py-20 text-center">
        <LoaderCircle className="size-6 animate-spin text-forest" strokeWidth={1.75} aria-hidden />
        <p className="text-sm text-charcoal-muted">Checking facilitator session…</p>
      </section>
    );
  }

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nextFieldErrors: { identifier?: string; password?: string } = {};
    if (!identifier.trim()) {
      nextFieldErrors.identifier = "Enter your authorised facilitator email or username.";
    }
    if (!password) {
      nextFieldErrors.password = "Enter your password.";
    }
    setFieldErrors(nextFieldErrors);
    if (Object.keys(nextFieldErrors).length > 0) return;

    setSubmitting(true);
    const result = await login(identifier, password, remember);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate(redirectTo, { replace: true });
  }

  return (
    <>
      <title>Facilitator Sign In — Master Sustainability</title>
      <meta
        name="description"
        content="Sign in to the Master Sustainability Facilitator Resource Portal to access simulation training videos."
      />

      <PageHeader
        image={assetUrl("images/facilitator-header.jpg")}
        imageAlt="Natural oak desk against a matte forest green wall with matte charcoal headphones, an open notebook, sage mug, and a laptop displaying a clean video training player"
        imagePosition="object-[62%_58%]"
        title="Facilitator Sign In."
        description="Access the simulation training video library for authorised faculty members and programme facilitators."
      />

      <section className="bg-white">
        <div className="container-page grid gap-14 py-20 md:py-24 lg:grid-cols-12">
          {/* Left editorial sidebar — matches Contact Us structure */}
          <Reveal className="lg:col-span-5">
            <aside>
              <h2 className="text-2xl text-charcoal sm:text-[1.75rem]">Authorised access only.</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-charcoal-muted">
                This portal is reserved for verified faculty and facilitators preparing to run
                UniSim Lite or UniSim Enterprise cohorts. Public registration is disabled.
              </p>

              <ul className="mt-8 border-t border-line">
                {[
                  {
                    icon: Video,
                    title: "Simulation training videos",
                    text: "Guided walkthroughs covering cohort setup, running rounds, and leading effective debriefs.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Verified faculty credentials",
                    text: "Accounts are issued directly by Master Sustainability after institutional verification.",
                  },
                  {
                    icon: Lock,
                    title: "Protected sessions",
                    text: "Sessions expire automatically after inactivity and can be signed out anytime.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <li
                    key={title}
                    className="row-hover -mx-3 flex gap-4 rounded-lg border-b border-line px-3 py-5"
                  >
                    <Icon className="mt-0.5 size-5 shrink-0 text-forest" strokeWidth={1.6} aria-hidden />
                    <div>
                      <p className="text-sm font-medium text-charcoal">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>

          {/* Right sign-in card — matches Contact Us form card */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-forest/30 hover:shadow-[0_14px_30px_-14px_rgba(24,61,50,0.12)] sm:p-8 md:p-10">
              <h2 className="text-3xl text-charcoal">Sign in to the portal</h2>
              <p className="mt-2 text-sm text-charcoal-muted">
                Enter the institutional email or username provided to your programme team.
              </p>

              {error && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" strokeWidth={1.75} aria-hidden />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label htmlFor="fac-identifier" className="mb-2 block text-sm font-medium text-charcoal">
                    Email or username
                  </label>
                  <input
                    id="fac-identifier"
                    name="identifier"
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (fieldErrors.identifier) {
                        setFieldErrors((prev) => ({ ...prev, identifier: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.identifier)}
                    aria-describedby={fieldErrors.identifier ? "fac-identifier-error" : undefined}
                    placeholder="name@institution.edu"
                    className={`h-11 w-full rounded-lg border bg-white px-4 text-[15px] text-charcoal placeholder:text-charcoal-subtle outline-none transition-colors focus:border-forest ${
                      fieldErrors.identifier ? "border-red-600" : "border-line hover:border-forest/35"
                    }`}
                  />
                  {fieldErrors.identifier && (
                    <p id="fac-identifier-error" className="mt-1.5 text-sm text-red-700">
                      {fieldErrors.identifier}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="fac-password" className="mb-2 block text-sm font-medium text-charcoal">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="fac-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (fieldErrors.password) {
                          setFieldErrors((prev) => ({ ...prev, password: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.password)}
                      aria-describedby={fieldErrors.password ? "fac-password-error" : undefined}
                      placeholder="Enter your password"
                      className={`h-11 w-full rounded-lg border bg-white pr-11 pl-4 text-[15px] text-charcoal placeholder:text-charcoal-subtle outline-none transition-colors focus:border-forest ${
                        fieldErrors.password ? "border-red-600" : "border-line hover:border-forest/35"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 flex items-center px-3.5 text-charcoal-subtle transition-colors hover:text-forest"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" strokeWidth={1.75} aria-hidden />
                      ) : (
                        <Eye className="size-4" strokeWidth={1.75} aria-hidden />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p id="fac-password-error" className="mt-1.5 text-sm text-red-700">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-charcoal-muted">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="size-4 rounded border-line accent-[#183D32]"
                    />
                    <span>Keep me signed in on this device for 8 hours</span>
                  </label>
                </div>

                <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-charcoal-subtle">
                    Need facilitator credentials?{" "}
                    <Link
                      to={contactLinks.trial}
                      className="font-medium text-forest underline decoration-moss underline-offset-4 transition-colors hover:decoration-forest"
                    >
                      Request Access
                    </Link>
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={buttonClass("primary", "w-full sm:w-auto")}
                  >
                    {submitting ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" strokeWidth={1.75} aria-hidden />
                        Signing In
                      </>
                    ) : (
                      <>
                        Sign In <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
