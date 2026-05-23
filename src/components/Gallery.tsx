import g6 from "@/assets/gallery-6.png";
import g7 from "@/assets/gallery-7.png";
import g8 from "@/assets/gallery-8.png";
import g9 from "@/assets/gallery-9.png";
import g10 from "@/assets/gallery-10.jpg";
import g11 from "@/assets/gallery-11.jpg";
import g12 from "@/assets/gallery-12.jpg";
import g14 from "@/assets/gallery-14.jpg";
import g15 from "@/assets/gallery-15.jpg";
import g17 from "@/assets/gallery-17.jpg";
import g13 from "@/assets/gallery-13.jpg";

const items = [
  { img: g6, label: "View Glam" },
  { img: g17, label: "Nude Glam" },
  { img: g7, label: "Soft Glam" },
  { img: g9, label: "Radiant Bride" },
  { img: g10, label: "Luxury Finish" },
  { img: g11, label: "Signature Gele" },
  { img: g12, label: "Luxury Glam" },
  { img: g13, label: "Natural Look" },
  { img: g15, label: "Traditional Bride" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-luxury text-gold mb-4">The Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl text-espresso mb-5">
            Moments of <em className="italic text-gradient-gold">signature beauty</em>
          </h2>
          <p className="text-coffee font-light">
            A glimpse into the artistry, brides and editorial work of Susan Signature.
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