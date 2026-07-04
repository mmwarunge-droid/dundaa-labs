import { motion as Motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../constants/company.js";

export default function WhatsAppCTA() {
  return (
    <Motion.a
      href={whatsappLink("Hi Dundaa Labs, I’d like a website, platform, AI workflow, or payment-enabled system. My business is: _____. Timeline: _____. Budget range: _____.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[80] inline-flex items-center gap-2 rounded-full border border-white/[0.70] bg-dundaa-navy px-4 py-3 text-sm font-semibold text-white shadow-brandStrong backdrop-blur transition hover:-translate-y-1 hover:bg-dundaa-coral"
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.12] text-dundaa-teal">
        <MessageCircle size={17} />
      </span>
      WhatsApp us
    </Motion.a>
  );
}
