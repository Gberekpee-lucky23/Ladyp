import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle,
  Shield,
  Users,
  Clock,
  Truck,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "5+", label: "Years in Business" },
  { value: "500+", label: "Projects Delivered" },
  { value: "100%", label: "Delivery Accuracy" },
  { value: "24h", label: "Average Turnaround" },
];

const values = [
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description:
      "Every batch of sand, gravel, and cement is sourced from certified suppliers and inspected before delivery.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "We operate our own fleet across Rivers State, giving us full control over every delivery timeline.",
  },
  {
    icon: Shield,
    title: "Insured Operations",
    description:
      "All deliveries are fully insured. Your materials arrive safely or we make it right — guaranteed.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description:
      "Construction timelines are unforgiving. We schedule precisely and communicate proactively so you're never waiting.",
  },
  {
    icon: Users,
    title: "Expert Consultation",
    description:
      "Not sure how much material you need? Our team helps you calculate quantities to eliminate waste and cost overruns.",
  },
  {
    icon: MapPin,
    title: "Local Knowledge",
    description:
      "Born and operating in Rivers State, we know the terrain, the routes, and the contractors who depend on us.",
  },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance ──────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".word");
        if (words.length) {
          gsap.set(words, { y: 60, opacity: 0 });
          tl.to(words, { y: 0, opacity: 1, duration: 0.75, stagger: 0.07 }, 0.1);
        }
      }

      if (subRef.current) {
        gsap.set(subRef.current, { y: 24, opacity: 0 });
        tl.to(subRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.55);
      }

      if (imageRef.current) {
        gsap.set(imageRef.current, { clipPath: "inset(0 100% 0 0)" });
        tl.to(
          imageRef.current,
          { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.inOut" },
          0.3
        );
      }

      // ── Stats scroll reveal ────────────────────────
      if (statsRef.current) {
        const items = statsRef.current.querySelectorAll(".stat-item");
        if (items.length) {
          gsap.set(items, { y: 40, opacity: 0 });
          ScrollTrigger.create({
            trigger: statsRef.current,
            start: "top 80%",
            onEnter: () =>
              gsap.to(items, {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.12,
                ease: "power3.out",
              }),
            once: true,
          });
        }
      }

      // ── Values scroll reveal ───────────────────────
      if (valuesRef.current) {
        const cards = valuesRef.current.querySelectorAll(".value-card");
        if (cards.length) {
          gsap.set(cards, { y: 50, opacity: 0 });
          ScrollTrigger.create({
            trigger: valuesRef.current,
            start: "top 80%",
            onEnter: () =>
              gsap.to(cards, {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.1,
                ease: "power3.out",
              }),
            once: true,
          });
        }
      }

      // ── CTA scroll reveal ──────────────────────────
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { scale: 0.95, opacity: 0 });
        ScrollTrigger.create({
          trigger: ctaRef.current,
          start: "top 85%",
          onEnter: () =>
            gsap.to(ctaRef.current, {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              ease: "back.out(1.4)",
            }),
          once: true,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const headlineWords = "Built on Trust, Driven by Delivery".split(" ");

  return (
    <main className="bg-white min-h-screen">
      {/* ── Page Hero ───────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative pt-[72px] pb-0 overflow-hidden bg-charcoal"
      >
        {/* Decorative blurs */}
        <div className="absolute top-32 -left-16 w-64 h-64 bg-deep-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-16 right-0 w-48 h-48 bg-deep-orange/5 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div className="order-2 lg:order-1">
              <span className="inline-block text-concrete-grey uppercase text-xs font-semibold tracking-[0.1em] mb-4">
                About Lady P
              </span>

              <h1
                ref={headlineRef}
                className="text-white font-extrabold text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] max-w-[560px]"
              >
                {headlineWords.map((word, i) => (
                  <span key={i} className="word inline-block mr-[0.25em]">
                    {word === "Trust," ? (
                      <span className="text-deep-orange">{word}</span>
                    ) : (
                      word
                    )}
                  </span>
                ))}
              </h1>

              <p
                ref={subRef}
                className="text-concrete-grey text-base lg:text-lg mt-6 max-w-[500px] leading-relaxed"
              >
                Lady P has supplied quality construction materials across Rivers
                State for over five years. We've helped contractors, developers,
                and individual builders get the right materials — at the right
                time — without the hassle.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  { icon: CheckCircle, text: "Licensed Supplier" },
                  { icon: Shield, text: "Insured Deliveries" },
                  { icon: Users, text: "Consultation Available" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm font-medium"
                  >
                    <Icon className="w-4 h-4 text-deep-orange" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2 relative">
              <div
                ref={imageRef}
                className="relative rounded-2xl overflow-hidden border border-white/10"
              >
                <img
                  src="/images/about-site.jpg"
                  alt="Construction site with materials"
                  className="w-full h-[300px] sm:h-[420px] lg:h-[480px] object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://placehold.co/800x600/1E2A32/FFFFFF?text=Lady+P+Construction";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-deep-orange text-white rounded-xl px-5 py-4 shadow-xl">
                <div className="text-2xl font-extrabold leading-none">5+</div>
                <div className="text-[11px] uppercase tracking-wider mt-0.5 font-medium opacity-90">
                  Years Experience
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-deep-orange/15 rounded-full blur-2xl" />
              <div className="absolute -top-4 -right-4 w-36 h-36 bg-deep-orange/8 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ───────────────────────────────── */}
      <section className="border-y border-white/10 bg-white/5">
        <div
          ref={statsRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="stat-item text-center lg:px-8 first:pl-0 last:pr-0"
              >
                <div className="text-deep-orange font-extrabold text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight">
                  {value}
                </div>
                <div className="text-concrete-grey text-sm font-medium mt-2 uppercase tracking-wide">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story Section ───────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-4">
            Our Story
          </span>
          <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            From a Single Truck to Rivers State's Reliable Supply Partner
          </h2>
          <p className="text-concrete-grey mt-5 leading-relaxed text-base lg:text-lg">
            Lady P started with a simple promise: show up on time, deliver what
            you said you would, and never cut corners on material quality. That
            promise has never changed. Over five years, we've grown our fleet,
            expanded our supplier network, and deepened our roots in Rivers
            State — but the core commitment remains the same.
          </p>
          <p className="text-concrete-grey mt-4 leading-relaxed text-base lg:text-lg">
            Beyond delivery, we added site consultation services after hearing
            from too many builders who over-ordered, wasted money, and ran out
            of materials mid-project. Now we help you calculate exactly what you
            need — no waste, no shortage.
          </p>
        </div>
      </section>

      {/* ── Values Grid ─────────────────────────────── */}
      <section className="bg-charcoal border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-12">
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
              What We Stand For
            </span>
            <h2 className="text-white font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
              Why Builders Choose Lady P
            </h2>
          </div>

          <div
            ref={valuesRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          >
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="value-card group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-deep-orange/30 rounded-2xl p-6 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-deep-orange/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-deep-orange/20 transition-colors">
                  <Icon className="w-5 h-5 text-deep-orange" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">
                  {title}
                </h3>
                <p className="text-concrete-grey text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div
          ref={ctaRef}
          className="relative rounded-3xl overflow-hidden bg-deep-orange border border-deep-orange px-8 py-14 text-center"
        >
          {/* Decorative blurs inside the card */}
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-deep-orange/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-deep-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-4">
              Ready to Order?
            </span>
            <h2 className="text-white font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em] max-w-xl mx-auto">
              Let's Get Your Project Moving
            </h2>
            <p className="text-concrete-grey mt-4 max-w-lg mx-auto leading-relaxed">
              Message us on WhatsApp to get a fast quote, check material
              availability, or schedule a delivery anywhere in Rivers State.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1faa52] text-white px-8 py-3.5 rounded-full font-semibold transition-colors duration-200 shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </a>
              
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-3.5 rounded-full font-semibold transition-all duration-200"
              >
                View Contact Info
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}