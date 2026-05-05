import { useScrollReveal } from "@/hooks/useScrollReveal";

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Dump truck pouring gravel", span: "col-span-2 row-span-2" },
  { src: "/images/gallery-2.jpg", alt: "Sharp sand pile", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-3.jpg", alt: "Worker inspecting granite", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-4.jpg", alt: "Cement bags stacked", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-5.jpg", alt: "Delivery truck on road", span: "col-span-2 row-span-1" },
  { src: "/images/gallery-6.jpg", alt: "Building blocks", span: "col-span-1 row-span-1" },
];

export default function Gallery() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-charcoal py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" data-reveal>
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
            Gallery
          </span>
          <h2 className="text-white font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            Deliveries in Action
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {galleryImages.map(({ src, alt, span }, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl group ${span}`}
              data-reveal
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
