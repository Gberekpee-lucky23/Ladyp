import { MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How fast can you deliver?",
    answer:
      "We typically deliver within 24 hours for orders within Port Harcourt and surrounding areas. Bulk orders may require 48 hours depending on material availability.",
  },
  {
    question: "Do you offer accurate measurements?",
    answer:
      "Absolutely. We use certified measuring methods and you can verify quantities upon delivery. Accuracy is part of our guarantee.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We deliver across Rivers State including Port Harcourt, Obio/Akpor, Ikwerre, Etche, and neighboring areas. Contact us to confirm your location.",
  },
  {
    question: "Can I get a price quote before ordering?",
    answer:
      "Yes! Send us a WhatsApp message with your material requirements and delivery location. We'll send you a detailed quote within minutes.",
  },
  {
    question: "Do you handle bulk orders?",
    answer:
      "Yes, we specialize in bulk orders for large construction sites. We offer competitive volume pricing and can schedule recurring deliveries.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept bank transfers, cash on delivery, and mobile money. Payment details are provided when you confirm your order on WhatsApp.",
  },
];

export default function FAQ() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-light-grey py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-2" data-reveal>
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
              FAQ
            </span>
            <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
              Got Questions? We've Got Answers.
            </h2>
            <p className="text-concrete-grey mt-4">
              Can't find what you're looking for? Message us on WhatsApp and we'll
              respond immediately.
            </p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.faq)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp-green hover:bg-[#1faa52] text-white px-6 py-3 rounded-full font-semibold text-sm mt-6 transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Right Column - Accordion */}
          <div className="lg:col-span-3" data-reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map(({ question, answer }, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-white rounded-lg border border-black/10 px-5 data-[state=open]:shadow-sm"
                >
                  <AccordionTrigger className="text-charcoal font-semibold text-left text-sm py-4 hover:no-underline">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="text-concrete-grey text-sm pb-4 leading-relaxed">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
