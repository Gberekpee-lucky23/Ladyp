import { MessageCircle, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Materials", href: "/materials" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Material Delivery", href: "/materials" },
  { label: "Bulk Orders", href: "/materials#bulk" },
  { label: "Site Consultation", href: "/services#consultation" },
  { label: "Price Quotes", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block">
              <div className="text-deep-orange font-extrabold text-2xl hover:text-deep-orange/90 transition-colors">
                Lady P Construction
              </div>
            </Link>
            <div className="text-concrete-grey mt-2 text-sm">
              Delivering Quality. On Time.
            </div>
            <p className="text-concrete-grey/60 text-sm mt-3 max-w-xs leading-relaxed">
              Your trusted partner for construction materials delivery in Rivers
              State, Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="text-concrete-grey hover:text-deep-orange text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="text-concrete-grey hover:text-deep-orange text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-concrete-grey hover:text-deep-orange text-sm transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>+234 814 662 2842</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-concrete-grey text-sm">
                <Phone className="w-4 h-4" />
                <span>+234 814 662 2842</span>
              </li>
              <li className="flex items-start gap-2 text-concrete-grey text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Rivers State, Nigeria</span>
              </li>
            </ul>
            
            {/* Business Hours */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <h5 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                Business Hours
              </h5>
              <p className="text-concrete-grey/60 text-xs">
                Mon - Fri: 8:00 AM - 6:00 PM
              </p>
              <p className="text-concrete-grey/60 text-xs">
                Sat: 9:00 AM - 4:00 PM
              </p>
              <p className="text-concrete-grey/60 text-xs">
                Sun: Closed (Emergency support available)
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-concrete-grey/50 text-sm">
            © {currentYear} Lady P Construction. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-concrete-grey/50 hover:text-concrete-grey text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-concrete-grey/50 hover:text-concrete-grey text-xs transition-colors">
              Terms of Service
            </Link>
            <a 
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-concrete-grey/50 hover:text-concrete-grey text-xs transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}