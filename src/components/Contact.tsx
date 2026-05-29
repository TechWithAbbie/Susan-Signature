import { Instagram, MessageCircle, Mail, MapPin, AtSign } from "lucide-react";
import logo from "@/assets/logo.png";
const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
  </svg>
);

const socials = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/glam_and_wow?igsh=MTBzdG11dHNqaWR2ZQ==",
    label: "Instagram",
  },
  { icon: AtSign, href: "https://www.threads.com/@glam_and_wow", label: "Threads" },
  { icon: MessageCircle, href: "https://wa.me/12049516260", label: "WhatsApp" },
  { icon: TiktokIcon, href: "https://www.tiktok.com/@glam_and_wow", label: "TikTok" },
  { icon: Mail, href: "mailto:glamandwow@gmail.com", label: "Email" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">Get in Touch</p>
          <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
            Let's create something <em className="italic text-gradient-gold">unforgettable</em>
          </h2>
          <p className="text-champagne font-light leading-relaxed max-w-md mb-10">
            Reach out by message, email or social. Glam & Wow personally responds to every enquiry.
          </p>
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <MapPin className="text-gold shrink-0" size={20} />
              <div>
                <p className="text-xs uppercase tracking-luxury text-champagne">Studio</p>
                <p className="text-cream">Winnipeg, Manitoba - Canada</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-gold shrink-0" size={20} />
              <div>
                <p className="text-xs uppercase tracking-luxury text-champagne">Email</p>
                <a
                  href="mailto:glamandwow@gmail.com"
                  className="text-cream hover:text-gold transition-colors"
                >
                  glamandwow@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MessageCircle className="text-gold shrink-0" size={20} />
              <div>
                <p className="text-xs uppercase tracking-luxury text-champagne">WhatsApp</p>
                <a
                  href="https://wa.me/447833825858"
                  className="text-cream hover:text-gold transition-colors"
                >
                  +12049516260
                </a>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-10">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-12 h-12 border border-cream/20 flex items-center justify-center text-cream hover:bg-gold hover:border-gold hover:text-espresso transition-all"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="bg-cream/5 border border-cream/10 p-10 flex flex-col items-center justify-center text-center backdrop-blur-sm">
          <img
            src={logo}
            alt="Glam & Wow"
            className="w-24 h-24 object-contain mb-6 invert opacity-90"
          />
          <p className="font-display text-3xl mb-2">Glam & Wow</p>
          <p className="text-xs uppercase tracking-luxury text-gold mb-6">
            Enhancing Beauties 100%
          </p>
          <p className="text-champagne font-light italic">
            "Crafting the look you'll remember forever."
          </p>
          <a
            href="#booking"
            className="mt-8 inline-flex items-center px-8 py-4 bg-gold text-espresso text-xs uppercase tracking-luxury hover:bg-cream transition-colors"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
