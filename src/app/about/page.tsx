import AboutContent from "@/components/about/AboutContent";
import AboutFeatures from "@/components/about/AboutFeatures";
import AboutHero from "@/components/about/AboutHero";
import Testimonials from "@/components/home/Testimonials";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutContent />
      <AboutFeatures />
      <Testimonials />
    </main>
  );
}
