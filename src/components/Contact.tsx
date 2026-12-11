import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
} from "lucide-react";
import { services } from "@/data/services";
import { siteConfig, whatsappUrl } from "@/data/siteConfig";
import { Reveal, SectionLabel } from "@/components/primitives";
import { cn } from "@/utils/cn";

type FieldName = "name" | "phone" | "email" | "service" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const INITIAL: Values = { name: "", phone: "", email: "", service: "", message: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Please enter your full name.";
  else if (values.name.trim().length < 2) errors.name = "Name looks too short.";

  if (!values.phone.trim()) errors.phone = "Please enter a phone number.";
  else if (values.phone.replace(/[^\d]/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";

  if (!values.email.trim()) errors.email = "Please enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";

  if (!values.service) errors.service = "Please choose a service.";

  if (!values.message.trim()) errors.message = "Please tell us what you need.";
  else if (values.message.trim().length < 10) errors.message = "A little more detail, please (10 characters minimum).";

  return errors;
}

const inputBase =
  "w-full rounded-lg border bg-ink/70 px-4 py-3.5 text-[15px] text-fg placeholder:text-muted/45 " +
  "outline-none transition-colors duration-300 focus:border-signal";

export default function Contact() {
  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (name: FieldName, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
    setSubmitted(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setSubmitted(true);
  };

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-[12.5px] text-amber">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {errors[name]}
      </p>
    ) : null;

  const info = [
    { icon: Phone, label: "Phone", value: siteConfig.phone.display, href: `tel:${siteConfig.phone.display.replace(/[^\d+]/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: siteConfig.whatsapp.display, href: whatsappUrl },
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: "Address", value: siteConfig.address, href: siteConfig.mapsUrl },
  ];

  return (
    <section id="contact" className="relative bg-ink py-24 lg:py-32">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="07">Contact</SectionLabel>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
              Let&rsquo;s Connect.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <p className="max-w-[46ch] text-[16px] leading-[1.72] text-muted md:pb-2">
              Reach out about internet access, document services, or digital assistance. We will be
              glad to help.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Details column */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-2xl border border-hair bg-panel/80 p-6 sm:p-8">
              <span className="u-label text-[9.5px] text-signal">{siteConfig.name}</span>

              <ul className="mt-7">
                {info.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="border-b border-hair py-4 last:border-b-0">
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="group flex items-start gap-4"
                    >
                      <Icon
                        className="mt-0.5 h-[17px] w-[17px] shrink-0 text-signal"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="u-label block text-[9px] text-muted/70">{label}</span>
                        <span className="mt-2 block break-words text-[15px] leading-snug text-fg transition-colors group-hover:text-frost">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-hair pt-6">
                <span className="u-label flex items-center gap-2 text-[9px] text-muted/70">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Business Hours
                </span>
                <dl className="mt-4 space-y-2.5">
                  {siteConfig.hours.map((row) => (
                    <div key={row.days} className="flex flex-wrap items-baseline justify-between gap-2">
                      <dt className="text-[14.5px] text-fg">{row.days}</dt>
                      <dd className="u-num text-[11px] text-muted">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-7 flex w-full items-center justify-center gap-2.5 rounded-full border border-signal/45 bg-signal/[0.08] px-6 py-3.5 font-display text-[14.5px] font-semibold text-frost transition-all duration-300 hover:bg-signal hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <p className="u-label mt-3 text-center text-[8.5px] leading-relaxed text-muted/50">
                Placeholder number — configure in siteConfig.ts
              </p>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-hair bg-card/70 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="u-label text-[9.5px] text-frost">Enquiry Form</span>
                <span className="u-num text-[9.5px] text-muted/50">FRONTEND DEMO</span>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-signal/50 bg-signal/[0.08] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-signal" aria-hidden="true" />
                  <div>
                    <p className="font-display text-[14.5px] font-semibold text-fg">
                      Form validated successfully.
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                      This is a frontend demonstration — the message has{" "}
                      <span className="text-frost">not been sent anywhere</span>. Connect a backend
                      or messaging service to deliver enquiries.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="u-label block text-[9.5px] text-muted">
                    Full Name <span className="text-signal">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Your name"
                    className={cn(inputBase, "mt-3", errors.name ? "border-amber" : "border-hair")}
                  />
                  {fieldError("name")}
                </div>

                <div>
                  <label htmlFor="phone" className="u-label block text-[9.5px] text-muted">
                    Phone Number <span className="text-signal">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    placeholder="Your contact number"
                    className={cn(inputBase, "mt-3", errors.phone ? "border-amber" : "border-hair")}
                  />
                  {fieldError("phone")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="u-label block text-[9.5px] text-muted">
                    Email Address <span className="text-signal">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => set("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className={cn(inputBase, "mt-3", errors.email ? "border-amber" : "border-hair")}
                  />
                  {fieldError("email")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="service" className="u-label block text-[9.5px] text-muted">
                    Service Interested In <span className="text-signal">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(e) => set("service", e.target.value)}
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? "service-error" : undefined}
                    className={cn(
                      inputBase,
                      "mt-3 appearance-none",
                      values.service ? "text-fg" : "text-muted/60",
                      errors.service ? "border-amber" : "border-hair",
                    )}
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other / General enquiry">Other / General enquiry</option>
                  </select>
                  {fieldError("service")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="u-label block text-[9.5px] text-muted">
                    Message <span className="text-signal">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="Tell us what you need help with…"
                    className={cn(
                      inputBase,
                      "mt-3 resize-y",
                      errors.message ? "border-amber" : "border-hair",
                    )}
                  />
                  {fieldError("message")}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-hair pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="u-label max-w-[38ch] text-[8.5px] leading-[1.9] text-muted/55">
                  Frontend demonstration — no data is transmitted or stored.
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-signal px-7 py-3.5 font-display text-[14.5px] font-semibold text-ink transition-all duration-300 hover:bg-frost hover:shadow-[0_12px_34px_-16px_rgba(54,185,233,0.9)] active:translate-y-px"
                >
                  {submitted ? "Validated — send again" : "Submit Enquiry"}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
