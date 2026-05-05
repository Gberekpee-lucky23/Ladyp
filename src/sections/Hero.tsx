import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MessageCircle, ChevronDown, Clock, Scale, Tag } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Image clip-path reveal
      if (imageRef.current) {
        gsap.set(imageRef.current, { clipPath: "inset(0 100% 0 0)" });
        tl.to(imageRef.current, {
          clipPath: "inset(0 0% 0 0)",
          duration: 1,
          ease: "power2.inOut",
        }, 0.4);
      }

      // Headline word animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".word");
        gsap.set(words, { y: 80, opacity: 0 });
        tl.to(words, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power4.out",
        }, 0.2);
      }

      // Subtext
      if (subtextRef.current) {
        gsap.set(subtextRef.current, { y: 30, opacity: 0 });
        tl.to(subtextRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        }, 0.6);
      }

      // CTAs
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { scale: 0.9, opacity: 0 });
        tl.to(ctaRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
        }, 0.9);
      }

      // Badges
      if (badgesRef.current) {
        const badges = badgesRef.current.querySelectorAll(".badge");
        gsap.set(badges, { y: 20, opacity: 0 });
        tl.to(badges, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        }, 1.0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = "Reliable Delivery of Quality Construction Materials".split(" ");

  const handleScrollToMaterials = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector("#materials")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen bg-charcoal flex items-center pt-[72px] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Column */}
          <div className="order-1 lg:order-1 py-12">
            
            <h1
              ref={headlineRef}
              className="text-white font-extrabold text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em] max-w-[600px]"
            >
              {headlineWords.map((word, i) => (
                <span key={i} className="word inline-block mr-[0.25em]">
                  {word}
                </span>
              ))}
            </h1>

            <p
              ref={subtextRef}
              className="text-concrete-grey text-base lg:text-lg mt-6 max-w-[500px] leading-relaxed"
            >
              We deliver sand, gravel, cement, and more — on time, every time.
              Serving contractors and builders across Rivers State, Nigeria.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-whatsapp-green hover:bg-[#1faa52] text-white px-8 py-3.5 rounded-full font-semibold transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </a>
              <button
                onClick={handleScrollToMaterials}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-full font-semibold transition-all duration-200"
              >
                View Materials
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div ref={badgesRef} className="flex flex-wrap gap-3 mt-10">
              {[
                { icon: Clock, text: "Fast Delivery" },
                { icon: Scale, text: "Accurate Measurements" },
                { icon: Tag, text: "Affordable Pricing" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="badge flex items-center gap-2 bg-white/8 backdrop-blur-sm rounded-lg px-4 py-2.5 text-white text-sm font-medium"
                >
                  <Icon className="w-4 h-4 text-deep-orange" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="order-2 lg:order-2 relative">
            <div
              ref={imageRef}
              className="relative rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src="/images/hero.jpg"
                alt="Construction truck delivering materials"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-deep-orange/20 rounded-full blur-2xl" />
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-deep-orange/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>

     
      
    </section>
  );
}
