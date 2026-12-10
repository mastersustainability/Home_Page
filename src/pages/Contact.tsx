import { useActionState, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "react-router";
import { ArrowRight, CircleCheck, Clock, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader, buttonClass } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { assetUrl, contactInfo } from "../data/site";

/* ---------- Enquiry types ---------- */

const enquiryTypes = {
  trial: {
    label: "Trial request",
    product: "UniSim Lite",
    blurb: "Request access to UniSim Lite for a course. Access is free or nominal, subject to approval and verification of faculty or institutional credentials.",
  },
  institutional: {
    label: "Institutional request",
    product: "UniSim Enterprise",
    blurb: "Bring the comprehensive simulation to your organisation, business school or university. We'll discuss your cohort, format and organisational requirements.",
  },
  general: {
    label: "General enquiry",
    product: "Anything else",
    blurb: "Questions about our simulations, partnerships or anything else.",
  },
} as const;

type EnquiryType = keyof typeof enquiryTypes;
const isEnquiryType = (v: string | null): v is EnquiryType => !!v && v in enquiryTypes;

const formats = ["Two-day workshop", "Two-block programme", "Residential week", "Not sure yet"];

/* ---------- Form action ---------- */

type FormState = {
  status: "idle" | "error" | "success";
  errors?: Record<string, string>;
  values?: Record<string, string>;
  name?: string;
  type?: EnquiryType;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(
    [...formData.entries()].map(([k, v]) => [k, String(v).trim()]),
  ) as Record<string, string>;
  const type = isEnquiryType(values.type) ? values.type : "general";

  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email ?? "")) errors.email = "Please enter a valid email address.";

  if (type === "trial") {
    if (!values.institution) errors.institution = "Please enter your institution.";
    if (!values.role) errors.role = "Please enter your role or designation.";
    if (!values.course) errors.course = "Tell us which course or programme this is for.";
  }
  if (type === "institutional") {
    if (!values.organisation) errors.organisation = "Please enter your organisation.";
  }
  if (type === "general" && (values.message ?? "").length < 10) {
    errors.message = "A sentence or two helps us reply properly.";
  }

  if (Object.keys(errors).length) return { status: "error", errors, values, type };

  // TODO: connect to a real endpoint (your API, a form service, or a serverless function).
  await new Promise((r) => setTimeout(r, 900));
  return { status: "success", name: values.name.split(" ")[0], type };
}

/* ---------- Page ---------- */

