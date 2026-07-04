import { useState } from "react";
import { motion as Motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ArrowRight, Building2, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import { company, whatsappLink } from "../constants/company.js";

const reachOutFor = ["New website", "Digital platform", "AI workflow", "Payments / monetization", "Growth systems"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", companyName: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(key, value) {
    setSent(false);
    setError("");
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setSent(false);
    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    try {
      setLoading(true);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setError(`Email service is not configured yet. Please email ${company.email} or WhatsApp us.`);
        return;
      }

      const templateParams = {
        from_name: form.name.trim(),
        reply_to: form.email.trim(),
        company: form.companyName?.trim() || "N/A",
        message: form.message.trim(),
        to_email: "hello@dundaa.com",
      };

      await emailjs.send(
        serviceId.trim(),
        templateId.trim(),
        templateParams,
        {
          publicKey: publicKey.trim(),
        }
      );

      setSent(true);
      setForm({ name: "", email: "", companyName: "", message: "" });
    } catch (err) {
      console.error("EmailJS send failed:", {
        status: err?.status,
        text: err?.text,
        message: err?.message,
        error: err,
      });

      setError(
        err?.text ||
          err?.message ||
          `Failed to send. Please try again or contact us directly at ${company.email}.`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Start the conversation"
      title="Let’s build something that moves your business forward."
      subtitle="Tell us what you want to launch, automate, monetize, or improve. We’ll help you shape the scope, roadmap, and next practical step."
      className="pb-24"
    >
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <GlowCard dark className="h-full p-7 sm:p-8" hover={false}>
            <div className="relative z-10">
              <h3 className="text-3xl font-semibold tracking-[-0.04em] text-white">Your next build can start with a clear plan.</h3>
              <p className="mt-4 leading-8 text-white/[0.72]">
                Reach out for a strategy call, project estimate, or technical direction. We respond with practical next steps, not vague agency theatre.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {reachOutFor.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-2 text-sm font-medium text-white/[0.76]">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                <ContactLine icon={Mail} label="Email" value={company.email} href={company.emailHref} />
                <ContactLine icon={Phone} label="Phone" value={company.phone} href={company.phoneHref} />
                <ContactLine icon={MapPin} label="Office" value={company.address} />
                <ContactLine icon={Building2} label="Postal Address" value={company.postalAddress} />
              </div>

              <a
                href={whatsappLink("Hi Dundaa Labs, I’d like to discuss a project. My business is: _____. Timeline: _____. Budget range: _____.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-dundaa-navy shadow-brand transition hover:-translate-y-0.5 hover:text-dundaa-coral"
              >
                Message us on WhatsApp <ArrowRight size={17} />
              </a>
            </div>
          </GlowCard>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.06 }}
        >
          <GlowCard className="p-6 sm:p-8" hover={false}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-dundaa-muted">Project enquiry</div>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-dundaa-navy">Send a message</h3>
              </div>
              <div className="rounded-full bg-dundaa-teal/10 px-3 py-1 text-xs font-semibold text-dundaa-navy">
                Response-led scoping
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
              <Field label="Name*" value={form.name} onChange={(value) => update("name", value)} placeholder="Your name" />
              <Field label="Email*" value={form.email} onChange={(value) => update("email", value)} placeholder="you@company.com" type="email" />
              <Field label="Company" value={form.companyName} onChange={(value) => update("companyName", value)} placeholder="Business name" />
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-dundaa-navy">Message*</label>
                <textarea
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  placeholder="What do you want to build? What problem should the system solve? What timeline are you working with?"
                  rows={6}
                  className="mt-2 w-full rounded-2xl border border-dundaa-border bg-white px-4 py-3 leading-7 text-dundaa-navy outline-none transition placeholder:text-dundaa-muted/[0.70] focus:border-dundaa-teal/45 focus:shadow-teal"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-3">
                <button type="submit" disabled={loading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? "Sending..." : "Send message"} <Send size={18} />
                </button>

                {sent && <div className="text-sm font-semibold text-dundaa-teal">Message sent. We’ll get back to you shortly.</div>}
                {error && <div className="text-sm font-semibold text-dundaa-coral">{error}</div>}

                <div className="text-xs leading-6 text-dundaa-muted">
                  Fields marked * are required. Direct email: <a href={company.emailHref} className="font-semibold text-dundaa-navy hover:text-dundaa-coral">{company.email}</a>.
                </div>
              </div>
            </form>
          </GlowCard>
        </Motion.div>
      </div>
    </Section>
  );
}

function ContactLine({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3 rounded-3xl border border-white/10 bg-white/[0.08] p-4 text-left transition hover:bg-white/[0.12]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/[0.12] text-dundaa-teal">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/[0.52]">{label}</div>
        <div className="mt-1 text-sm leading-6 text-white">{value}</div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="text-sm font-semibold text-dundaa-navy">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-dundaa-border bg-white px-4 py-3 text-dundaa-navy outline-none transition placeholder:text-dundaa-muted/[0.70] focus:border-dundaa-teal/45 focus:shadow-teal"
      />
    </div>
  );
}
