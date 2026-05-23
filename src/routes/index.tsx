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
      { title: "Susan Signature — Elite Bridal Beauty Artist · Northampton, UK" },
      {
        name: "description",
        content:
          "Susan Signature: luxury bridal makeup, hairstyling and gele artistry by Susan Smart, based in Northampton, United Kingdom. Available for travel.",
      },
      { property: "og:title", content: "Susan Signature — Elite Bridal Beauty Artist" },
      {
        property: "og:description",
        content:
          "Luxury bridal makeup, hairstyling, and gele artistry for women who want to look unforgettable on their special day.",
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
