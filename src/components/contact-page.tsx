import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Check, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateDemo, demoEmail, type DemoValues } from "@/lib/demo-form";
const empty: DemoValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  interest: "Inventory ERP",
  message: "",
  consent: false,
};
export function ContactPage() {
  const [values, setValues] = useState<DemoValues>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  function update<K extends keyof DemoValues>(key: K, value: DemoValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    const validation = validateDemo(values);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setStatus("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Let’s talk about your business</span>
          <h1>
            See what a connected ERP
            <br />
            could look like for you.
          </h1>
          <p>
            Tell us about your organisation. Start a conversation about your workflows, integrations
            and the support you need.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>
              A practical conversation.
              <br />A clearer next step.
            </h2>
            <p>
              Whether you’re exploring Inventory ERP, healthcare systems or a specific integration,
              ProPoint is ready to discuss your requirements.
            </p>
            <div className="flex gap-3 mt-8">
              <Mail className="size-5 text-primary shrink-0" />
              <div>
                <h4 className="m-0 text-sm">Email ProPoint</h4>
                <a href="mailto:info@propointtech.co.ke" className="text-sm">
                  info@propointtech.co.ke
                </a>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <MapPin className="size-5 text-primary shrink-0" />
              <div>
                <h4 className="m-0 text-sm">Our market</h4>
                <p className="mt-1">Kenya & East Africa</p>
              </div>
            </div>
            <div className="border-t border-border mt-8 pt-6">
              <h4 className="text-sm">What we can discuss</h4>
              <ul className="check-list">
                <li>
                  <Check /> Your processes and priorities
                </li>
                <li>
                  <Check /> Relevant modules and integrations
                </li>
                <li>
                  <Check /> Configuration, training and support
                </li>
              </ul>
            </div>
          </div>
          <div>
            {status === "success" ? (
              <div className="form-success" role="status">
                <Check className="size-8 text-success" />
                <h2 className="text-2xl mt-4">Your enquiry is ready.</h2>
                <p className="text-muted-foreground text-sm my-4">
                  This website is a front-end preview, so your details have not been sent or stored.
                  Open the prepared email below to send your request directly to ProPoint.
                </p>
                <Button asChild variant="hero">
                  <a href={demoEmail(values)}>
                    <Mail /> Open email to ProPoint
                  </a>
                </Button>
                <Button variant="ghost" className="mt-4" onClick={() => setStatus("idle")}>
                  <RotateCcw /> Edit your enquiry
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={submit}>
                <h2 className="text-2xl mt-0 mb-7">Request a demo or consultation</h2>
                <div className="form-grid">
                  {[
                    { key: "name", label: "Full name", placeholder: "Your name", type: "text" },
                    {
                      key: "email",
                      label: "Work email",
                      placeholder: "you@company.com",
                      type: "email",
                    },
                    {
                      key: "company",
                      label: "Organisation",
                      placeholder: "Company or organisation",
                      type: "text",
                    },
                    {
                      key: "phone",
                      label: "Phone number (optional)",
                      placeholder: "+254 …",
                      type: "tel",
                    },
                  ].map((f) => {
                    const key = f.key as "name" | "email" | "company" | "phone";
                    return (
                      <div className="form-field" key={key}>
                        <label htmlFor={key}>
                          {f.label}
                          {key !== "phone" ? " *" : ""}
                        </label>
                        <Input
                          id={key}
                          type={f.type}
                          autoComplete={
                            key === "name"
                              ? "name"
                              : key === "email"
                                ? "email"
                                : key === "company"
                                  ? "organization"
                                  : "tel"
                          }
                          value={values[key]}
                          placeholder={f.placeholder}
                          onChange={(e) => update(key, e.target.value)}
                          aria-invalid={Boolean(errors[key])}
                          aria-describedby={errors[key] ? `${key}-error` : undefined}
                        />
                        {errors[key] && (
                          <span id={`${key}-error`} className="form-error">
                            {errors[key]}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <div className="form-field full-width">
                    <label htmlFor="interest">I’m interested in *</label>
                    <select
                      id="interest"
                      value={values.interest}
                      onChange={(e) => update("interest", e.target.value)}
                    >
                      <option>Inventory ERP</option>
                      <option>Healthcare information systems</option>
                      <option>Systems & payment integrations</option>
                      <option>Custom software & ICT services</option>
                      <option>Implementation & support</option>
                    </select>
                  </div>
                  <div className="form-field full-width">
                    <label htmlFor="message">Tell us about your business</label>
                    <textarea
                      id="message"
                      placeholder="Your current workflows, locations, or what you’d like to improve…"
                      value={values.message}
                      onChange={(e) => update("message", e.target.value)}
                    />
                  </div>
                  <div className="full-width">
                    <label className="flex items-start gap-3 text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        className="mt-1 accent-primary"
                        checked={values.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        aria-describedby={errors.consent ? "consent-error" : undefined}
                      />
                      I agree to ProPoint contacting me about this enquiry. *
                    </label>
                    {errors.consent && (
                      <p id="consent-error" className="form-error" role="alert">
                        {errors.consent}
                      </p>
                    )}
                  </div>
                  <div className="full-width">
                    <Button type="submit" variant="hero" disabled={status === "loading"}>
                      {status === "loading" ? (
                        <>
                          <Loader2 className="animate-spin" /> Preparing enquiry…
                        </>
                      ) : (
                        <>
                          Prepare demo enquiry <ArrowRight />
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-4">
                      Preview form: your enquiry will be prepared as an email. Nothing is sent
                      automatically.
                    </p>
                    {Object.keys(errors).some((k) => Boolean(errors[k as keyof DemoValues])) && (
                      <p role="alert" className="form-error mt-3">
                        Please check the highlighted fields.
                      </p>
                    )}
                    {status === "error" && (
                      <p role="alert" className="form-error">
                        We couldn’t prepare your enquiry. Please try again or email
                        info@propointtech.co.ke.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
