import { useState, useMemo } from "react";
import { MessageCircle, Search, X, Filter, ChevronDown, Truck, CheckCircle, Clock } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const materials = [
  {
    name: "Sharp Sand",
    desc: "Perfect for concrete mixing and block making",
    image: "/images/gallery-2.jpg",
    category: "Sand",
    unit: "Truckload",
    price: "Contact for pricing",
  },
  {
    name: "Plastering Sand",
    desc: "Fine grain sand ideal for smooth wall finishes",
    image: "/images/material-plaster.jpg",
    category: "Sand",
    unit: "Truckload",
    price: "Contact for pricing",
  },
  {
    name: "All-Purpose Sand",
    desc: "Versatile sand for various construction needs",
    image: "/images/material-allpurpose.jpg",
    category: "Sand",
    unit: "Truckload",
    price: "Contact for pricing",
  },
  {
    name: "Mud",
    desc: "Natural mud for traditional building and filling",
    image: "/images/material-mud.jpg",
    category: "Filling",
    unit: "Truckload",
    price: "Contact for pricing",
  },
  {
    name: "Granite Dust",
    desc: "Fine granite particles for compacting and filling",
    image: "/images/material-dust.jpg",
    category: "Stone",
    unit: "Tons",
    price: "Contact for pricing",
  },
  {
    name: "3/4 Granite Chippings",
    desc: "Standard size for concrete and road construction",
    image: "/images/material-granite.jpg",
    category: "Stone",
    unit: "Tons",
    price: "Contact for pricing",
  },
  {
    name: "Ballast",
    desc: "Hard core material for strong foundations",
    image: "/images/material-ballast.jpg",
    category: "Stone",
    unit: "Tons",
    price: "Contact for pricing",
  },
  {
    name: "Cement",
    desc: "Dangote and premium cement brands available",
    image: "/images/gallery-4.jpg",
    category: "Cement",
    unit: "Bag",
    price: "Contact for pricing",
  },
  {
    name: "Blocks",
    desc: "9-inch and 6-inch hollow blocks, quality guaranteed",
    image: "/images/gallery-6.jpg",
    category: "Blocks",
    unit: "Piece",
    price: "Contact for pricing",
  },
];

const categories = ["All", "Sand", "Stone", "Cement", "Blocks", "Filling"];

export default function MaterialsPage() {
  const ref = useScrollReveal<HTMLDivElement>();
  const heroRef = useScrollReveal<HTMLDivElement>();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  // Filter and search materials
  const filteredMaterials = useMemo(() => {
    let filtered = materials;
    
    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(m => m.category === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.desc.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [selectedCategory, searchQuery]);

  const handleWhatsAppOrder = (materialName: string) => {
    const message = WHATSAPP_MESSAGES.material(materialName);
    return getWhatsAppUrl(message);
  };

  return (
    <main className="min-h-screen ">
      {/* Hero Section */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-deep-orange/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-deep-orange/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-deep-orange/5 rounded-full blur-3xl" />
        </div>

        <div ref={heroRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto" data-reveal>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Truck className="w-4 h-4 text-deep-orange" />
              <span className="text-xs font-medium tracking-wide">Premium Construction Materials</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
              Quality Materials for
              <span className="text-deep-orange block sm:inline"> Every Build</span>
            </h1>

            {/* Description */}
            <p className="text-concrete-grey text-base sm:text-lg lg:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              From foundation to finishing, we supply the materials you need with guaranteed quality, 
              competitive pricing, and reliable delivery across Rivers State.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mb-10">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-deep-orange">50+</div>
                <div className="text-xs text-concrete-grey uppercase tracking-wide">Material Types</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-deep-orange">500+</div>
                <div className="text-xs text-concrete-grey uppercase tracking-wide">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-deep-orange">24/7</div>
                <div className="text-xs text-concrete-grey uppercase tracking-wide">Order Support</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-deep-orange hover:bg-deep-orange/90 text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </a>
              <a
                href="#materials-grid"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white px-8 py-3.5 rounded-full font-semibold transition-all"
              >
                Browse Materials
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative bg-white rounded-full shadow-xl">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-concrete-grey" />
                <input
                  type="text"
                  placeholder="Search for sharp sand, cement, granite, blocks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-full text-charcoal placeholder:text-concrete-grey focus:outline-none focus:ring-2 focus:ring-deep-orange transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-concrete-grey hover:text-charcoal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-light-grey" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-deep-orange" />
              <span className="text-sm text-charcoal font-medium">Quality Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-deep-orange" />
              <span className="text-sm text-charcoal font-medium">Free Delivery Quote</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-deep-orange" />
              <span className="text-sm text-charcoal font-medium">24h Turnaround</span>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Grid Section */}
      <section id="materials-grid" className="bg-light-grey py-16 lg:py-24">
        <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-10" data-reveal>
            <span className="inline-block text-deep-orange uppercase text-xs font-semibold tracking-[0.1em] mb-3">
              Our Products
            </span>
            <h2 className="text-charcoal font-bold text-3xl lg:text-4xl leading-tight">
              Browse Our Material Catalog
            </h2>
            <p className="text-concrete-grey mt-3 max-w-2xl mx-auto">
              All materials are sourced from certified suppliers and inspected for quality before delivery
            </p>
          </div>

          {/* Category Filters - Desktop */}
          <div className="hidden md:flex items-center justify-center gap-3 mb-8 flex-wrap" data-reveal>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-deep-orange text-white shadow-md"
                    : "bg-white text-charcoal hover:bg-deep-orange/10 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-6" data-reveal>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between bg-white rounded-lg px-4 py-3 shadow-sm"
            >
              <div className="flex items-center gap-2 text-charcoal font-medium">
                <Filter className="w-4 h-4 text-deep-orange" />
                Filter by Category
              </div>
              <ChevronDown className={`w-4 h-4 text-concrete-grey transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
            
            {showFilters && (
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowFilters(false);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? "bg-deep-orange text-white"
                        : "bg-white text-charcoal border border-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results count */}
          <div className="mb-6 text-center" data-reveal>
            <p className="text-concrete-grey text-sm">
              Showing <span className="font-semibold text-charcoal">{filteredMaterials.length}</span> of{" "}
              <span className="font-semibold text-charcoal">{materials.length}</span> materials
            </p>
          </div>

          {/* Materials Grid */}
          {filteredMaterials.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map((material, index) => (
                <div
                  key={material.name}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                  data-reveal
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={material.image}
                      alt={material.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/600x450/1E2A32/FFFFFF?text=${encodeURIComponent(material.name)}`;
                      }}
                    />
                    <div className="absolute top-3 right-3">
                      <span className="bg-deep-orange/90 text-white text-xs px-2 py-1 rounded-full">
                        {material.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-charcoal font-semibold text-lg">
                        {material.name}
                      </h3>
                      <span className="text-xs text-concrete-grey bg-light-grey px-2 py-1 rounded">
                        {material.unit}
                      </span>
                    </div>
                    <p className="text-concrete-grey text-sm mt-1">
                      {material.desc}
                    </p>
                    <a
                      href={handleWhatsAppOrder(material.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1faa52] text-white rounded-lg w-full py-2.5 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order via WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16" data-reveal>
              <div className="text-concrete-grey text-lg">No materials found matching your criteria</div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 text-deep-orange hover:underline font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>


      {/* Styles for reveal animations */}
      <style>{`
        [data-reveal] {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1),
                      transform 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        
        .revealed [data-reveal],
        [data-reveal].revealed {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        
        .animate-pulse {
          animation: pulse 4s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </main>
  );
}