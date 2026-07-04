export const company = {
  name: "Dundaa Labs Limited",
  brand: "Dundaa Labs",
  phone: "+254 788 899 645",
  phoneHref: "tel:+254788899645",
  whatsappNumber: "254788899645",
  email: "hello@dundaa.com",
  emailHref: "mailto:hello@dundaa.com",
  address: "6th Floor, Room 50, Ocean Park, Langata, Nairobi",
  postalAddress: "19428-00202",
  website: "dundaalabs.com",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function whatsappLink(message = "Hi Dundaa Labs, I’d like to discuss a digital project for my business.") {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
