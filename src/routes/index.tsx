import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Policies from "@/components/Policies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glam & Wow — Elite Bridal Beauty Artist · Winnipeg, Mannitoba - Canada" },
      {
        name: "description",
        content:
          "Glam & Wow: Professional makeup artistry for every occasion  by Glam & Wow, based in Winnipeg, Canada. Available for travel.",
      },
      { property: "og:title", content: "Glam & Wow — Beauty Coach | Gele Pro" },
      {
        property: "og:description",
        content:
          "Luxury bridal makeup, and gele artistry for women who want to look unforgettable on their special day.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-cream text-espresso">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <Booking />
      <Policies />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
