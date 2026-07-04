import { motion as Motion } from "framer-motion";
import { BadgeCheck, Megaphone, Palette, PlugZap, Presentation, Search, ShieldCheck } from "lucide-react";
import Section from "./ui/Section.jsx";
import GlowCard from "./ui/GlowCard.jsx";

const addons = [
  { icon: Search, title: "SEO content strategy", text: "Keyword planning, page briefs, on-page SEO and content pathways for discoverability." },
  { icon: Megaphone, title: "Social media systems", text: "Campaign landing pages, link hubs, content routing and campaign-ready assets." },
  { icon: Palette, title: "Brand identity refresh", text: "Visual identity, art direction and digital brand rules for a stronger online presence." },
  { icon: PlugZap, title: "Custom API development", text: "Integrations for CRM, payments, SMS, email, inventory, analytics and operational tools." },
  { icon: Presentation, title: "Training workshops", text: "Hands-on enablement for teams that need to manage, operate and improve the system." },
  { icon: ShieldCheck, title: "Growth retainer", text: "Quarterly planning, technical maintenance, conversion improvements and roadmap support." },
];

export default function AddOns() {
  return (
    <Section
      id="addons"
      eyebrow="Add-ons"
      title="Targeted enhancements when the core build needs more lift."
      subtitle="Add-ons give your project extra depth without forcing unnecessary scope into the first release."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {addons.map((item, index) => {
          const Icon = item.icon;
          return (
            <Motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <GlowCard className="group h-full p-6">
                <div className="flex items-start gap-4">
                  <div className="icon-chip shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.03em] text-dundaa-navy">{item.title}</h3>
                    <p className="mt-2 leading-7 text-dundaa-muted">{item.text}</p>
                  </div>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-dundaa-coral/10 px-3 py-1 text-xs font-semibold text-dundaa-navy">
                  <BadgeCheck size={14} className="text-dundaa-coral" />
                  Available with any package
                </div>
              </GlowCard>
            </Motion.div>
          );
        })}
      </div>
    </Section>
  );
}
