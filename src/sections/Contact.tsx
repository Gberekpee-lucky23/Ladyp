import { MessageCircle, Phone, MapPin } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function Contact() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div data-reveal>
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
              Get in Touch
            </span>
            <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
              Ready to Start Your Project?
            </h2>
            <p className="text-concrete-grey mt-4 leading-relaxed">
              Reach out to us on WhatsApp for instant responses, or call us directly.
              We're here to help.
            </p>

            <div className="flex flex-col gap-4 mt-8">
              {/* WhatsApp Card */}
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366]/10 rounded-xl p-5 hover:bg-[#25D366]/20 transition-colors duration-200"
              >
                <div className="w-12 h-12 bg-whatsapp-green rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-concrete-grey text-xs uppercase tracking-wider">
                    WhatsApp
                  </div>
                  <div className="text-charcoal font-semibold">
                    +234 814 662 2842
                  </div>
                </div>
                <span className="text-whatsapp-green text-sm font-semibold">
                  Chat Now
                </span>
              </a>

              {/* Phone Card */}
              <div className="flex items-center gap-4 bg-light-grey rounded-xl p-5">
                <div className="w-12 h-12 bg-charcoal rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-concrete-grey text-xs uppercase tracking-wider">
                    Phone Call
                  </div>
                  <div className="text-charcoal font-semibold">
                    +234 814 662 2842
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-4 bg-light-grey rounded-xl p-5">
                <div className="w-12 h-12 bg-charcoal rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-concrete-grey text-xs uppercase tracking-wider">
                    Location
                  </div>
                  <div className="text-charcoal font-semibold">
                    Rivers State, Nigeria
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Map Image */}
          <div className="relative" data-reveal>
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src="/images/contact-map.jpg"
                alt="Port Harcourt location map"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Location pin overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-10 h-10 bg-deep-orange rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-deep-orange" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
