import { useState } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";
import { Mail, Phone, Instagram, Linkedin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(k, v) {
    setSent(false);
    setError("");
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSent(false);
    setError("");

    if (!form.name || !form.email || !form.message) {
      setError("Please fill Name, Email and Message.");
      return;
    }

    try {
      setLoading(true);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        setError("Email service is not configured. Check your .env variables.");
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          company: form.company || "N/A",
          message: form.message,
        },
        { publicKey }
      );

      setSent(true);
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      setError("Failed to send. Please try again or WhatsApp us.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let’s build your next digital platform"
      subtitle="Tell us what you’re trying to achieve — we’ll recommend the best package and timeline."
    >
      <div className="grid lg:grid-cols-5 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-2"
        >
          <GlowCard className="h-full">
            <h3 className="text-lg font-semibold">Contact details</h3>
            <p className="mt-2 text-white/70">
              Quick response, clear scope, and a build plan that fits your budget.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-white/80">
                <Mail size={16} className="text-dundaa-gold" /> hello@dundaalabs.com
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Phone size={16} className="text-dundaa-gold" /> +254 713 722 822
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
                href="#"
                aria-label="Instagram"
              >
                <Instagram size={16} className="text-dundaa-gold" /> Instagram
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
                href="#"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} className="text-dundaa-gold" /> LinkedIn
              </a>
            </div>

            <div className="mt-8 rounded-2xl border border-dundaa-gold/25 bg-dundaa-gold/10 p-4">
              <div className="text-sm font-semibold text-white">Messaging framework</div>
              <div className="mt-2 text-sm text-white/75">
                “We help businesses unlock the power of websites, mobile apps, AI-driven data, and
                social platforms — so your audience doesn’t just visit, they engage & return.”
              </div>
            </div>
          </GlowCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="lg:col-span-3"
        >
          <GlowCard>
            <h3 className="text-lg font-semibold">Send a message</h3>

            <form onSubmit={onSubmit} className="mt-5 grid sm:grid-cols-2 gap-4">
              <Field
                label="Name*"
                value={form.name}
                onChange={(v) => update("name", v)}
                placeholder="Your name"
              />
              <Field
                label="Email*"
                value={form.email}
                onChange={(v) => update("email", v)}
                placeholder="you@company.com"
                type="email"
              />
              <Field
                label="Company"
                value={form.company}
                onChange={(v) => update("company", v)}
                placeholder="Business name"
              />

              <div className="sm:col-span-2">
                <label className="text-sm text-white/70">Message*</label>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="What do you want to build? What’s your deadline?"
                  rows={5}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-dundaa-gold/50 focus:shadow-glow"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-dundaa-gold px-5 py-3 font-medium text-dundaa-black hover:shadow-glowStrong transition disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send"} <Send size={18} />
                </button>

                {sent && (
                  <div className="text-sm text-dundaa-gold">
                    Message sent successfully. We’ll get back to you shortly.
                  </div>
                )}
                {error && <div className="text-sm text-red-300">{error}</div>}

                <div className="text-xs text-white/60">Fields marked * are required.</div>
              </div>
            </form>
          </GlowCard>
        </motion.div>
      </div>
    </Section>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="text-sm text-white/70">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-dundaa-gold/50 focus:shadow-glow"
      />
    </div>
  );
}