import ceo from "@/assets/ceo-susan.png";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] pt-24 pb-16 overflow-hidden bg-gradient-coffee">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-\[500px\] h-\[500px\] rounded-full bg-nude blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-\[400px\] h-\[400px\] rounded-full bg-champagne blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-up pt-2">
          <p className="text-xs uppercase tracking-luxury text-gold mb-6">
            Northampton · United Kingdom
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-espresso leading-[1.05] mb-6">
            Elite Bridal<br/>
            <em className="italic text-gradient-gold font-light">Beauty Artist</em>
          </h1>
          <p className="text-lg text-coffee max-w-xl mb-10 leading-relaxed font-light">
            Luxury bridal makeup, hairstyling, and gele artistry for women who want to look
            unforgettable on their special day.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#booking"
              className="inline-flex items-center px-8 py-4 bg-espresso text-cream text-xs uppercase tracking-luxury hover:bg-coffee transition-all shadow-soft hover:shadow-luxury"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/447833825858"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border border-espresso text-espresso text-xs uppercase tracking-luxury hover:bg-espresso hover:text-cream transition-all"
            >
              WhatsApp Enquiry
            </a>
          </div>
          <div className="mt-14 flex items-center gap-8">
            <div>
              <p className="font-display text-3xl text-espresso">500+</p>
              <p className="text-xs uppercase tracking-luxury text-mocha">Happy Brides</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="font-display text-3xl text-espresso">8+ Yrs</p>
              <p className="text-xs uppercase tracking-luxury text-mocha">Experience</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="font-display text-3xl text-espresso">UK & Intl</p>
              <p className="text-xs uppercase tracking-luxury text-mocha">Travel</p>
            </div>
          </div>
        </div>
        <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="absolute -inset-4 .bg-gradient-to-br from-gold/30 to-nude/20 blur-2xl" />
          <div className="relative aspect-\[4\/5\] overflow-hidden rounded-sm shadow-luxury">
            <img src={ceo} alt="Susan Smart — Founder of Susan Signature" className="w-full h-full object-cover" />
            <div className="absolute inset-0 .bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream">
              <p className="text-xs uppercase tracking-luxury opacity-80">Founder & CEO</p>
              <p className="font-display text-2xl">Susan Smart</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
