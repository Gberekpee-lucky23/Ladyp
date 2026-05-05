import { MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const materials = [
  {
    name: "Sharp Sand",
    desc: "Perfect for concrete mixing and block making",
    image: "/images/gallery-2.jpg",
  },
  {
    name: "Plastering Sand",
    desc: "Fine grain sand ideal for smooth wall finishes",
    image: "/images/material-plaster.jpg",
  },
  {
    name: "All-Purpose Sand",
    desc: "Versatile sand for various construction needs",
    image: "/images/material-allpurpose.jpg",
  },
  {
    name: "Mud",
    desc: "Natural mud for traditional building and filling",
    image: "/images/material-mud.jpg",
  },
  {
    name: "Granite Dust",
    desc: "Fine granite particles for compacting and filling",
    image: "/images/material-dust.jpg",
  },
  {
    name: "3/4 Granite Chippings",
    desc: "Standard size for concrete and road construction",
    image: "/images/material-granite.jpg",
  },
  {
    name: "Ballast",
    desc: "Hard core material for strong foundations",
    image: "/images/material-ballast.jpg",
  },
  {
    name: "Cement",
    desc: "Dangote and premium cement brands available",
    image: "/images/gallery-4.jpg",
  },
  {
    name: "Blocks",
    desc: "9-inch and 6-inch hollow blocks, quality guaranteed",
    image: "/images/gallery-6.jpg",
  },
];

export default function Materials() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="materials" className="bg-light-grey py-16 lg:py-24">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" data-reveal>
          <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
            Our Products
          </span>
          <h2 className="text-charcoal font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-tight tracking-[-0.01em]">
            Quality Materials for Every Build
          </h2>
          <p className="text-concrete-grey mt-4 max-w-[600px] mx-auto">
            From foundation to finishing, we supply the materials you need with
            guaranteed quality and quantity.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {materials.map((material) => (
            <div
              key={material.name}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.03] transition-all duration-300"
              data-reveal
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={material.image}
                  alt={material.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-charcoal font-semibold text-lg">
                  {material.name}
                </h3>
                <p className="text-concrete-grey text-sm mt-1">
                  {material.desc}
                </p>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.material(material.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 bg-whatsapp-green hover:bg-[#1faa52] text-white rounded-lg w-full py-2.5 text-sm font-semibold transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
