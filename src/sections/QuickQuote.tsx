import { useState, type FormEvent } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const materialOptions = [
  "Select Material",
  "Sharp Sand",
  "Plastering Sand",
  "All-Purpose Sand",
  "Mud",
  "Granite Dust",
  "3/4 Granite Chippings",
  "Ballast",
  "Cement",
  "Blocks",
];

export default function QuickQuote() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    material: "",
    quantity: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, phone, material, quantity } = formData;
    if (!name || !phone || !material || material === "Select Material" || !quantity) {
      return;
    }
    const url = getWhatsAppUrl(WHATSAPP_MESSAGES.quote(name, material, quantity, phone));
    window.open(url, "_blank");
  };

  return (
    <section className="bg-deep-orange py-16 lg:py-20">
      <div ref={ref} className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-white font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight"
          data-reveal
        >
          Need a Quick Quote?
        </h2>
        <p className="text-white/80 mt-3" data-reveal>
          Tell us what you need and we'll get back to you on WhatsApp with pricing
          and delivery details.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 max-w-lg mx-auto space-y-4"
          data-reveal
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-white rounded-lg px-4 py-3 text-charcoal placeholder:text-concrete-grey focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-white rounded-lg px-4 py-3 text-charcoal placeholder:text-concrete-grey focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <select
            required
            value={formData.material}
            onChange={(e) => setFormData({ ...formData, material: e.target.value })}
            className="w-full bg-white rounded-lg px-4 py-3 text-charcoal focus:outline-none focus:ring-2 focus:ring-white/50 appearance-none"
          >
            {materialOptions.map((opt) => (
              <option key={opt} value={opt === "Select Material" ? "" : opt}>
                {opt}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="e.g., 10 tons, 100 bags"
            required
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            className="w-full bg-white rounded-lg px-4 py-3 text-charcoal placeholder:text-concrete-grey focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            type="submit"
            className="w-full bg-charcoal hover:bg-black text-white rounded-lg py-3.5 font-semibold transition-colors duration-200"
          >
            Get Quote on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
