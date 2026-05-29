import about from "@/assets/gallery-9.png";

const specialties = ["Bridal Makeup", "Soft Glam", "Gele Styling"];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="aspect-\[4/5\] overflow-hidden rounded-sm shadow-luxury">
            <img
              src={about}
              alt="Glam & Wow beauty artistry"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-espresso text-cream p-8 max-w-xs hidden md:block shadow-luxury">
            <p className="font-display italic text-xl leading-snug">
              "Glam & Wow made me feel like the most beautiful version of myself on my wedding day."
            </p>
            <p className="text-xs uppercase tracking-luxury mt-3 text-champagne">
              — Adaeze, Bride 2026
            </p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">About the Artist</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-6 leading-tight">
            Professional makeup artistry for every{" "}
            <em className="italic text-gradient-gold">Occasion</em>.
          </h2>
          <p className="text-coffee leading-relaxed mb-5 font-light">
            Glam & Wow is a luxury bridal beauty artist based in Winnipeg Manitoba, devoted to
            creating timeless, photo-ready looks for the modern bride. With a refined eye for detail
            and a passion for celebrating every woman's natural radiance, She blends technical
            mastery with intuitive artistry.
          </p>
          <p className="text-coffee leading-relaxed mb-8 font-light">
            From soft, romantic glam to bold traditional bridal aesthetics, every appointment is
            tailored to feel personal, calm, and unforgettable. Available throughout the UK and
            internationally for travel.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {specialties.map((s) => (
              <div key={s} className="flex items-center gap-3 p-4 bg-card border border-border">
                <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                <span className="text-sm text-espresso">{s}</span>
              </div>
            ))}
          </div>
          <a
            href="#booking"
            className="inline-flex items-center px-8 py-4 bg-espresso text-cream text-xs uppercase tracking-luxury hover:bg-coffee transition-all"
          >
            Book Your Experience
          </a>
        </div>
      </div>
    </section>
  );
}