export default function Contact() {
  const [params] = useSearchParams();
  const initial = params.get("type");
  const [type, setType] = useState<EnquiryType>(isEnquiryType(initial) ? initial : "trial");
  const [state, formAction] = useActionState(submitEnquiry, { status: "idle" });

  return (
    <>
      <title>Contact Us — Master Sustainability</title>
      <meta
        name="description"
        content="Request UniSim Lite access for your course, make an institutional request for UniSim Enterprise, or send us a general enquiry."
      />

      <PageHeader
        image={assetUrl("images/contact-header.jpg")}
        imageAlt="Warm oak desk against a matte forest green wall with a laptop displaying an envelope, calendar, and message interface beside a cream envelope, notebook, forest-green pen, and sage cup"
        imagePosition="object-[62%_55%]"
        title="Request access, or start a conversation."
        description="Faculty can request a UniSim Lite trial. Organisations and institutions can ask about UniSim Enterprise. For anything else, send a general enquiry and a real person will reply."
      />

      <section className="container-page grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        {/* ---------- Details ---------- */}
        <Reveal className="lg:col-span-4">
          <aside>
            <h2 className="mb-6 text-2xl">Contact details</h2>
            <ul>
              <InfoRow icon={Mail} title="Email">
                <a href={`mailto:${contactInfo.email}`} className="underline decoration-line underline-offset-4 transition-colors hover:decoration-navy">
                  {contactInfo.email}
                </a>
              </InfoRow>
              <InfoRow icon={Phone} title="Phone">{contactInfo.phone}</InfoRow>
              <InfoRow icon={MapPin} title="Location">{contactInfo.location}</InfoRow>
              <InfoRow icon={Clock} title="Response time">Within one working day</InfoRow>
            </ul>
          </aside>
        </Reveal>

        {/* ---------- Form ---------- */}
        <Reveal delay={100} className="lg:col-span-8">
          <div className="rounded-lg border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-forest/30 hover:shadow-[0_14px_30px_-14px_rgba(24,61,50,0.12)] sm:p-8 md:p-10">
          {state.status === "success" ? (
            <Success name={state.name} type={state.type ?? type} />
          ) : (
            <form action={formAction} noValidate className="grid gap-6 sm:grid-cols-2">
              <h2 className="text-3xl sm:col-span-2">Send an enquiry</h2>

              <fieldset className="sm:col-span-2">
                <legend className="mb-3 text-sm font-medium">What can we help with?</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {(Object.keys(enquiryTypes) as EnquiryType[]).map((k) => (
                    <label
                      key={k}
                      className={`flex cursor-pointer flex-col rounded-lg border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-navy ${
                        type === k ? "border-navy bg-surface shadow-xs" : "border-line hover:border-navy/35 hover:bg-surface/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="type"
                        value={k}
                        checked={type === k}
                        onChange={() => setType(k)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">{enquiryTypes[k].label}</span>
                      <span className="text-xs text-navy-subtle">{enquiryTypes[k].product}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-sm text-navy-muted">{enquiryTypes[type].blurb}</p>
              </fieldset>

              <TextField label="Full name" name="name" autoComplete="name" state={state} />
              <TextField
                label={type === "trial" ? "Institutional email" : type === "institutional" ? "Work email" : "Email"}
                name="email"
                type="email"
                autoComplete="email"
                state={state}
                hint={type === "trial" ? "Use your institution's email so we can verify your credentials." : undefined}
              />

              {type === "trial" && (
                <>
                  <TextField label="Institution" name="institution" autoComplete="organization" state={state} />
                  <TextField label="Role or designation" name="role" autoComplete="organization-title" state={state} />
                  <TextField label="Course or programme" name="course" state={state} />
                  <TextField label="Expected participants" name="participants" type="number" state={state} optional />
                  <TextField
                    label="Faculty profile link"
                    name="profile"
                    type="url"
                    state={state}
                    optional
                    className="sm:col-span-2"
                    hint="A staff page or similar helps us approve access faster."
                  />
                </>
              )}

              {type === "institutional" && (
                <>
                  <TextField label="Organisation" name="organisation" autoComplete="organization" state={state} />
                  <TextField label="Role" name="role" autoComplete="organization-title" state={state} optional />
                  <TextField label="Expected participants" name="participants" type="number" state={state} optional />
                  <div>
                    <label htmlFor="format" className="mb-2 block text-sm font-medium">
                      Preferred format <span className="font-normal text-navy-subtle">(optional)</span>
                    </label>
                    <select id="format" name="format" defaultValue={state.values?.format ?? formats[3]} className={inputClass(false)}>
                      {formats.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {type === "general" && (
                <TextField label="Organisation" name="organisation" autoComplete="organization" state={state} optional className="sm:col-span-2" />
              )}

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message {type !== "general" && <span className="font-normal text-navy-subtle">(optional)</span>}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  defaultValue={state.values?.message}
                  aria-invalid={!!state.errors?.message}
                  aria-describedby={state.errors?.message ? "message-error" : undefined}
                  placeholder={
                    type === "trial"
                      ? "How would you like to use UniSim Lite in your course?"
                      : type === "institutional"
                        ? "Tell us about your programme, timing and goals."
                        : "How can we help?"
                  }
                  className={`${inputClass(!!state.errors?.message)} h-auto py-3`}
                />
                <FieldError id="message-error" message={state.errors?.message} />
              </div>

              <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-navy-subtle">We only use your details to respond to this enquiry.</p>
                <SubmitButton label={type === "trial" ? "Request Access" : type === "institutional" ? "Send request" : "Send enquiry"} />
              </div>
            </form>
          )}
          </div>
        </Reveal>
      </section>
    </>
  );
}

/* ---------- Pieces ---------- */

function Success({ name, type }: { name?: string; type: EnquiryType }) {
  const next =
    type === "trial"
      ? "We'll verify your faculty or institutional credentials and confirm your UniSim Lite access by email."
      : type === "institutional"
        ? "Someone from our team will contact you within one working day to discuss UniSim Enterprise."
        : "Someone from our team will reply within one working day.";
  return (
    <div className="flex min-h-96 flex-col items-start justify-center gap-4" role="status">
      <CircleCheck className="size-8 text-navy" strokeWidth={1.5} aria-hidden />
      <h2 className="text-3xl">Thanks{name ? `, ${name}` : ""}. We've received your {enquiryTypes[type].label.toLowerCase()}.</h2>
      <p className="max-w-md text-navy-muted">{next}</p>
    </div>
  );
}

function inputClass(invalid: boolean) {
  return `h-11 w-full rounded-lg border bg-white px-4 text-[15px] text-navy placeholder:text-navy-subtle outline-none transition-colors focus:border-navy ${
    invalid ? "border-red-600" : "border-line hover:border-navy/30"
  }`;
}

function TextField({
  label,
  name,
  type = "text",
  autoComplete,
  state,
  optional = false,
  hint,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  state: FormState;
  optional?: boolean;
  hint?: string;
  className?: string;
}) {
  const error = state.errors?.[name];
  const describedBy = [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label} {optional && <span className="font-normal text-navy-subtle">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={type === "number" ? 1 : undefined}
        autoComplete={autoComplete}
        defaultValue={state.values?.[name]}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={inputClass(!!error)}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-2 text-xs text-navy-subtle">{hint}</p>
      )}
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="mt-2 text-sm text-red-700">{message}</p>;
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("primary", "w-full sm:w-auto")}>
      {pending ? (
        <>
          <LoaderCircle className="size-4 animate-spin" strokeWidth={1.75} aria-hidden /> Sending
        </>
      ) : (
        <>
          {label} <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
        </>
      )}
    </button>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: typeof Mail; title: string; children: ReactNode }) {
  return (
    <li className="row-hover -mx-3 flex gap-4 rounded-lg border-b border-line px-3 py-5 first:pt-2">
      <Icon className="mt-0.5 size-5 shrink-0 text-navy" strokeWidth={1.5} aria-hidden />
      <div>
        <p className="text-sm text-navy-subtle">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
