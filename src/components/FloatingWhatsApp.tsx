import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/447833825858"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold text-espresso flex items-center justify-center shadow-luxury hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} />
      <span className="absolute inset-0 rounded-full animate-ping bg-gold opacity-30" />
    </a>
  );
}
