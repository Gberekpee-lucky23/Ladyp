import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
    
    // Entry animation
    btn.style.opacity = "0";
    btn.style.transform = "translateY(100px)";
    
    const timer = setTimeout(() => {
      btn.style.transition = "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";
      btn.style.opacity = "1";
      btn.style.transform = "translateY(0)";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      ref={buttonRef}
      href={getWhatsAppUrl(WHATSAPP_MESSAGES.floating)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-[60px] h-[60px] bg-whatsapp-green rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-whatsapp-green animate-ping opacity-40" />
      
      <MessageCircle className="w-7 h-7 text-white relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-[70px] top-1/2 -translate-y-1/2 bg-white text-charcoal px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg pointer-events-none">
        Chat with us
      </span>
    </a>
  );
}
