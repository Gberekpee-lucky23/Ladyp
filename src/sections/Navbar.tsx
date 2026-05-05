import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Materials", href: "/materials" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-lg text-white"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Logo Image */}
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden  p-1.5 transition-colors group-hover:bg-primary/20">
            <img
              src="public\images\ladyp-logo.png" // Replace with your actual logo path
              alt="LadyP Construction Materials"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg text-deep-orange font-bold tracking-tight">
              LadyP Construction
            </span>
            <span className="text-xs text-muted-foreground tracking-wide">
              Materials
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors duration-200 relative group ${
                scrolled ? "text-white" :
                isActive(link.href)
                  ? "text-deep-orange"
                  : "text-charcoal hover:text-deep-orange"
              } `}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-deep-orange transition-all duration-300 ${
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 bg-deep-orange hover:bg-deep-orange/90 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <MessageCircle className="w-4 h-4" />
          Order on WhatsApp
        </a>

        {/* Mobile Menu Button */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button
              className="text-white p-2 hover:text-deep-orange transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-charcoal border-l border-white/10 w-[300px] p-0"
          >
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <span className="text-white font-extrabold text-sm">
                  LadyP Construction <br/> Materials
                </span>
                <SheetClose asChild>
                  <button
                    className="text-white/70 hover:text-white p-1"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </SheetClose>
              </div>

              {/* Mobile Navigation Links */}
              <div className="flex flex-col gap-2 p-6 flex-1">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      to={link.href}
                      className={`px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                        isActive(link.href)
                          ? "bg-deep-orange/10 text-deep-orange"
                          : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>

              {/* Mobile WhatsApp Button */}
              <div className="p-6 border-t border-white/10">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-whatsapp-green hover:bg-whatsapp-green/90 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
