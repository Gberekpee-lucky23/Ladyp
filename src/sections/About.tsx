import { CheckCircle, Shield, Users } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative" data-reveal>
            <div className="rounded-2xl overflow-hidden shadow-xl rotate-[-1deg]">
              <img
                src="/images/about-site.jpg"
                alt="Construction workers at building site"
                className="w-full h-[300px] sm:h-[400px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-deep-orange text-white rounded-xl p-4 shadow-lg hidden sm:block">
              <div className="text-2xl font-bold">5+</div>
              <div className="text-xs uppercase tracking-wider">Years Experience</div>
            </div>
          </div>

          {/* Text */}
          <div data-reveal>
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
              About Us
            </span>
            <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
              Building Trust, One Delivery at a Time
            </h2>
            <p className="text-concrete-grey mt-4 leading-relaxed">
              Lady P has been a trusted name in construction material supply across
              Rivers State. We understand that every building project depends on the
              quality of materials used — that's why we never compromise on standards.
            </p>
            <p className="text-concrete-grey mt-4 leading-relaxed">
              Beyond delivery, we offer professional site consultation to help you
              calculate exactly what you need. No waste, no shortage — just the right
              materials at the right time.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              {[
                { icon: CheckCircle, text: "Licensed Supplier" },
                { icon: Shield, text: "Insured Deliveries" },
                { icon: Users, text: "Consultation Available" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 bg-light-grey rounded-lg px-4 py-2.5"
                >
                  <Icon className="w-5 h-5 text-deep-orange" />
                  <span className="text-charcoal text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
