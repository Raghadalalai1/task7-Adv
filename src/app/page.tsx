import Hero from "@/components/home/Hero";
import PopularDestinations from "@/components/home/PopularDestinations";
import AboutUs from "@/components/home/AboutUs";
import SpecialOffers from "@/components/home/SpecialOffers";
import Services from "@/components/home/Services";
import BookBike from "@/components/home/BookBike";
import PopularPackages from "@/components/home/PopularPackages";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen ">
      <Hero
        title="Enjoy in the best way!"
        subtitle="Enjoy our services for your trip anytime"
      />
      <PopularDestinations />
      <AboutUs />
      <SpecialOffers />
      <Services />

      <BookBike />
      <PopularPackages />
      <Testimonials />
    </main>
  );
}
