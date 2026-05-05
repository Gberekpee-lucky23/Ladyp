import { Truck, Package, HardHat } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: Truck,
    title: "Material Supply & Delivery",
    desc: "We source and deliver sand, granite, cement, and blocks directly to your site — anywhere in Rivers State.",
  },
  {
    icon: Package,
    title: "Bulk Orders",
    desc: "Large construction projects? We handle bulk orders with volume pricing and scheduled deliveries.",
  },
  {
    icon: HardHat,
    title: "Site Consultation",
    desc: "Not sure how much you need? Our experts visit your site and calculate exact material requirements.",
  },
];

export default function Services() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-charcoal py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" data-reveal>
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
            What We Do
          </span>
          <h2 className="text-white font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            End-to-End Material Solutions
          </h2>
          <p className="text-concrete-grey mt-4 max-w-[600px] mx-auto">
            From supply to delivery to on-site consultation — we've got your project
            covered.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/8 transition-colors duration-300"
              data-reveal
            >
              <div className="w-12 h-12 bg-deep-orange rounded-xl flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-xl">{title}</h3>
              <p className="text-concrete-grey text-sm mt-3 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
