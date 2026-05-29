import g1 from "@/assets/gallery-1.png";
import g2 from "@/assets/gallery-2.png";
import g3 from "@/assets/gallery-3.png";
import g4 from "@/assets/gallery-4.png";
import g5 from "@/assets/gallery-5.png";
import g6 from "@/assets/gallery-6.png";
import g7 from "@/assets/gallery-7.png";
import g8 from "@/assets/gallery-8.png";

const services = [
  {
    title: "Occasion Makeup",
    desc: "Flawless, long-lasting bridal glam designed to last from ceremony to celebration.",
    img: g1,
  },

  {
    title: "Glam look",
    desc: "Flawless Glam for occasions.",
    img: g7,
  },

  {
    title: "Party Makeup",
    desc: "Editorial soft glam for engagements, parties, photoshoots and milestone events.",
    img: g2,
  },

  {
    title: "Gele Styling",
    desc: "Signature gele artistry honoring tradition with modern, structured silhouettes.",
    img: g3,
  },
  {
    title: "Beauty Package",
    desc: "Full experience — makeup,cohesive look.",
    img: g8,
  },
  {
    title: "Travel Beauty Service",
    desc: "Destination-ready service across the UK and internationally on request.",
    img: g5,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gradient-luxury">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">Glam Services</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-5">
            A curated suite of <em className="italic text-gradient-gold">beauty experiences</em>
          </h2>
          <p className="text-coffee font-light">
            Each service is tailored, calm and unhurried — built around you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <article
              key={s.title}
              className="group bg-card border border-border overflow-hidden shadow-soft hover:shadow-luxury transition-all duration-500"
            >
              <div className="aspect-4/5 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl text-espresso mb-3">{s.title}</h3>
                <p className="text-sm text-mocha leading-relaxed mb-6 font-light">{s.desc}</p>
                <a
                  href="#booking"
                  className="inline-flex items-center text-xs uppercase tracking-luxury text-espresso hover:text-gold transition-colors border-b border-espresso hover:border-gold pb-1"
                >
                  Book Now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
