import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import { company } from "../constants/company.js";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    companyName: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(key, value) {
    setSent(false);
    setError("");
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (loading) return;
    setSent(false);
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    try {
      setLoading(true);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setError(
          `Email service is not configured yet. Please contact us directly at ${company.email}.`,
        );
        return;
      }

      const templateParams = {
        from_name: form.name.trim(),
        reply_to: form.email.trim(),
        company: form.companyName.trim() || "N/A",
        message: form.message.trim(),
        to_email: company.email,
      };

      await emailjs.send(serviceId.trim(), templateId.trim(), templateParams, {
        publicKey: publicKey.trim(),
      });

      setSent(true);

      setForm({
        name: "",
        email: "",
        companyName: "",
        message: "",
      });
    } catch {
      setError(
        `We couldn’t send your message. Please try again or email ${company.email}. Your details are still here.`,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Start the conversation"
      title="Tell us what you’re building."
      subtitle="A new website, a better way to run operations, or a complex platform. Tell us what needs to work better and we’ll map out the next step together."
      className="contact-section"
    >
      <div className="mx-auto max-w-5xl">
        <div>
          <GlowCard
            className="mx-auto max-w-4xl p-6 sm:p-8 lg:p-10"
            hover={false}
          >
            <div className="flex flex-col gap-4 border-b border-dundaa-border pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-dundaa-muted">
                  Project enquiry
                </div>

                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-dundaa-navy">
                  Send a message
                </h3>
              </div>

              <div className="w-fit rounded-full bg-dundaa-teal/10 px-4 py-2 text-xs font-semibold text-dundaa-navy">
                Scope · approach · next steps
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="mt-7 grid gap-5 sm:grid-cols-2"
            >
              <Field
                id="contact-name"
                name="name"
                label="Name*"
                value={form.name}
                onChange={(value) => update("name", value)}
                placeholder="Your name"
                required
                autoComplete="name"
              />

              <Field
                id="contact-email"
                name="email"
                label="Email*"
                value={form.email}
                onChange={(value) => update("email", value)}
                placeholder="you@company.com"
                type="email"
                required
                autoComplete="email"
              />

              <div className="sm:col-span-2">
                <Field
                  id="contact-company"
                  name="company"
                  label="Company"
                  value={form.companyName}
                  onChange={(value) => update("companyName", value)}
                  placeholder="Business name"
                  autoComplete="organization"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="project-message"
                  className="text-sm font-semibold text-dundaa-navy"
                >
                  Message*
                </label>

                <textarea
                  id="project-message"
                  name="message"
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  placeholder="What do you want to build? What problem should the system solve? What timeline are you working with?"
                  rows={7}
                  required
                  className="mt-2 w-full resize-y rounded-2xl border border-dundaa-border bg-white px-4 py-3 leading-7 text-dundaa-navy outline-none transition placeholder:text-dundaa-muted/70 focus:border-dundaa-teal/45 focus:shadow-teal"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send message"}

                  {!loading && <Send size={18} aria-hidden="true" />}
                </button>
              </div>

              {sent && (
                <div
                  role="status"
                  className="sm:col-span-2 rounded-2xl bg-dundaa-teal/10 px-4 py-3 text-center text-sm font-semibold text-[#087776]"
                >
                  Message sent. We’ll get back to you shortly.
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="sm:col-span-2 rounded-2xl bg-dundaa-coral/10 px-4 py-3 text-center text-sm font-semibold text-[#b52f27]"
                >
                  {error}
                </div>
              )}

              <div className="sm:col-span-2 text-center text-xs leading-6 text-dundaa-muted">
                Fields marked * are required. Direct email:{" "}
                <a
                  href={company.emailHref}
                  className="font-semibold text-dundaa-navy transition hover:text-[#b52f27]"
                >
                  {company.email}
                </a>
                .
              </div>
            </form>
          </GlowCard>
        </div>
      </div>
    </Section>
  );
}

function Field({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-dundaa-navy">
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-2xl border border-dundaa-border bg-white px-4 py-3 text-dundaa-navy outline-none transition placeholder:text-dundaa-muted/[0.70] focus:border-dundaa-teal/45 focus:shadow-teal"
      />
    </div>
  );
}
