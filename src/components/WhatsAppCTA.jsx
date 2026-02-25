import { motion } from "framer-motion";

export default function WhatsAppCTA() {
  // Replace with your real number in international format (no + sign, no spaces)
  const phone = "2547XXXXXXXX";
  const text = encodeURIComponent(
    "Hi Dundaa Labs, I’d like a website/app. My business is: _____. Timeline: _____. Budget range: _____."
  );
  const link = `https://wa.me/${phone}?text=${text}`;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[80] inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white backdrop-blur hover:bg-white/10 shadow-glow hover:shadow-glowStrong transition"
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-dundaa-gold shadow-glow" />
      WhatsApp us
    </motion.a>
  );
}