const PHONE_NUMBER = "2348146622842";

export function getWhatsAppUrl(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${PHONE_NUMBER}?text=${encoded}`;
}

export const WHATSAPP_MESSAGES = {
  hero: "Hello Lady P, I'd like to order construction materials. Please provide price and delivery details.",
  floating: "Hello Lady P, I'd like to inquire about your construction materials.",
  faq: "Hello Lady P, I have a question about your services.",
  material: (name: string) =>
    `Hello Lady P, I'd like to order ${name}. Please provide price and delivery details.`,
  quote: (name: string, material: string, quantity: string, phone: string) =>
    `Hello Lady P, my name is ${name}. I'm interested in ordering ${material} — Quantity: ${quantity}. Please send me a price quote and delivery details. My phone: ${phone}.`,
};
