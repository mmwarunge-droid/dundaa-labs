import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../constants/company.js";
export default function WhatsAppCTA() {
  return (
    <a
      href={whatsappLink(
        "Hi Dundaa Labs, I’d like to discuss a business system. Our business is: _____. The problem we need to solve is: _____.",
      )}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-cta"
      aria-label="Discuss your project on WhatsApp (opens in a new tab)"
    >
      <MessageCircle size={21} />
      <span>WhatsApp us</span>
    </a>
  );
}
