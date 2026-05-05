import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    number: "1",
    title: "Choose Material",
    desc: "Browse our catalog and select the materials you need for your project.",
  },
  {
    number: "2",
    title: "Chat on WhatsApp",
    desc: "Send us a message with your requirements. We'll confirm availability and pricing instantly.",
    highlight: true,
  },
  {
    number: "3",
    title: "Get Delivery",
    desc: "We deliver to your site on schedule — measured accurately and handled with care.",
  },
];

export default function HowItWorks() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-light-grey py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-reveal>
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
            Simple Process
          </span>
          <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            Get Your Materials in 3 Easy Steps
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Dashed line - desktop only */}
          <div className="hidden lg:block absolute top-[30px] left-[16.67%] right-[16.67%] border-t-2 border-dashed border-deep-orange/30" />

          <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
            {steps.map(({ number, title, desc, highlight }) => (
              <div key={number} className="text-center relative" data-reveal>
                <div
                  className={`w-[60px] h-[60px] mx-auto rounded-full flex items-center justify-center text-white font-bold text-xl ${
                    highlight
                      ? "bg-whatsapp-green relative"
                      : "bg-deep-orange"
                  }`}
                >
                  {number}
                  {highlight && (
                    <span className="absolute inset-0 rounded-full bg-whatsapp-green animate-ping opacity-40" />
                  )}
                </div>
                <h3 className="text-charcoal font-semibold text-lg mt-4">
                  {title}
                </h3>
                <p className="text-concrete-grey text-sm mt-2 leading-relaxed max-w-[280px] mx-auto">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
