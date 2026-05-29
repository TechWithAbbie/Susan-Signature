import { Star } from "lucide-react";

const reviews = [
  {
    text: "Glam & Wow made me feel so beautiful and confident on my special day.",
    name: "Amaka O.",
    role: "Bride",
  },
  {
    text: "Her glam was flawless, soft, and long lasting.",
    name: "Chiamaka E.",
    role: "Bridesmaid",
  },
  { text: "Very professional, calm, and detailed.", name: "Rachel B.", role: "Client" },
  { text: "My bridal look came out absolutely stunning.", name: "Ngozi A.", role: "Bride" },
  { text: "Truly an artist. I felt elegant from start to finish.", name: "Sade K.", role: "Bride" },
  {
    text: "Booking Glam & Wow was the best decision of my wedding.",
    name: "Tolu M.",
    role: "Bride",
  },
];

function Card({ r }: { r: (typeof reviews)[number] }) {
  return (
    <div className="shrink-0 w-85 md:w-105 bg-card border border-border p-8 shadow-soft mx-3">
      <div className="flex gap-1 mb-4 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="font-display italic text-xl text-espresso leading-snug mb-6">"{r.text}"</p>
      <div className="pt-4 border-t border-border">
        <p className="text-sm text-espresso">{r.name}</p>
        <p className="text-xs uppercase tracking-luxury text-mocha mt-1">{r.role}</p>
      </div>
    </div>
  );
}

export default function Reviews() {
  const loop = [...reviews, ...reviews];
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-gradient-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-14 text-center">
        <p className="text-xs uppercase tracking-luxury text-gold mb-4">Kind Words</p>
        <h2 className="font-display text-4xl md:text-5xl text-cream mb-5">
          Loved by <em className="italic text-gradient-gold">brides everywhere</em>
        </h2>
      </div>
      <div className="relative">
        <div className="flex animate-marquee">
          {loop.map((r, i) => (
            <Card key={i} r={r} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-linear-to-r from-espresso to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-linear-to-r from-espresso to-transparent" />
      </div>
    </section>
  );
}
