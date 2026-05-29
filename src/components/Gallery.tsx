import g1 from "@/assets/gallery-1.png";
import g2 from "@/assets/gallery-2.png";
import g3 from "@/assets/gallery-3.png";
import g4 from "@/assets/gallery-4.png";
import g5 from "@/assets/gallery-5.png";
import g6 from "@/assets/gallery-6.png";
import g7 from "@/assets/gallery-7.png";
import g8 from "@/assets/gallery-8.png";
import g9 from "@/assets/gallery-9.png";
// import g17 from "@/assets/gallery-17.jpg";
// import g13 from "@/assets/gallery-13.jpg";

const items = [
  { img: g1, label: "View Glam" },
  { img: g2, label: "Nude Glam" },
  { img: g3, label: "Soft Glam" },
  { img: g4, label: "Radiant Bride" },
  { img: g5, label: "Luxury Finish" },
  { img: g6, label: "Signature Gele" },
  { img: g7, label: "Luxury Glam" },
  { img: g8, label: "Natural Look" },
  { img: g9, label: "Beauty Bride" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">The Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-5">
            Moments of <em className="italic text-gradient-gold">glam beauty</em>
          </h2>
          <p className="text-coffee font-light">
            A glimpse into the artistry, brides and editorial work of Glam & Wow.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-5">
          {items.map((it, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-sm shadow-soft"
            >
              <img
                src={it.img}
                alt={it.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/60 transition-all duration-500 flex items-center justify-center">
                <span className="text-cream text-xs uppercase tracking-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                  {it.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
