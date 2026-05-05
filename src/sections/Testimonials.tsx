import { Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    quote:
      "Lady P delivered 20 tons of sharp sand to my site in Port Harcourt within 24 hours. The measurement was accurate and the quality exceeded my expectations.",
    name: "James O.",
    role: "Contractor",
  },
  {
    quote:
      "I've been buying materials from Lady P for over a year now. Their consultation service saved me money by helping me order exactly what I needed.",
    name: "Grace M.",
    role: "Builder",
  },
  {
    quote:
      "Reliable, fast, and professional. The WhatsApp ordering makes everything so convenient. Highly recommend for any construction project.",
    name: "Emmanuel K.",
    role: "Civil Engineer",
  },
];

export default function Testimonials() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-white py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" data-reveal>
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
            Testimonials
          </span>
          <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            What Our Customers Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {testimonials.map(({ quote, name, role }) => (
            <div
              key={name}
              className="bg-light-grey rounded-xl p-8 relative"
              data-reveal
            >
              <Quote className="w-8 h-8 text-deep-orange mb-4" />
              <p className="text-charcoal italic leading-relaxed">"{quote}"</p>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-white font-semibold text-sm">
                  {name.split(" ")[0][0]}
                  {name.split(" ")[1]?.[0]}
                </div>
                <div>
                  <div className="text-charcoal font-semibold text-sm">{name}</div>
                  <div className="text-concrete-grey text-xs">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
